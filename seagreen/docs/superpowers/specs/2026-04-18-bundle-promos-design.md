# Bundle Promos — Design Spec
**Date:** 2026-04-18
**Project:** seagreen_project (Haturiko Ticketing System)

---

## Overview

Add a **Bundle Promos** section to the ticketing system. Bundles combine two existing events at a discounted price. Slots are linked — booking a bundle decrements slots from the bundle record AND each of its component events atomically. A dedicated bundle tracking panel is added to the admin dashboard.

---

## 1. Data Model

### New table: `bundle_components`

```sql
CREATE TABLE IF NOT EXISTS bundle_components (
  bundle_event_id    INTEGER NOT NULL REFERENCES events(id),
  component_event_id INTEGER NOT NULL REFERENCES events(id),
  PRIMARY KEY (bundle_event_id, component_event_id)
);
```

### Bundle seed events (category = `'Bundle'`)

Seeded into the existing `events` table on first run (when table is empty, alongside existing seeds). Date/time set to `"May 29–30, 2026"` / `"Multi-Day"` to reflect the multi-event span.

| Name | Components | Price | Default Slots |
|---|---|---|---|
| Competition Bundle | Brewers Cup Origins + Latte Art Throwdown | ₱2,800 | 10 |
| Brewer's Master Track | Brewers Cup Origins + Advanced Brewing Workshop | ₱3,250 | 10 |
| Workshop Bundle | Advanced Brewing Workshop + Roasting Starters Workshop | ₱3,500 | 10 |

After seeding events, `bundle_components` rows are inserted mapping each bundle to its two component event IDs.

### Effective availability rule

```
effective_slots = min(bundle.available_slots, comp1.available_slots, comp2.available_slots)
```

Computed at booking creation (slot check) and surfaced in the public UI.

---

## 2. Booking Flow & API

### `POST /api/bookings` — creation

1. If event is a Bundle, query `bundle_components` for component IDs.
2. Compute `effective_slots = min(bundle.available_slots, each component's available_slots)`.
3. If `effective_slots < numSlots`, return 409 with a clear error message.
4. Otherwise, create the pending booking as normal (no slot deduction yet).

### Payment confirmation — `markBookingPaidIfPending`

Extended to handle bundles:

1. If the paid event is a Bundle, open a single SQLite transaction that:
   - Decrements `available_slots` on the bundle event row.
   - Decrements `available_slots` on each component event row.
   - If any component has insufficient slots at this point (race condition), the transaction rolls back — no slots are touched — and the booking is marked `failed`.
2. When the race condition path is triggered, immediately call `createXenditRefund(xendit_invoice_id, total_amount, 'slot_unavailable')` **outside** the transaction so the customer is refunded automatically. The refund result is logged; the booking record is updated with a `refund_note` field to record the Xendit refund ID.
3. Non-bundle events continue to use the existing single-event decrement logic.

### New `createXenditRefund` in `utils/xendit.js`

```
POST https://api.xendit.co/refunds
{
  invoice_id: <xendit_invoice_id>,
  reason: "OTHERS",
  amount: <total_amount>
}
```

Returns a refund ID logged to the console and stored in the booking record.

### Xendit invoice

No changes. Bundles use the same single invoice flow.

### Pending email

No changes. The existing `sendBookingPendingEmail` uses event name/date/time from the booking record. Bundle records store `"Multi-Day · May 29–30, 2026"` in the date field so it reads correctly.

---

## 3. Public Page UI

### Section render order (top → bottom)

1. **Bundle Promos** — eyebrow: `"Save More"`
2. **Coffee Competitions** — eyebrow: `"Feature Events"`
3. **Workshops** — eyebrow: `"Hands-On Sessions"`

### Filter chips

```
All | Competition | Workshop | Bundle
```

### Bundle card design

Same `event-card` structure as existing cards with these differences:

| Property | Value |
|---|---|
| Accent class | `bundle` (amber/gold color scheme) |
| Schedule pills | `"Multi-Day"` pill + date range pill + time pill |
| "Included Events" row | Shows component event names above inclusions (e.g. *Brewers Cup + Latte Art Throwdown*) |
| Inclusions | Summed from all component events (e.g. Competition Bundle: 2 Meals, 2 Snacks, 2 Kits, 2 Certificates) |
| CTA label | `"Buy Bundle"` |
| Guidelines button | Not shown |
| Price sub-label | `"/ bundle"` instead of `"/ slot"` |
| Availability displayed | Effective availability (min of bundle + components) |

### New CSS additions

- `.badge-bundle` — amber chip style
- `.overlay-bundle` — amber gradient overlay on card image
- `.tagline-box-bundle` — amber tint tagline box
- `.inclusion-icon-bundle` — amber icon background

---

## 4. Admin Panel

### Events editor

- Bundle events appear in the same `renderEventsEditor` list.
- Each bundle card shows a "Includes: X + Y" sub-label beneath the event name (loaded from `bundle_components` via the stats API).
- Price and total slots inputs work identically to existing events.

### New "Bundle Bookings" panel

A dedicated section on the admin dashboard (separate from the main bookings table):

- One row per bundle event showing:
  - Bundle name
  - Component event names
  - Paid bookings count
  - Pending bookings count
  - Revenue
  - Slots fill bar (uses bundle's own slots, not component slots)
- Rendered from existing `/api/admin/stats` data filtered to `category === 'Bundle'`.
- No new API routes required.

### Main bookings table

Bundle bookings continue to appear here with `category = Bundle` in the category column. Searchable and filterable as normal.

---

## 5. Files to Change

| File | Change |
|---|---|
| `db/setup.js` | Create `bundle_components` table; add `refund_note` column to `bookings`; seed 3 bundle events + component mappings |
| `utils/xendit.js` | Add `createXenditRefund(invoiceId, amount, reason)` function |
| `routes/bookings.js` | Effective slot check at creation; multi-row slot decrement at payment; auto-refund on race condition |
| `routes/admin.js` | Expose `bundle_components` data in stats response so admin UI can show component names |
| `public/index.html` | New `Bundle` filter chip; `buildCardHTML` bundle branch; `renderEventCards` render order; bundle CSS |
| `public/admin/index.html` | New "Bundle Bookings" panel in dashboard; component name sub-label in events editor |
