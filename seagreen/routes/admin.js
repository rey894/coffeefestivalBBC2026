const router = require('express').Router();
const { getDB } = require('../db/setup');
const adminAuth = require('../middleware/adminAuth');

router.use(adminAuth);

function expireStalePendingBookings(db) {
  db.prepare(
    "UPDATE bookings SET payment_status = 'expired' WHERE payment_status = 'pending' AND datetime(created_at) <= datetime('now', '-48 hours')"
  ).run();
}

// GET /api/admin/settings/xendit — key status for admin UI
router.get('/settings/xendit', (req, res) => {
  const db = getDB();
  const row = db
    .prepare('SELECT value, updated_at FROM settings WHERE key = ?')
    .get('xendit_secret_key');

  const value = row?.value || '';
  const masked = value
    ? `${value.slice(0, 8)}${'*'.repeat(Math.max(0, value.length - 12))}${value.slice(-4)}`
    : '';

  res.json({
    success: true,
    configured: Boolean(value),
    masked,
    updated_at: row?.updated_at || null,
    source: row?.value ? 'database' : (process.env.XENDIT_SECRET_KEY ? 'env' : 'none')
  });
});

// PATCH /api/admin/settings/xendit — update secret key (superadmin only)
router.patch('/settings/xendit', (req, res) => {
  if (req.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Only superadmin can update Xendit API key' });
  }

  const db = getDB();
  const { xendit_secret_key } = req.body || {};
  const key = String(xendit_secret_key || '').trim();

  if (!key || !key.startsWith('xnd_') || key.length < 20) {
    return res.status(400).json({ error: 'Invalid Xendit API key format' });
  }

  db.prepare(`
    INSERT INTO settings (key, value, updated_at)
    VALUES ('xendit_secret_key', ?, CURRENT_TIMESTAMP)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP
  `).run(key);

  return res.json({ success: true, message: 'Xendit API key updated successfully' });
});

// GET /api/admin/stats — overview with per-event booking stats
router.get('/stats', (req, res) => {
  const db = getDB();
  expireStalePendingBookings(db);

  const events = db.prepare('SELECT * FROM events ORDER BY day, time').all();
  const stats = db
    .prepare(
      `SELECT
        event_id,
        COUNT(*)                                                          AS total_bookings,
        SUM(CASE WHEN payment_status = 'paid'    THEN 1    ELSE 0 END)   AS paid_bookings,
        SUM(CASE WHEN payment_status = 'pending' THEN 1    ELSE 0 END)   AS pending_bookings,
        SUM(CASE WHEN payment_status = 'paid'    THEN slots ELSE 0 END)  AS paid_slots,
        SUM(CASE WHEN payment_status = 'paid'    THEN total_amount ELSE 0 END) AS revenue
       FROM bookings
       GROUP BY event_id`
    )
    .all();

  const statsMap = {};
  stats.forEach((s) => (statsMap[s.event_id] = s));

  // ── bundle components ──────────────────────────────────
  const componentsRows = db.prepare(`
    SELECT bc.bundle_event_id, e.id, e.name, e.category
    FROM bundle_components bc
    JOIN events e ON bc.component_event_id = e.id
  `).all();
  const compMap = {};
  componentsRows.forEach((r) => {
    if (!compMap[r.bundle_event_id]) compMap[r.bundle_event_id] = [];
    compMap[r.bundle_event_id].push({ id: r.id, name: r.name, category: r.category });
  });

  const result = events.map((e) => ({
    ...e,
    bundle_components: compMap[e.id] || [],
    stats: {
      total_bookings:   statsMap[e.id]?.total_bookings   || 0,
      paid_bookings:    statsMap[e.id]?.paid_bookings    || 0,
      pending_bookings: statsMap[e.id]?.pending_bookings || 0,
      paid_slots:       statsMap[e.id]?.paid_slots       || 0,
      revenue:          statsMap[e.id]?.revenue          || 0
    }
  }));

  const totals = {
    total_revenue:       stats.reduce((s, r) => s + (r.revenue || 0), 0),
    total_paid_bookings: stats.reduce((s, r) => s + (r.paid_bookings || 0), 0),
    total_pending:       stats.reduce((s, r) => s + (r.pending_bookings || 0), 0),
    total_bookings:      stats.reduce((s, r) => s + (r.total_bookings || 0), 0)
  };

  res.json({
    success: true,
    events: result,
    totals,
    admin: {
      role: req.adminRole || 'admin',
      user: req.adminUser || null
    }
  });
});

// GET /api/admin/bookings — list bookings with optional filters
router.get('/bookings', (req, res) => {
  const db = getDB();
  expireStalePendingBookings(db);
  const { status, event_id, q } = req.query;

  let query = `
    SELECT b.*, e.name AS event_name, e.date AS event_date, e.time AS event_time
    FROM bookings b
    JOIN events e ON b.event_id = e.id
    WHERE 1=1
  `;
  const params = [];

  if (status)   { query += ' AND b.payment_status = ?'; params.push(status); }
  if (event_id) { query += ' AND b.event_id = ?';       params.push(parseInt(event_id, 10)); }
  if (q) {
    query += ' AND (b.booking_ref LIKE ? OR b.attendee_name LIKE ? OR b.email LIKE ?)';
    const like = `%${q}%`;
    params.push(like, like, like);
  }

  query += ' ORDER BY b.created_at DESC LIMIT 500';

  const bookings = db.prepare(query).all(...params);
  res.json({ success: true, bookings });
});

// PATCH /api/admin/events/:id/price — update event price (admin + superadmin)
router.patch('/events/:id/price', (req, res) => {
  const eventId = parseInt(req.params.id, 10);
  const nextPrice = Number(req.body?.price);
  if (!Number.isFinite(eventId)) {
    return res.status(400).json({ error: 'Invalid event id' });
  }
  if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
    return res.status(400).json({ error: 'Price must be a positive number' });
  }

  const db = getDB();
  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(eventId);
  if (!event) return res.status(404).json({ error: 'Event not found' });

  db.prepare('UPDATE events SET price = ? WHERE id = ?').run(nextPrice, eventId);

  return res.json({
    success: true,
    message: `Price updated for ${event.name}`,
    event_id: eventId,
    price: nextPrice
  });
});

// PATCH /api/admin/events/:id/slots — update event total slots (admin + superadmin)
router.patch('/events/:id/slots', (req, res) => {
  const eventId = parseInt(req.params.id, 10);
  const nextTotalSlots = parseInt(req.body?.total_slots, 10);

  if (!Number.isFinite(eventId)) {
    return res.status(400).json({ error: 'Invalid event id' });
  }
  if (!Number.isFinite(nextTotalSlots) || nextTotalSlots < 1) {
    return res.status(400).json({ error: 'Total slots must be a positive integer' });
  }

  const db = getDB();
  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(eventId);
  if (!event) return res.status(404).json({ error: 'Event not found' });

  // Paid bookings consume slots; do not allow shrinking below already-paid allocation.
  const paidSlots = db
    .prepare(
      "SELECT COALESCE(SUM(slots), 0) AS paid_slots FROM bookings WHERE event_id = ? AND payment_status = 'paid'"
    )
    .get(eventId)?.paid_slots || 0;

  if (nextTotalSlots < paidSlots) {
    return res.status(409).json({
      error: `Cannot set slots below paid reservations (${paidSlots}).`
    });
  }

  const nextAvailableSlots = Math.max(0, nextTotalSlots - paidSlots);

  db.prepare('UPDATE events SET total_slots = ?, available_slots = ? WHERE id = ?').run(
    nextTotalSlots,
    nextAvailableSlots,
    eventId
  );

  return res.json({
    success: true,
    message: `Slots updated for ${event.name}`,
    event_id: eventId,
    total_slots: nextTotalSlots,
    available_slots: nextAvailableSlots,
    paid_slots: paidSlots
  });
});

// PATCH /api/admin/bookings/:ref/cancel — cancel a booking and return slots
router.patch('/bookings/:ref/cancel', (req, res) => {
  if (req.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Only superadmin can cancel bookings' });
  }

  const ref = req.params.ref.toUpperCase();
  const db = getDB();

  const booking = db.prepare('SELECT * FROM bookings WHERE booking_ref = ?').get(ref);
  if (!booking) return res.status(404).json({ error: 'Booking not found' });

  if (booking.payment_status === 'cancelled') {
    return res.status(409).json({ error: 'Booking is already cancelled' });
  }

  const cancel = db.transaction(() => {
    // Return slots only for paid bookings (slots are deducted only on successful payment).
    if (booking.payment_status === 'paid') {
      db.prepare('UPDATE events SET available_slots = MIN(total_slots, available_slots + ?) WHERE id = ?').run(
        booking.slots, booking.event_id
      );
      // Restore component slots for bundles
      const event = db.prepare('SELECT category FROM events WHERE id = ?').get(booking.event_id);
      if (event?.category === 'Bundle') {
        const componentIds = db
          .prepare('SELECT component_event_id FROM bundle_components WHERE bundle_event_id = ?')
          .all(booking.event_id).map((r) => r.component_event_id);
        const restoreCompSlots = db.prepare('UPDATE events SET available_slots = MIN(total_slots, available_slots + ?) WHERE id = ?');
        for (const cid of componentIds) {
          restoreCompSlots.run(booking.slots, cid);
        }
      }
    }
    db.prepare(
      "UPDATE bookings SET payment_status = 'cancelled' WHERE booking_ref = ?"
    ).run(ref);
  });
  cancel();

  res.json({ success: true, message: `Booking ${ref} cancelled.` });
});

// DELETE /api/admin/bookings/:ref — hard delete booking (superadmin only)
router.delete('/bookings/:ref', (req, res) => {
  if (req.adminRole !== 'superadmin') {
    return res.status(403).json({ error: 'Only superadmin can delete bookings' });
  }

  const ref = req.params.ref.toUpperCase();
  const db = getDB();

  const booking = db.prepare('SELECT * FROM bookings WHERE booking_ref = ?').get(ref);
  if (!booking) return res.status(404).json({ error: 'Booking not found' });

  const del = db.transaction(() => {
    // Return slots only for paid bookings.
    if (booking.payment_status === 'paid') {
      db.prepare(`
        UPDATE events
        SET available_slots = MIN(total_slots, available_slots + ?)
        WHERE id = ?
      `).run(booking.slots, booking.event_id);
      const event = db.prepare('SELECT category FROM events WHERE id = ?').get(booking.event_id);
      if (event?.category === 'Bundle') {
        const componentIds = db
          .prepare('SELECT component_event_id FROM bundle_components WHERE bundle_event_id = ?')
          .all(booking.event_id).map((r) => r.component_event_id);
        const restoreCompSlots = db.prepare('UPDATE events SET available_slots = MIN(total_slots, available_slots + ?) WHERE id = ?');
        for (const cid of componentIds) {
          restoreCompSlots.run(booking.slots, cid);
        }
      }
    }

    db.prepare('DELETE FROM bookings WHERE booking_ref = ?').run(ref);
  });

  del();
  res.json({ success: true, message: `Booking ${ref} deleted permanently.` });
});

module.exports = router;
