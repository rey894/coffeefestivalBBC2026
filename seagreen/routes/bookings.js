const router = require('express').Router();
const { v4: uuidv4 } = require('uuid');
const { getDB } = require('../db/setup');
const { createXenditInvoice, getXenditInvoiceStatus, createXenditRefund } = require('../utils/xendit');
const { sendRegistrationConfirmationIfNeeded, sendBookingPendingEmail } = require('../utils/registrationConfirmation');

function expirePendingBookingWindow(db, ref) {
  db.prepare(
    "UPDATE bookings SET payment_status = 'expired' WHERE booking_ref = ? AND payment_status = 'pending' AND datetime(created_at) <= datetime('now', '-48 hours')"
  ).run(ref);
}

function getBundleComponentIds(db, bundleEventId) {
  return db
    .prepare('SELECT component_event_id FROM bundle_components WHERE bundle_event_id = ?')
    .all(bundleEventId)
    .map((r) => r.component_event_id);
}

function getBundleEffectiveSlots(db, bundleEvent) {
  const componentIds = getBundleComponentIds(db, bundleEvent.id);
  if (!componentIds.length) return bundleEvent.available_slots;
  const compSlots = componentIds.map((cid) => {
    const ev = db.prepare('SELECT available_slots FROM events WHERE id = ?').get(cid);
    return ev ? ev.available_slots : 0;
  });
  return Math.min(bundleEvent.available_slots, ...compSlots);
}

function getBookingWithEvent(db, ref) {
  return db
    .prepare(
      `SELECT b.*, e.name AS event_name, e.date AS event_date, e.time AS event_time,
              e.category AS event_category, e.tagline AS event_tagline
       FROM bookings b
       JOIN events e ON b.event_id = e.id
       WHERE b.booking_ref = ?`
    )
    .get(ref);
}

function markBookingPaidIfPending(db, ref) {
  const booking = db
    .prepare("SELECT b.*, e.category AS event_category FROM bookings b JOIN events e ON b.event_id = e.id WHERE b.booking_ref = ? AND b.payment_status = 'pending'")
    .get(ref);

  if (!booking) return { success: false, reason: 'not_found' };

  if (booking.event_category === 'Bundle') {
    const componentIds = getBundleComponentIds(db, booking.event_id);
    let raceCondition = false;

    const markPaid = db.transaction(() => {
      // Decrement bundle slots
      const bundleRes = db
        .prepare('UPDATE events SET available_slots = available_slots - ? WHERE id = ? AND available_slots >= ?')
        .run(booking.slots, booking.event_id, booking.slots);
      if (bundleRes.changes === 0) { raceCondition = true; throw new Error('race'); }

      // Decrement each component's slots
      const updateCompSlots = db.prepare(
        'UPDATE events SET available_slots = available_slots - ? WHERE id = ? AND available_slots >= ?'
      );
      for (const cid of componentIds) {
        const compRes = updateCompSlots.run(booking.slots, cid, booking.slots);
        if (compRes.changes === 0) { raceCondition = true; throw new Error('race'); }
      }

      db.prepare("UPDATE bookings SET payment_status = 'paid', paid_at = CURRENT_TIMESTAMP WHERE booking_ref = ?")
        .run(ref);
    });

    try {
      markPaid();
      return { success: true };
    } catch {
      db.prepare("UPDATE bookings SET payment_status = 'failed' WHERE booking_ref = ?").run(ref);
      if (raceCondition) return { success: false, reason: 'race_condition', booking };
      return { success: false, reason: 'error' };
    }
  }

  // Non-bundle path (unchanged logic)
  const markPaid = db.transaction(() => {
    const reserve = db
      .prepare('UPDATE events SET available_slots = available_slots - ? WHERE id = ? AND available_slots >= ?')
      .run(booking.slots, booking.event_id, booking.slots);
    if (reserve.changes === 0) {
      db.prepare("UPDATE bookings SET payment_status = 'failed' WHERE booking_ref = ?").run(ref);
      throw new Error('No slots left at payment confirmation time');
    }
    db.prepare("UPDATE bookings SET payment_status = 'paid', paid_at = CURRENT_TIMESTAMP WHERE booking_ref = ?")
      .run(ref);
  });

  markPaid();
  return { success: true };
}

async function markBookingPaidWithRefund(db, ref) {
  const result = markBookingPaidIfPending(db, ref);
  if (result?.reason === 'race_condition' && result.booking?.xendit_invoice_id) {
    try {
      const refund = await createXenditRefund(result.booking.xendit_invoice_id, result.booking.total_amount);
      const refundId = refund?.id || refund?.refund_id || 'issued';
      db.prepare("UPDATE bookings SET refund_note = ? WHERE booking_ref = ?")
        .run(`Auto-refunded on slot conflict: ${refundId}`, ref);
      console.log(`[bookings] Auto-refund issued for ${ref}: ${refundId}`);
    } catch (err) {
      console.error(`[bookings] Auto-refund FAILED for ${ref}:`, err.message);
      db.prepare("UPDATE bookings SET refund_note = ? WHERE booking_ref = ?")
        .run(`Auto-refund failed: ${err.message} — manual refund required`, ref);
    }
  }
}

// POST /api/bookings — create a booking and get payment URL
router.post('/', async (req, res) => {
  const { event_id, attendee_name, email, phone, slots } = req.body;
  const numSlots = parseInt(slots, 10) || 1;

  // ── Input validation ──────────────────────────────────────
  if (!event_id || !attendee_name || !email || !phone) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  if (!Number.isFinite(numSlots) || numSlots < 1 || numSlots > 5) {
    return res.status(400).json({ error: 'Slots must be between 1 and 5.' });
  }
  // Basic email format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }
  // Basic phone format – must start with + or digit
  if (!/^[+\d][\d\s\-()]{6,19}$/.test(phone)) {
    return res.status(400).json({ error: 'Invalid phone number.' });
  }

  const db = getDB();

  // ── Create pending booking (slots are deducted only when payment is successful) ─────────────
  let booking_ref, total_amount, event;
  try {
    event = db.prepare('SELECT * FROM events WHERE id = ?').get(event_id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    const effectiveSlots = event.category === 'Bundle'
      ? getBundleEffectiveSlots(db, event)
      : event.available_slots;
    if (effectiveSlots < numSlots) {
      return res.status(409).json({ error: `Only ${effectiveSlots} slot(s) remaining.` });
    }

    booking_ref = `BCF-${uuidv4().split('-')[0].toUpperCase()}`;
    total_amount = event.price * numSlots;

    db.prepare(`
      INSERT INTO bookings
        (booking_ref, event_id, attendee_name, email, phone, slots, total_amount, payment_status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
    `).run(booking_ref, event_id, attendee_name, email, phone, numSlots, total_amount);
  } catch (err) {
    console.error('[bookings] DB error:', err.message);
    return res.status(500).json({ error: 'Booking could not be created. Please try again.' });
  }

  // ── Create Xendit invoice ─────────────────────────────────
  try {
    const invoice = await createXenditInvoice({
      external_id: booking_ref,
      amount: total_amount,
      description: `${event.name} – ${numSlots} slot(s)`,
      customer: { given_names: attendee_name, email, mobile_number: phone },
      event_name: event.name,
      booking_ref
    });

    db.prepare(
      'UPDATE bookings SET xendit_invoice_id = ?, xendit_payment_url = ? WHERE booking_ref = ?'
    ).run(invoice.id, invoice.invoice_url, booking_ref);

    // Send pending payment email (non-blocking)
    sendBookingPendingEmail(db, booking_ref, invoice.invoice_url).catch((err) => {
      console.error(`[bookings] Failed to send pending email for ${booking_ref}:`, err.message);
    });

    return res.status(201).json({
      success: true,
      booking_ref,
      payment_url: invoice.invoice_url,
      total_amount
    });
  } catch (err) {
    db.prepare("UPDATE bookings SET payment_status = 'failed' WHERE booking_ref = ?").run(
      booking_ref
    );
    console.error('Xendit error:', err.message);
    return res.status(502).json({ error: 'Payment service unavailable. Please try again.' });
  }
});

// GET /api/bookings/:ref — look up a booking by reference
router.get('/:ref', async (req, res) => {
  const ref = req.params.ref.toUpperCase();
  const db = getDB();

  expirePendingBookingWindow(db, ref);
  try {
    await sendRegistrationConfirmationIfNeeded(db, ref);
  } catch (err) {
    console.error(`Failed to send confirmation email for ${ref}:`, err.message);
  }

  const booking = getBookingWithEvent(db, ref);

  if (!booking) return res.status(404).json({ error: 'Booking not found.' });
  res.json({ success: true, booking });
});

// GET /api/bookings/:ref/refresh — force sync status with Xendit (fallback if webhook is delayed)
router.get('/:ref/refresh', async (req, res) => {
  const ref = req.params.ref.toUpperCase();
  const db = getDB();

  expirePendingBookingWindow(db, ref);

  const booking = db.prepare('SELECT * FROM bookings WHERE booking_ref = ?').get(ref);
  if (!booking) return res.status(404).json({ error: 'Booking not found.' });

  let sync = { attempted: false, success: false, source: 'xendit' };

  if (booking.payment_status === 'pending') {
    sync.attempted = true;
    try {
      const remote = await getXenditInvoiceStatus({
        invoiceId: booking.xendit_invoice_id,
        externalId: booking.booking_ref
      });

      const remoteStatus = String(remote.status || '').toUpperCase();

      if (remoteStatus === 'PAID' || remoteStatus === 'SETTLED') {
        await markBookingPaidWithRefund(db, ref);
      } else if (remoteStatus === 'EXPIRED') {
        db.prepare(
          "UPDATE bookings SET payment_status = 'expired' WHERE booking_ref = ? AND payment_status = 'pending'"
        ).run(ref);
      }

      sync.success = true;
      sync.remote_status = remoteStatus || null;
    } catch (err) {
      console.error('[bookings] Xendit status sync error:', err.message);
      sync.error = 'Status sync failed.';
    }
  }

  try {
    await sendRegistrationConfirmationIfNeeded(db, ref);
  } catch (err) {
    console.error(`Failed to send confirmation email for ${ref}:`, err.message);
  }

  expirePendingBookingWindow(db, ref);

  const updatedBooking = getBookingWithEvent(db, ref);

  return res.json({ success: true, booking: updatedBooking, sync });
});

module.exports = router;
module.exports.markBookingPaidWithRefund = markBookingPaidWithRefund;
