# Bundle Promos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Bundle Promos section to the seagreen ticketing system with linked slot inventory, auto-refund on race condition, and a dedicated admin tracking panel.

**Architecture:** Bundles are stored as `category='Bundle'` events in the existing `events` table. A new `bundle_components` table maps bundle IDs to their two component event IDs. Slot checks and decrements happen against the bundle AND all component rows inside a single SQLite transaction. The public page renders bundles as the first section; the admin gets a dedicated Bundle Bookings panel.

**Tech Stack:** Node.js/Express, better-sqlite3, Nodemailer, Vanilla JS, HTML/CSS. No build step — changes to `public/` are live immediately after server restart.

---

## File Map

| File | What changes |
|---|---|
| `db/setup.js` | Create `bundle_components` table; add `refund_note` column to `bookings`; seed 3 bundle events + component rows |
| `routes/events.js` | Return `bundle_components` (id, name, category) on each event so the frontend can render component names and compute inclusions |
| `utils/xendit.js` | Add `createXenditRefund(invoiceId, amount)` |
| `routes/bookings.js` | Effective slot check at creation for bundles; extend `markBookingPaidIfPending` for bundle multi-row decrement + auto-refund |
| `routes/admin.js` | Extend cancel/delete to restore component slots for bundle bookings |
| `public/index.html` | Bundle CSS; `Bundle` filter chip; `buildCardHTML` bundle branch; render order Bundle → Competition → Workshop |
| `public/admin/index.html` | Bundle Bookings panel; component names sub-label in events editor |

---

## Task 1: DB schema — `bundle_components` table, `refund_note` column, bundle seeds

**Files:**
- Modify: `db/setup.js`

- [ ] **Step 1: Add `bundle_components` table creation and `refund_note` column migration to `initDB`**

In `db/setup.js`, inside the `db.exec(...)` block after the `settings` table, add:

```javascript
    CREATE TABLE IF NOT EXISTS bundle_components (
      bundle_event_id    INTEGER NOT NULL REFERENCES events(id),
      component_event_id INTEGER NOT NULL REFERENCES events(id),
      PRIMARY KEY (bundle_event_id, component_event_id)
    );
```

Then after the existing `hasConfirmationEmailSentAt` migration block, add:

```javascript
  const hasRefundNote = bookingColumns.some((c) => c.name === 'refund_note');
  if (!hasRefundNote) {
    db.exec('ALTER TABLE bookings ADD COLUMN refund_note TEXT');
  }
```

- [ ] **Step 2: Seed bundle events and `bundle_components` rows**

After the existing `seedEvents([...])` block (still inside `initDB`), add a separate bundle seeding block that runs independently of the `count === 0` check:

```javascript
  // Seed bundle events if none exist yet
  const { bundleCount } = db.prepare("SELECT COUNT(*) as bundleCount FROM events WHERE category = 'Bundle'").get();
  if (bundleCount === 0) {
    const brewers = db.prepare("SELECT id FROM events WHERE name LIKE 'Bukidnon Coffee Festival Brewers Cup%'").get();
    const latte   = db.prepare("SELECT id FROM events WHERE name LIKE 'Bukidnon Latte Art Throwdown%'").get();
    const roast   = db.prepare("SELECT id FROM events WHERE name LIKE 'Heart of the Heat%'").get();
    const adv     = db.prepare("SELECT id FROM events WHERE name LIKE 'Creating Your Cup%'").get();

    if (brewers && latte && roast && adv) {
      const insertBundle = db.prepare(`
        INSERT INTO events (name, date, time, day, description, tagline, total_slots, available_slots, price, category)
        VALUES (@name, @date, @time, @day, @description, @tagline, @total_slots, @available_slots, @price, @category)
      `);
      const insertComp = db.prepare(
        'INSERT OR IGNORE INTO bundle_components (bundle_event_id, component_event_id) VALUES (?, ?)'
      );

      const seedBundles = db.transaction(() => {
        insertBundle.run({
          name: 'Competition Bundle',
          date: 'May 29–30, 2026', time: 'Multi-Day', day: 1,
          description: 'Experience both the Brewers Cup and the Latte Art Throwdown at a bundled price. Compete in the brew and shine in the art — two events, one unforgettable festival.',
          tagline: 'Brew and pour — the full competition experience',
          total_slots: 10, available_slots: 10, price: 2800, category: 'Bundle'
        });
        const compBundle = db.prepare("SELECT id FROM events WHERE name = 'Competition Bundle'").get();
        insertComp.run(compBundle.id, brewers.id);
        insertComp.run(compBundle.id, latte.id);

        insertBundle.run({
          name: "Brewer's Master Track",
          date: 'May 29–30, 2026', time: 'Multi-Day', day: 1,
          description: "Compete in the Brewers Cup Origins then deepen your craft in the Advanced Brewing Workshop. A complete journey from competition floor to workshop table.",
          tagline: "From competition to mastery — the brewer's full path",
          total_slots: 10, available_slots: 10, price: 3250, category: 'Bundle'
        });
        const masterBundle = db.prepare("SELECT id FROM events WHERE name = \"Brewer's Master Track\"").get();
        insertComp.run(masterBundle.id, brewers.id);
        insertComp.run(masterBundle.id, adv.id);

        insertBundle.run({
          name: 'Workshop Bundle',
          date: 'May 29–30, 2026', time: 'Multi-Day', day: 1,
          description: 'Learn the fundamentals of roasting then elevate your brewing skills — two hands-on sessions that give you a complete view of coffee craft from bean to cup.',
          tagline: 'Roast it, brew it — two workshops, one coffee journey',
          total_slots: 10, available_slots: 10, price: 3500, category: 'Bundle'
        });
        const workshopBundle = db.prepare("SELECT id FROM events WHERE name = 'Workshop Bundle'").get();
        insertComp.run(workshopBundle.id, adv.id);
        insertComp.run(workshopBundle.id, roast.id);
      });

      seedBundles();
      console.log('✅ Bundle events seeded successfully');
    } else {
      console.warn('[setup] Could not seed bundles — component events not found');
    }
  }
```

- [ ] **Step 3: Verify by restarting the server and querying the DB**

```bash
kill $(pgrep -f "node server.js" | head -1) 2>/dev/null; sleep 1
cd /home/devconxbbc/seagreen_project && PORT=3001 node server.js >> /tmp/seagreen.log 2>&1 &
sleep 2
node -e "
const { getDB } = require('./db/setup');
const db = getDB();
console.log('Bundles:', db.prepare(\"SELECT id, name, available_slots FROM events WHERE category='Bundle'\").all());
console.log('Components:', db.prepare('SELECT * FROM bundle_components').all());
console.log('refund_note col:', db.prepare('PRAGMA table_info(bookings)').all().find(c => c.name === 'refund_note'));
"
```

Expected output:
```
Bundles: [
  { id: 5, name: 'Competition Bundle', available_slots: 10 },
  { id: 6, name: "Brewer's Master Track", available_slots: 10 },
  { id: 7, name: 'Workshop Bundle', available_slots: 10 }
]
Components: [
  { bundle_event_id: 5, component_event_id: 1 },
  { bundle_event_id: 5, component_event_id: 3 },
  { bundle_event_id: 6, component_event_id: 1 },
  { bundle_event_id: 6, component_event_id: 4 },
  { bundle_event_id: 7, component_event_id: 4 },
  { bundle_event_id: 7, component_event_id: 2 }
]
refund_note col: { cid: ..., name: 'refund_note', type: 'TEXT', ... }
```

---

## Task 2: Expose `bundle_components` in events API

**Files:**
- Modify: `routes/events.js`

- [ ] **Step 1: Update `GET /api/events` to join bundle components**

Replace the entire contents of `routes/events.js` with:

```javascript
const router = require('express').Router();
const { getDB } = require('../db/setup');

// GET /api/events — list all events with bundle_components for Bundle category
router.get('/', (req, res) => {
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
});

// GET /api/events/:id — single event
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'Invalid event id' });

  const db = getDB();
  const event = db.prepare('SELECT * FROM events WHERE id = ?').get(id);
  if (!event) return res.status(404).json({ error: 'Event not found' });

  res.json({ success: true, event });
});

module.exports = router;
```

- [ ] **Step 2: Verify the API response**

```bash
curl -s http://localhost:3001/api/events | node -e "
const d = JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));
d.events.filter(e => e.category === 'Bundle').forEach(e => {
  console.log(e.name, '→', e.bundle_components.map(c => c.name));
});
"
```

Expected:
```
Competition Bundle → [ 'Bukidnon Coffee Festival Brewers Cup: Origins', 'Bukidnon Latte Art Throwdown: Roots & Creations' ]
Brewer's Master Track → [ 'Bukidnon Coffee Festival Brewers Cup: Origins', 'Creating Your Cup: Advanced Brewing Workshop' ]
Workshop Bundle → [ 'Creating Your Cup: Advanced Brewing Workshop', 'Heart of the Heat: Roasting Starters Workshop' ]
```

---

## Task 3: `createXenditRefund` in `utils/xendit.js`

**Files:**
- Modify: `utils/xendit.js`

- [ ] **Step 1: Add `createXenditRefund` function**

At the bottom of `utils/xendit.js`, before `module.exports`, add:

```javascript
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
```

- [ ] **Step 2: Export it**

Change the `module.exports` line to:

```javascript
module.exports = { createXenditInvoice, getXenditInvoiceStatus, createXenditRefund };
```

---

## Task 4: Bundle slot logic in `routes/bookings.js`

**Files:**
- Modify: `routes/bookings.js`

- [ ] **Step 1: Import `createXenditRefund`**

Change line 4:
```javascript
const { createXenditInvoice, getXenditInvoiceStatus, createXenditRefund } = require('../utils/xendit');
```

- [ ] **Step 2: Add `getBundleComponentIds` helper**

After the `expirePendingBookingWindow` function (after line 11), add:

```javascript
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
```

- [ ] **Step 3: Use effective slot check at booking creation**

In the `POST /` handler, replace:
```javascript
    if (event.available_slots < numSlots) {
      return res.status(409).json({ error: `Only ${event.available_slots} slot(s) remaining.` });
    }
```
with:
```javascript
    const effectiveSlots = event.category === 'Bundle'
      ? getBundleEffectiveSlots(db, event)
      : event.available_slots;
    if (effectiveSlots < numSlots) {
      return res.status(409).json({ error: `Only ${effectiveSlots} slot(s) remaining.` });
    }
```

- [ ] **Step 4: Extend `markBookingPaidIfPending` for bundle multi-row decrement**

Replace the entire `markBookingPaidIfPending` function with:

```javascript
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
      for (const cid of componentIds) {
        const compRes = db
          .prepare('UPDATE events SET available_slots = available_slots - ? WHERE id = ? AND available_slots >= ?')
          .run(booking.slots, cid, booking.slots);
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

  // Non-bundle path (unchanged)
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
```

- [ ] **Step 5: Wire auto-refund in the webhook/refresh callers**

The two call sites of `markBookingPaidIfPending` are in the `/:ref/refresh` route (lines ~174 and ~170). Each currently calls it bare. Replace both `markBookingPaidIfPending(db, ref);` calls with an async-aware wrapper. Since `markBookingPaidIfPending` is sync, add an async helper at the module level after the function:

```javascript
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
```

Then in the `/:ref/refresh` route, replace:
```javascript
        markBookingPaidIfPending(db, ref);
```
with:
```javascript
        await markBookingPaidWithRefund(db, ref);
```

Also update `routes/webhooks.js` — find where `markBookingPaidIfPending` is called (if any) and apply the same swap. Check with:
```bash
grep -n "markBookingPaidIfPending" /home/devconxbbc/seagreen_project/routes/webhooks.js
```

- [ ] **Step 6: Fix cancel route in `routes/admin.js` to restore component slots for bundles**

In `routes/admin.js`, replace the `cancel` transaction inside `PATCH /bookings/:ref/cancel`:

```javascript
  const cancel = db.transaction(() => {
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
        for (const cid of componentIds) {
          db.prepare('UPDATE events SET available_slots = MIN(total_slots, available_slots + ?) WHERE id = ?')
            .run(booking.slots, cid);
        }
      }
    }
    db.prepare("UPDATE bookings SET payment_status = 'cancelled' WHERE booking_ref = ?").run(ref);
  });
```

Do the same for the `del` transaction in `DELETE /bookings/:ref` — same pattern (restore bundle component slots when `payment_status === 'paid'`):

```javascript
  const del = db.transaction(() => {
    if (booking.payment_status === 'paid') {
      db.prepare('UPDATE events SET available_slots = MIN(total_slots, available_slots + ?) WHERE id = ?')
        .run(booking.slots, booking.event_id);
      const event = db.prepare('SELECT category FROM events WHERE id = ?').get(booking.event_id);
      if (event?.category === 'Bundle') {
        const componentIds = db
          .prepare('SELECT component_event_id FROM bundle_components WHERE bundle_event_id = ?')
          .all(booking.event_id).map((r) => r.component_event_id);
        for (const cid of componentIds) {
          db.prepare('UPDATE events SET available_slots = MIN(total_slots, available_slots + ?) WHERE id = ?')
            .run(booking.slots, cid);
        }
      }
    }
    db.prepare('DELETE FROM bookings WHERE booking_ref = ?').run(ref);
  });
```

- [ ] **Step 7: Restart and verify booking creation rejects oversold bundle**

```bash
kill $(pgrep -f "node server.js" | head -1) 2>/dev/null; sleep 1
cd /home/devconxbbc/seagreen_project && PORT=3001 node server.js >> /tmp/seagreen.log 2>&1 &
sleep 2
# Get bundle event id
node -e "const {getDB}=require('./db/setup');const db=getDB();console.log(db.prepare(\"SELECT id,name FROM events WHERE category='Bundle'\").all())"
```

Then test slot check (replace EVENT_ID with the Competition Bundle id, e.g. 5):
```bash
curl -s -X POST http://localhost:3001/api/bookings \
  -H 'Content-Type: application/json' \
  -d '{"event_id":5,"attendee_name":"Test User","email":"test@test.com","phone":"+63912345678","slots":1}' \
  | node -e "process.stdin.resume();let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>console.log(JSON.parse(d)))"
```

Expected: `{ success: true, booking_ref: 'BCF-XXXXXXXX', payment_url: '...', total_amount: 2800 }`

---

## Task 5: Public page — bundle CSS, card, filter chip, render order

**Files:**
- Modify: `public/index.html`

- [ ] **Step 1: Add bundle CSS**

After `.badge-workshop { ... }` (around line 98), add:
```css
    .badge-bundle      { background: rgba(245,158,11,0.15); color: #92400e; border: 1px solid rgba(245,158,11,0.45); }
```

After `.overlay-workshop { ... }` (around line 357), add:
```css
    .overlay-bundle {
      background: linear-gradient(to top, rgba(120,53,15,1) 0%, rgba(120,53,15,0.82) 40%, rgba(120,53,15,0.12) 100%);
    }
```

After `.tagline-box-workshop { ... }` (around line 454), add:
```css
    .tagline-box-bundle    { background: #fffbeb; border-color: #fef3c7; }
```

After `.inclusion-icon-workshop { ... }` (around line 499), add:
```css
    .inclusion-icon-bundle  { background: #fffbeb; border-color: #fef3c7; color: #b45309; }
```

- [ ] **Step 2: Add Bundle filter chip**

Find:
```html
        <button type="button" class="chip-btn" data-filter="Workshop">Workshop</button>
```
Replace with:
```html
        <button type="button" class="chip-btn" data-filter="Workshop">Workshop</button>
        <button type="button" class="chip-btn" data-filter="Bundle">Bundle</button>
```

- [ ] **Step 3: Update `buildCardHTML` for bundle support**

Inside `buildCardHTML`, the function currently starts with:
```javascript
  const isComp      = ev.category === 'Competition';
  const accentClass = isComp ? 'competition' : 'workshop';
  ...
  const icon        = isComp ? 'ri-cup-line' : 'ri-book-open-line';
  const ctaLabel    = soldOut ? 'Fully Booked' : (isComp ? 'Register' : 'Buy Workshop Slot');
  const inclusions  = isComp ? compInclusions : workshopInclusions;
```

Replace those lines with:
```javascript
  const isComp      = ev.category === 'Competition';
  const isBundle    = ev.category === 'Bundle';
  const accentClass = isComp ? 'competition' : (isBundle ? 'bundle' : 'workshop');
  const dayLabel    = isBundle ? 'Multi-Day' : (dayLabels[ev.day] || `Day ${ev.day}`);
  const icon        = isComp ? 'ri-cup-line' : (isBundle ? 'ri-gift-line' : 'ri-book-open-line');
  const ctaLabel    = soldOut ? 'Fully Booked' : (isComp ? 'Register' : (isBundle ? 'Buy Bundle' : 'Buy Workshop Slot'));

  // For bundles: sum inclusions from each component event's category
  let inclusions;
  if (isBundle && ev.bundle_components && ev.bundle_components.length) {
    inclusions = [];
    ev.bundle_components.forEach((comp) => {
      const compIsComp = comp.category === 'Competition';
      (compIsComp ? compInclusions : workshopInclusions).forEach((inc) => {
        inclusions.push({ ...inc, text: `${inc.text} (${esc(comp.name.split(':')[0].trim())})` });
      });
    });
  } else {
    inclusions = isComp ? compInclusions : workshopInclusions;
  }
```

- [ ] **Step 4: Add "Included Events" row to bundle card body**

In `buildCardHTML`, find the `inclusionsHTML` const. Before `${inclusionsHTML}` in the card body template (around the `tagline-box` line), add a bundle components row. Change:

```javascript
      ${ev.tagline ? `<div class="tagline-box tagline-box-${accentClass}"><p class="tagline-text">&ldquo;${esc(ev.tagline)}&rdquo;</p></div>` : ''}
      ${inclusionsHTML}
```
to:
```javascript
      ${ev.tagline ? `<div class="tagline-box tagline-box-${accentClass}"><p class="tagline-text">&ldquo;${esc(ev.tagline)}&rdquo;</p></div>` : ''}
      ${isBundle && ev.bundle_components?.length ? `
        <div class="inclusions-label">Included Events</div>
        <ul class="inclusions-list" style="margin-bottom:12px;">
          ${ev.bundle_components.map(comp => `
            <li class="inclusion-item">
              <span class="inclusion-icon inclusion-icon-bundle">
                <img src="/register/assets/img/${comp.category === 'Competition' ? 'icon-CERT' : 'icon-KIT'}.svg" alt="" aria-hidden="true" class="inclusion-svg" />
              </span>
              <span class="inclusion-text">${esc(comp.name)}</span>
            </li>`).join('')}
        </ul>` : ''}
      ${inclusionsHTML}
```

- [ ] **Step 5: Fix price sub-label and effective slot display for bundles**

Find:
```javascript
        <span class="card-price">₱${ev.price.toLocaleString()}<span class="card-price-sub"> / slot</span></span>
```
Replace with:
```javascript
        <span class="card-price">₱${ev.price.toLocaleString()}<span class="card-price-sub"> / ${isBundle ? 'bundle' : 'slot'}</span></span>
```

For the slot count display, bundles use `ev.effective_slots` (which comes from the API). Find:
```javascript
  const soldOut     = ev.available_slots === 0;
  const urgent      = ev.available_slots > 0 && ev.available_slots <= 5;
```
Replace with:
```javascript
  const displaySlots = isBundle
    ? Math.min(ev.available_slots, ...(ev.bundle_components || []).map(c => {
        const found = eventsData.find(e => e.id === c.id);
        return found ? found.available_slots : ev.available_slots;
      }))
    : ev.available_slots;
  const soldOut     = displaySlots === 0;
  const urgent      = displaySlots > 0 && displaySlots <= 5;
  const slotsLabel  = soldOut ? 'Fully Booked' : (urgent ? `⚠ Only ${displaySlots} left` : `${displaySlots} Slots`);
```

Then remove the existing `const slotsLabel` line (it will be a duplicate).

In the slots indicator in the card body:
```javascript
          <div class="slots-count">${soldOut ? 'Fully Booked' : (urgent ? `⚠ Only ${ev.available_slots} left!` : ev.available_slots + ' / ' + ev.total_slots + ' slots')}</div>
          <div class="slots-bar"><div class="slots-bar-fill${pct >= 80 ? ' urgent' : ''}" style="width:${pct}%"></div></div>
```
Replace with:
```javascript
          <div class="slots-count">${soldOut ? 'Fully Booked' : (urgent ? `⚠ Only ${displaySlots} left!` : displaySlots + ' / ' + ev.total_slots + ' slots')}</div>
          <div class="slots-bar"><div class="slots-bar-fill${pct >= 80 ? ' urgent' : ''}" style="width:${pct}%"></div></div>
```

Also remove the existing `const slotsLabel = ...` line just above `const icon`, since we now define it above.

- [ ] **Step 6: Update `renderEventCards` render order**

Find:
```javascript
  const competitions = events.filter(ev => ev.category === 'Competition');
  const workshops    = events.filter(ev => ev.category === 'Workshop');

  let html = '';
  if (competitions.length) {
    html += buildSectionHTML('Feature Events', 'Coffee Competitions', competitions, dayLabels, compInclusions, workshopInclusions);
  }
  if (workshops.length) {
    html += buildSectionHTML('Hands-On Sessions', 'Workshops', workshops, dayLabels, compInclusions, workshopInclusions);
  }
```
Replace with:
```javascript
  const bundles      = events.filter(ev => ev.category === 'Bundle');
  const competitions = events.filter(ev => ev.category === 'Competition');
  const workshops    = events.filter(ev => ev.category === 'Workshop');

  let html = '';
  if (bundles.length) {
    html += buildSectionHTML('Save More', 'Bundle Promos', bundles, dayLabels, compInclusions, workshopInclusions);
  }
  if (competitions.length) {
    html += buildSectionHTML('Feature Events', 'Coffee Competitions', competitions, dayLabels, compInclusions, workshopInclusions);
  }
  if (workshops.length) {
    html += buildSectionHTML('Hands-On Sessions', 'Workshops', workshops, dayLabels, compInclusions, workshopInclusions);
  }
```

- [ ] **Step 7: Verify bundle section appears first in browser**

Open `http://localhost:3001/register/` and confirm:
1. Bundle Promos section appears at the top of the tickets section
2. Three bundle cards render with amber/gold styling
3. "Bundle" filter chip works — shows only bundle cards when clicked
4. Each card shows "Included Events" list and summed inclusions
5. Price shows "/ bundle"
6. CTA says "Buy Bundle"

---

## Task 6: Admin — Bundle Bookings panel + component names in editor

**Files:**
- Modify: `public/admin/index.html`

- [ ] **Step 1: Add Bundle Bookings panel HTML to dashboard**

Find this exact block in `public/admin/index.html`:
```html
      <div class="events-overview" id="events-overview">
        <div class="loading-spinner"></div>
      </div>
    </div>

    <!-- BOOKINGS PANEL -->
```
Replace with:
```html
      <div class="events-overview" id="events-overview">
        <div class="loading-spinner"></div>
      </div>
      <h3 style="font-family:'Playfair Display',serif;color:#92400e;margin:24px 0 16px;font-size:1.3rem;">Bundle Bookings</h3>
      <div id="bundle-bookings-list">
        <p class="table-empty">Loading…</p>
      </div>
    </div>

    <!-- BOOKINGS PANEL -->
```

- [ ] **Step 2: Add `renderBundleBookings` function**

In the admin JS, after the `renderEventsEditor` function, add:

```javascript
function renderBundleBookings(events, bundleComponents) {
  const container = document.getElementById('bundle-bookings-list');
  if (!container) return;

  const bundles = events.filter(e => e.category === 'Bundle');
  if (!bundles.length) {
    container.innerHTML = '<p class="table-empty">No bundle events found.</p>';
    return;
  }

  container.innerHTML = bundles.map(e => {
    const filled = e.total_slots - e.available_slots;
    const pct    = Math.round((filled / e.total_slots) * 100);
    const cls    = pct >= 100 ? 'full' : pct >= 80 ? 'urgent' : '';
    const comps  = (bundleComponents[e.id] || []).map(c => esc(c.name)).join(' + ') || '—';

    return `
      <div class="event-overview-card">
        <div>
          <div class="ev-name">${esc(e.name)}</div>
          <div class="ev-meta" style="color:#b45309;">Bundle: ${comps}</div>
        </div>
        <div>
          <div class="ev-stat-val">${e.stats.paid_bookings}</div>
          <div class="ev-stat-lbl">Paid</div>
        </div>
        <div>
          <div class="ev-stat-val">${e.stats.pending_bookings}</div>
          <div class="ev-stat-lbl">Pending</div>
        </div>
        <div>
          <div class="ev-stat-val">${peso(e.stats.revenue)}</div>
          <div class="ev-stat-lbl">Revenue</div>
        </div>
        <div>
          <div class="progress-label">
            <span>${filled} / ${e.total_slots} slots</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill ${cls}" style="width:${pct}%"></div>
          </div>
        </div>
      </div>`;
  }).join('');
}
```

- [ ] **Step 3: Update `renderEventsEditor` to show component names for bundles**

In `renderEventsEditor`, find:
```javascript
          <div class="ev-meta">${esc(e.date)} · ${esc(e.time)} · ${esc(e.category)}</div>
```
Replace with:
```javascript
          <div class="ev-meta">${esc(e.date)} · ${esc(e.time)} · ${esc(e.category)}${e.category === 'Bundle' && e.bundle_components?.length ? ' — Includes: ' + e.bundle_components.map(c => esc(c.name.split(':')[0].trim())).join(' + ') : ''}</div>
```

- [ ] **Step 4: Wire `renderBundleBookings` into the stats fetch call sites**

There are two places in `public/admin/index.html` where stats are fetched and `renderEventsEditor` is called (the dashboard load and the refresh interval). Both look like:

```javascript
      renderEventsOverview(statsData.events);
      renderEventsEditor(statsData.events);
```

For **each** of those two occurrences, replace with:

```javascript
      renderEventsOverview(statsData.events);
      renderEventsEditor(statsData.events);
      const bundleCompMap = {};
      (statsData.events || []).filter(e => e.category === 'Bundle').forEach(e => {
        bundleCompMap[e.id] = e.bundle_components || [];
      });
      renderBundleBookings(statsData.events || [], bundleCompMap);
```

Also update `routes/admin.js` → `GET /api/admin/stats` to include `bundle_components`. After the existing `const events = db.prepare(...)` line, add the components join, then update the `result` mapping:

```javascript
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
```

Then in the `result` mapping, add `bundle_components: compMap[e.id] || []` alongside the existing `stats` field:

```javascript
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
```
(Replace the old `result` mapping that has only `stats`.)

In `routes/admin.js`, after fetching `events`, add:
```javascript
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
```
(Remove the old `result` mapping that doesn't include `bundle_components`.)

- [ ] **Step 5: Verify admin panel**

Open `http://localhost:3001/admin/` and confirm:
1. Events editor shows bundle events with "Bundle — Includes: Competition Bundle + Latte Art" sub-label
2. Bundle Bookings panel shows 3 bundle rows with pending/paid/revenue counts
3. Price and slots inputs work on bundle events (save and reload to confirm)

---

## Task 7: Restart, smoke test, deploy

- [ ] **Step 1: Full server restart**

```bash
kill $(pgrep -f "node server.js" | head -1) 2>/dev/null; sleep 1
cd /home/devconxbbc/seagreen_project && PORT=3001 node server.js >> /tmp/seagreen.log 2>&1 &
sleep 3
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/register/
```
Expected: `200`

- [ ] **Step 2: Confirm no errors in log**

```bash
tail -30 /tmp/seagreen.log
```
Expected: No `Error` or `TypeError` lines. Should see `✅ Bundle events seeded successfully` on first run (or nothing on subsequent runs).

- [ ] **Step 3: End-to-end check**

```bash
# Confirm bundles + components in DB
node -e "
const {getDB}=require('./db/setup');const db=getDB();
console.log('Bundles:', db.prepare(\"SELECT id,name,price,available_slots FROM events WHERE category='Bundle'\").all());
console.log('Components:', db.prepare('SELECT bc.*, e.name FROM bundle_components bc JOIN events e ON bc.component_event_id=e.id').all());
"
```

- [ ] **Step 4: Build bukidnon_project if needed**

This task only touches `seagreen_project`. No build step needed — static files in `public/` are served directly.
