const router = require('express').Router();
const crypto = require('crypto');
const { getDB } = require('../db/setup');
const { sendRegistrationConfirmationIfNeeded } = require('../utils/registrationConfirmation');
const { markBookingPaidWithRefund } = require('./bookings');

// POST /api/webhooks/xendit — Xendit payment status callback
router.post('/xendit', async (req, res) => {
  // ── Verify callback token ─────────────────────────────────
  const callbackToken = req.headers['x-callback-token'];
  const expectedToken = process.env.XENDIT_WEBHOOK_TOKEN || '';
  const PLACEHOLDER   = 'your_webhook_token_here';

  if (!expectedToken || expectedToken === PLACEHOLDER) {
    console.error('[webhook] XENDIT_WEBHOOK_TOKEN not configured. Rejecting request.');
    return res.status(401).json({ error: 'Unauthorized' });
  } else {
    if (!callbackToken || callbackToken.length !== expectedToken.length) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    if (!crypto.timingSafeEqual(Buffer.from(callbackToken), Buffer.from(expectedToken))) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  // ── Parse body (received as raw buffer) ──────────────────
  let payload;
  try {
    payload = JSON.parse(req.body.toString());
  } catch {
    return res.status(400).json({ error: 'Invalid payload' });
  }

  const { external_id, status } = payload;
  if (!external_id || !status) return res.status(400).json({ error: 'Missing fields' });

  const db = getDB();

  if (status === 'PAID' || status === 'SETTLED') {
    const booking = db
      .prepare("SELECT * FROM bookings WHERE booking_ref = ? AND payment_status = 'pending'")
      .get(external_id);

    if (booking) {
      try {
        await markBookingPaidWithRefund(db, external_id);
        console.log('✅ Payment confirmed and slots deducted: ' + external_id);
        try {
          await sendRegistrationConfirmationIfNeeded(db, external_id);
        } catch (mailErr) {
          console.error('Failed to send confirmation email for ' + external_id + ':', mailErr.message);
        }
      } catch (err) {
        console.error('⚠ Payment received but could not reserve slots: ' + external_id, err.message);
      }
    }
  } else if (status === 'EXPIRED') {
    const booking = db
      .prepare("SELECT * FROM bookings WHERE booking_ref = ? AND payment_status = 'pending'")
      .get(external_id);

    if (booking) {
      db.prepare(
        "UPDATE bookings SET payment_status = 'expired' WHERE booking_ref = ?"
      ).run(external_id);
      console.log('⏳ Booking expired: ' + external_id);
    }
  }

  res.json({ success: true });
});

module.exports = router;
