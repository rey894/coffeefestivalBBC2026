require('dotenv').config();
const express     = require('express');
const helmet      = require('helmet');
const cors        = require('cors');
const compression = require('compression');
const path        = require('path');
const { initDB }  = require('./db/setup');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Security headers ─────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc:  ["'self'"],
        scriptSrc:   ["'self'", "'unsafe-inline'", 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com'],
        styleSrc:    ["'self'", "'unsafe-inline'", 'fonts.googleapis.com', 'cdnjs.cloudflare.com'],
        fontSrc:     ["'self'", 'fonts.gstatic.com'],
        imgSrc:      ["'self'", 'data:', 'api.qrserver.com', 'storage.readdy-site.link'],
        connectSrc:  ["'self'"],
        frameSrc:    ["'self'"],
        objectSrc:   ["'none'"]
      }
    }
  })
);
app.use(cors({ origin: process.env.BASE_URL || 'http://localhost:3000' }));

// ── Gzip compression ─────────────────────────────────────
app.use(compression());

// ── Body parsing — raw buffer for webhook route ───────────
app.use('/api/webhooks', express.raw({ type: 'application/json' }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ── Static files with long-lived cache for assets ────────
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets'), {
  maxAge: '30d',
  immutable: true,
}));
// Also expose assets under /register for subpath-based deployments.
app.use('/register/assets', express.static(path.join(__dirname, 'public', 'assets'), {
  maxAge: '30d',
  immutable: true,
}));
app.use('/admin', express.static(path.join(__dirname, 'public', 'admin'), {
  maxAge: '1h',
}));
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1h',
  index: false,
}));

// ── API routes ────────────────────────────────────────────
app.use('/api/events',   require('./routes/events'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/webhooks', require('./routes/webhooks'));
app.use('/api/admin',    require('./routes/admin'));

// ── Main site (Bukidnon Coffee Festival frontend) ────────
app.use(express.static(path.join(__dirname, 'public', 'site'), {
  maxAge: '1h',
  index: false,
}));

// Serve the main site SPA for all non-API, non-register routes.
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'site', 'index.html'));
});

// ── App fallback ──────────────────────────────────────────
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Not found' });
  }
  // Serve index for web routes like /register so public URL resolves with HTTP 200.
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ─────────────────────────────────────────────────
initDB();
app.listen(PORT, () => {
  console.log(`\n🌿 Seagreens Ticketing running → http://localhost:${PORT}`);
  console.log(`   Admin dashboard         → http://localhost:${PORT}/admin/\n`);
});
