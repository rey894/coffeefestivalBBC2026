const router = require('express').Router();
const { getDB } = require('../db/setup');

// GET /api/events — list all events with bundle_components for Bundle category
router.get('/', (req, res) => {
  try {
    const db = getDB();
    const events = db.prepare('SELECT * FROM events ORDER BY day, time').all();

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
      bundle_components: compMap[e.id] || []
    }));

    res.json({ success: true, events: result });
  } catch (err) {
    console.error('[events] Failed to fetch events:', err.message);
    res.status(500).json({ error: 'Failed to load events.' });
  }
});

// GET /api/events/:id — single event
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid event id' });
  try {
    const db = getDB();
    const event = db.prepare('SELECT * FROM events WHERE id = ?').get(id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json({ success: true, event });
  } catch (err) {
    console.error('[events] Failed to fetch event:', err.message);
    res.status(500).json({ error: 'Failed to load event.' });
  }
});

module.exports = router;
