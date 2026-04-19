const nodemailer = require('nodemailer');
const path = require('path');

let transporter;

function parseBoolean(value) {
  return String(value || '').toLowerCase() === 'true';
}

function getMailConfig() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = parseBoolean(process.env.SMTP_SECURE);
  const from = process.env.SMTP_FROM || `Seagreens BCF <${user}>`;

  return { host, port, secure, from, auth: { user, pass } };
}

function getTransporter() {
  if (transporter) return transporter;

  const config = getMailConfig();
  if (!config) return null;

  transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth
  });

  return transporter;
}

function formatCurrency(value) {
  const amount = Number(value || 0);
  return `PHP ${amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBaseUrl() {
  return (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
}

function buildEmailHtml(booking) {
  const baseUrl = getBaseUrl();
  const ticketUrl = `${baseUrl}/success.html?ref=${encodeURIComponent(booking.booking_ref)}`;
  const logoUrl = `${baseUrl}/assets/img/BCF.png`;
  const qrData = encodeURIComponent(`BCF-${booking.booking_ref}`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${qrData}`;

  return `
  <div style="font-family:Arial,sans-serif;line-height:1.55;color:#1a2a1a;max-width:680px;margin:0 auto;padding:20px;background:#f6f8f6;">
    <div style="background:linear-gradient(180deg,#194c2a 0%,#26625f 100%);padding:22px;border-radius:12px 12px 0 0;text-align:center;">
      <img src="${logoUrl}" alt="Bukidnon Business Club" width="112" style="display:block;margin:0 auto 12px;height:auto;" />
      <h2 style="margin:0;color:#ffffff;font-size:26px;letter-spacing:0.03em;">Registration Confirmed</h2>
      <p style="margin:8px 0 0;color:#d8f0e0;font-size:14px;">Bukidnon Coffee Festival 2026</p>
    </div>

    <div style="background:#ffffff;border:1px solid #dce7dc;border-top:none;border-radius:0 0 12px 12px;padding:20px;">
      <p style="margin:0 0 16px;">Hi <strong>${escapeHtml(booking.attendee_name)}</strong>, your payment is successful and your slot is now reserved.</p>

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background:#f8fbf8;border:1px solid #e1ebe1;border-radius:10px;overflow:hidden;">
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Booking Reference:</strong> ${escapeHtml(booking.booking_ref)}</td></tr>
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Event:</strong> ${escapeHtml(booking.event_name)}</td></tr>
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Schedule:</strong> ${escapeHtml(booking.event_date)} at ${escapeHtml(booking.event_time)}</td></tr>
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Slots:</strong> ${escapeHtml(booking.slots)}</td></tr>
        <tr><td style="padding:12px 14px;"><strong>Total Paid:</strong> ${formatCurrency(booking.total_amount)}</td></tr>
      </table>

      <div style="text-align:center;padding:20px 0 12px;">
        <img src="${qrUrl}" alt="Ticket QR Code" width="170" height="170" style="display:block;margin:0 auto;border:1px solid #d7e5d7;border-radius:8px;background:#fff;padding:8px;" />
        <p style="margin:10px 0 0;color:#4b5a4d;font-size:13px;">Show this QR code at the event entrance.</p>
      </div>

      <div style="text-align:center;padding:4px 0 12px;">
        <a href="${ticketUrl}" style="display:inline-block;background:#194c2a;color:#ffffff;text-decoration:none;padding:11px 16px;border-radius:8px;font-weight:600;">View Ticket Page</a>
      </div>

      <p style="margin:10px 0 0;font-size:12px;color:#66736a;">Need help? Reply to this email or contact the Bukidnon Business Club team.</p>
    </div>

    <div style="text-align:center;color:#6a7a6d;font-size:12px;padding:12px 10px;">
      <div>Bukidnon Business Club</div>
      <div style="margin-top:2px;">Haturiko Ticketing System</div>
      <div style="margin-top:2px;">This is an automated message for successful registration payment.</div>
    </div>
  </div>`;
}

function buildEmailText(booking) {
  const baseUrl = getBaseUrl();
  const ticketUrl = `${baseUrl}/success.html?ref=${encodeURIComponent(booking.booking_ref)}`;

  return [
    'Registration Confirmed',
    '',
    `Hi ${booking.attendee_name}, your registration is successful for Bukidnon Coffee Festival 2026.`,
    '',
    `Registration Reference: ${booking.booking_ref}`,
    `Event: ${booking.event_name}`,
    `Schedule: ${booking.event_date} at ${booking.event_time}`,
    `Slots: ${booking.slots}`,
    `Total Paid: ${formatCurrency(booking.total_amount)}`,
    `Ticket Page: ${ticketUrl}`,
    `QR Code: https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(`BCF-${booking.booking_ref}`)}`,
    '',
    'Please keep this email for your records and present your registration reference at the event entrance.'
  ].join('\n');
}

function resolveGuidelinesPdf(eventName) {
  const name = String(eventName || '').toLowerCase();
  if (name.includes('brewers cup') || name.includes('origins')) {
    return {
      filePath: path.join(__dirname, '..', 'public', 'assets', 'pdf', 'brewers-cup-guidelines.pdf'),
      filename: 'Brewers Cup Guidelines - Bukidnon Coffee Festival 2026.pdf'
    };
  }
  if (name.includes('latte art')) {
    return {
      filePath: path.join(__dirname, '..', 'public', 'assets', 'pdf', 'latte-art-guidelines.pdf'),
      filename: 'Latte Art Throwdown Guidelines - Bukidnon Coffee Festival 2026.pdf'
    };
  }
  return null;
}

function buildPendingEmailHtml(booking, paymentUrl) {
  const baseUrl = getBaseUrl();
  const logoUrl = `${baseUrl}/assets/img/BCF.png`;
  const deadline = new Date(Date.now() + 48 * 60 * 60 * 1000).toLocaleString('en-PH', {
    timeZone: 'Asia/Manila',
    dateStyle: 'long',
    timeStyle: 'short'
  });

  return `
  <div style="font-family:Arial,sans-serif;line-height:1.55;color:#1a2a1a;max-width:680px;margin:0 auto;padding:20px;background:#f6f8f6;">
    <div style="background:linear-gradient(180deg,#194c2a 0%,#26625f 100%);padding:22px;border-radius:12px 12px 0 0;text-align:center;">
      <img src="${logoUrl}" alt="Bukidnon Business Club" width="112" style="display:block;margin:0 auto 12px;height:auto;" />
      <h2 style="margin:0;color:#ffffff;font-size:26px;letter-spacing:0.03em;">Your Slot is Reserved</h2>
      <p style="margin:8px 0 0;color:#d8f0e0;font-size:14px;">Bukidnon Coffee Festival 2026</p>
    </div>

    <div style="background:#ffffff;border:1px solid #dce7dc;border-top:none;border-radius:0 0 12px 12px;padding:20px;">
      <p style="margin:0 0 16px;">Hi <strong>${escapeHtml(booking.attendee_name)}</strong>, your slot has been reserved. Please complete payment to confirm your registration.</p>

      <div style="background:#fff8e1;border:1px solid #f5c542;border-radius:8px;padding:12px 16px;margin-bottom:16px;">
        <strong style="color:#7a5c00;">&#9888; Payment Deadline:</strong>
        <span style="color:#5a4000;"> ${escapeHtml(deadline)} (Philippine Time)</span>
        <p style="margin:6px 0 0;font-size:13px;color:#7a5c00;">Your slot will be released if payment is not completed within 48 hours.</p>
      </div>

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background:#f8fbf8;border:1px solid #e1ebe1;border-radius:10px;overflow:hidden;margin-bottom:16px;">
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Booking Reference:</strong> ${escapeHtml(booking.booking_ref)}</td></tr>
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Event:</strong> ${escapeHtml(booking.event_name)}</td></tr>
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Schedule:</strong> ${escapeHtml(booking.event_date)} at ${escapeHtml(booking.event_time)}</td></tr>
        <tr><td style="padding:12px 14px;border-bottom:1px solid #e6eee6;"><strong>Slots:</strong> ${escapeHtml(String(booking.slots))}</td></tr>
        <tr><td style="padding:12px 14px;"><strong>Amount Due:</strong> ${formatCurrency(booking.total_amount)}</td></tr>
      </table>

      <div style="text-align:center;padding:8px 0 16px;">
        <a href="${escapeHtml(paymentUrl)}" style="display:inline-block;background:#194c2a;color:#ffffff;text-decoration:none;padding:13px 28px;border-radius:8px;font-weight:700;font-size:16px;">Complete Payment Now</a>
      </div>

      <p style="margin:10px 0 0;font-size:12px;color:#66736a;">If you did not make this registration, please ignore this email. Need help? Contact the Bukidnon Business Club team.</p>
    </div>

    <div style="text-align:center;color:#6a7a6d;font-size:12px;padding:12px 10px;">
      <div>Bukidnon Business Club</div>
      <div style="margin-top:2px;">Haturiko Ticketing System</div>
      <div style="margin-top:2px;">This is an automated message — your slot is pending payment.</div>
    </div>
  </div>`;
}

function buildPendingEmailText(booking, paymentUrl) {
  const deadline = new Date(Date.now() + 48 * 60 * 60 * 1000).toLocaleString('en-PH', {
    timeZone: 'Asia/Manila',
    dateStyle: 'long',
    timeStyle: 'short'
  });

  return [
    'Your Slot is Reserved — Complete Payment Within 48 Hours',
    '',
    `Hi ${booking.attendee_name}, your slot has been reserved for Bukidnon Coffee Festival 2026.`,
    '',
    `Booking Reference: ${booking.booking_ref}`,
    `Event: ${booking.event_name}`,
    `Schedule: ${booking.event_date} at ${booking.event_time}`,
    `Slots: ${booking.slots}`,
    `Amount Due: ${formatCurrency(booking.total_amount)}`,
    '',
    `IMPORTANT: Payment must be completed by ${deadline} (Philippine Time).`,
    'Your slot will be released if payment is not received within 48 hours.',
    '',
    `Complete your payment here: ${paymentUrl}`,
    '',
    'If you did not make this registration, please ignore this email.'
  ].join('\n');
}

async function sendBookingPendingEmail(db, bookingRef, paymentUrl) {
  const booking = db
    .prepare(
      `SELECT b.booking_ref, b.attendee_name, b.email, b.slots, b.total_amount,
              b.payment_status,
              e.name AS event_name, e.date AS event_date, e.time AS event_time
       FROM bookings b
       JOIN events e ON b.event_id = e.id
       WHERE b.booking_ref = ?`
    )
    .get(bookingRef);

  if (!booking || booking.payment_status !== 'pending') {
    return { success: false, skipped: true };
  }

  const config = getMailConfig();
  const mailer = getTransporter();
  if (!config || !mailer) {
    return { success: false, skipped: true, reason: 'smtp-not-configured' };
  }

  await mailer.sendMail({
    from: config.from,
    to: booking.email,
    subject: `Your Slot is Reserved – Complete Payment for ${booking.event_name}`,
    text: buildPendingEmailText(booking, paymentUrl),
    html: buildPendingEmailHtml(booking, paymentUrl)
  });

  return { success: true };
}

async function sendRegistrationConfirmationIfNeeded(db, bookingRef) {
  const booking = db
    .prepare(
      `SELECT b.booking_ref, b.attendee_name, b.email, b.slots, b.total_amount,
              b.payment_status, b.confirmation_email_sent_at,
              e.name AS event_name, e.date AS event_date, e.time AS event_time
       FROM bookings b
       JOIN events e ON b.event_id = e.id
       WHERE b.booking_ref = ?`
    )
    .get(bookingRef);

  if (!booking || booking.payment_status !== 'paid' || booking.confirmation_email_sent_at) {
    return { success: false, skipped: true };
  }

  const config = getMailConfig();
  const mailer = getTransporter();
  if (!config || !mailer) {
    return { success: false, skipped: true, reason: 'smtp-not-configured' };
  }

  const pdf = resolveGuidelinesPdf(booking.event_name);
  const attachments = pdf
    ? [{ filename: pdf.filename, path: pdf.filePath, contentType: 'application/pdf' }]
    : [];

  await mailer.sendMail({
    from: config.from,
    to: booking.email,
    subject: `Registration Confirmed - ${booking.event_name}`,
    text: buildEmailText(booking),
    html: buildEmailHtml(booking),
    attachments
  });

  db.prepare(
    'UPDATE bookings SET confirmation_email_sent_at = CURRENT_TIMESTAMP WHERE booking_ref = ? AND confirmation_email_sent_at IS NULL'
  ).run(bookingRef);

  return { success: true, skipped: false };
}

module.exports = { sendRegistrationConfirmationIfNeeded, sendBookingPendingEmail };