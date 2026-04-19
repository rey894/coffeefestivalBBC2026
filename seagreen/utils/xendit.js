const https = require('https');
const { getDB } = require('../db/setup');

const PAYMENT_WINDOW_SECONDS = 48 * 60 * 60;

function resolveXenditSecretKey() {
  try {
    const db = getDB();
    const row = db
      .prepare('SELECT value FROM settings WHERE key = ?')
      .get('xendit_secret_key');
    if (row?.value) return row.value;
  } catch {
    // Fallback to env if DB is unavailable for any reason.
  }
  return process.env.XENDIT_SECRET_KEY;
}

/**
 * Create a Xendit Invoice for a booking.
 * Docs: https://developers.xendit.co/api-reference/#create-invoice
 */
async function createXenditInvoice({
  external_id,
  amount,
  description,
  customer,
  event_name,
  booking_ref
}) {
  const secretKey = resolveXenditSecretKey();
  const baseUrl = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

  if (!secretKey || secretKey.startsWith('xnd_production_xxx')) {
    throw new Error('XENDIT_SECRET_KEY is not configured');
  }

  const payload = JSON.stringify({
    external_id,
    amount,
    description,
    currency: 'PHP',
    customer: {
      given_names: customer.given_names,
      email: customer.email,
      mobile_number: customer.mobile_number
    },
    customer_notification_preference: {
      invoice_created: ['email', 'whatsapp'],
      invoice_reminder: ['email'],
      invoice_paid:    ['email', 'whatsapp']
    },
    success_redirect_url: `${baseUrl}/success.html?ref=${booking_ref}`,
    failure_redirect_url: `${baseUrl}/failed.html?ref=${booking_ref}`,
    items: [
      {
        name: event_name,
        quantity: 1,
        price: amount,
        category: 'Event Ticket'
      }
    ],
    invoice_duration: PAYMENT_WINDOW_SECONDS,
    should_send_email: true
  });

  return xenditRequest({ method: 'POST', path: '/v2/invoices', payload, secretKey });
}

function xenditRequest({ method, path, payload, secretKey }) {
  const auth = Buffer.from(`${secretKey}:`).toString('base64');
  const hasBody = typeof payload === 'string';

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'api.xendit.co',
        path,
        method,
        headers: {
          Authorization: `Basic ${auth}`,
          ...(hasBody
            ? {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(payload)
              }
            : {})
        }
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => (raw += chunk));
        res.on('end', () => {
          let parsed = {};
          if (raw) {
            try {
              parsed = JSON.parse(raw);
            } catch {
              return reject(new Error('Invalid JSON from Xendit'));
            }
          }
          if (res.statusCode >= 400) {
            return reject(new Error(parsed.message || `Xendit error ${res.statusCode}`));
          }
          resolve(parsed);
        });
      }
    );
    req.setTimeout(15000, () => {
      req.destroy(new Error('Xendit request timed out after 15s'));
    });
    req.on('error', reject);
    if (hasBody) req.write(payload);
    req.end();
  });
}

async function getXenditInvoiceStatus({ invoiceId, externalId }) {
  const secretKey = resolveXenditSecretKey();
  if (!secretKey || secretKey.startsWith('xnd_production_xxx')) {
    throw new Error('XENDIT_SECRET_KEY is not configured');
  }

  if (invoiceId) {
    const invoice = await xenditRequest({
      method: 'GET',
      path: `/v2/invoices/${encodeURIComponent(invoiceId)}`,
      secretKey
    });
    return { status: invoice.status, invoice };
  }

  if (!externalId) {
    throw new Error('Missing invoiceId or externalId for Xendit lookup');
  }

  const invoices = await xenditRequest({
    method: 'GET',
    path: `/v2/invoices?external_id=${encodeURIComponent(externalId)}`,
    secretKey
  });

  const invoice = Array.isArray(invoices) && invoices.length ? invoices[0] : null;
  if (!invoice) throw new Error('Invoice not found in Xendit');

  return { status: invoice.status, invoice };
}

async function createXenditRefund(invoiceId, amount) {
  const secretKey = resolveXenditSecretKey();
  if (!secretKey || secretKey.startsWith('xnd_production_xxx')) {
    throw new Error('XENDIT_SECRET_KEY is not configured');
  }

  const payload = JSON.stringify({
    invoice_id: invoiceId,
    reason: 'OTHERS',
    amount
  });

  return xenditRequest({ method: 'POST', path: '/refunds', payload, secretKey });
}

module.exports = { createXenditInvoice, getXenditInvoiceStatus, createXenditRefund };
