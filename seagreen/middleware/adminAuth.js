const crypto = require('crypto');

/**
 * HTTP Basic Auth middleware for admin routes.
 * Credentials are taken from ADMIN_USER / ADMIN_PASSWORD env vars.
 */
module.exports = function adminAuth(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Basic ')) {
    res.set('WWW-Authenticate', 'Basic realm="BCF Admin"');
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const encoded = authHeader.slice('Basic '.length);
  const decoded = Buffer.from(encoded, 'base64').toString('utf8');
  const colonIndex = decoded.indexOf(':');

  if (colonIndex === -1) {
    res.set('WWW-Authenticate', 'Basic realm="BCF Admin"');
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const username = decoded.slice(0, colonIndex);
  const password = decoded.slice(colonIndex + 1);

  const candidates = [
    {
      role: 'admin',
      user: process.env.ADMIN_USER || '',
      pass: process.env.ADMIN_PASSWORD || ''
    },
    {
      role: 'superadmin',
      user: process.env.SUPERADMIN_USER || '',
      pass: process.env.SUPERADMIN_PASSWORD || ''
    }
  ];

  const secureEqual = (a, b) =>
    a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

  for (const candidate of candidates) {
    if (!candidate.user || !candidate.pass) continue;

    const userMatch = secureEqual(username, candidate.user);
    const passMatch = secureEqual(password, candidate.pass);

    if (userMatch && passMatch) {
      req.adminRole = candidate.role;
      req.adminUser = candidate.user;
      return next();
    }
  }


  res.set('WWW-Authenticate', 'Basic realm="BCF Admin"');
  return res.status(401).json({ error: 'Unauthorized' });
};
