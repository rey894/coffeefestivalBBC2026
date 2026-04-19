# Bundle Card Mobile UX — Design Spec
**Date:** 2026-04-18
**Project:** seagreen_project (Haturiko Ticketing System)

---

## Overview

Bundle event cards are currently too tall (they render two full inclusion lists inline). This spec covers three targeted improvements: moving inclusions into a modal, showing a composite split-image per bundle, and tightening the card layout for mobile devices.

Only `public/index.html` is modified — no server changes.

---

## 1. Inclusions Modal

### Trigger
A small amber `"What's included? →"` text button (`<button class="bundle-details-btn">`) appears in the bundle card body, between the tagline box and the price row. It replaces both the "Included Events" list and the full "Inclusions" list that are currently rendered inline.

### Modal HTML (static, placed before `</body>`)
One shared modal element — populated dynamically when opened:

```html
<div id="bundle-modal-backdrop" class="bundle-modal-backdrop" hidden>
  <div class="bundle-modal" role="dialog" aria-modal="true" aria-labelledby="bundle-modal-title">
    <button class="bundle-modal-close" aria-label="Close">&times;</button>
    <div id="bundle-modal-body"></div>
  </div>
</div>
```

### Modal content (JS-rendered inside `#bundle-modal-body`)
```html
<div class="bundle-modal-header">
  <span class="badge badge-bundle">Bundle</span>
  <h3 id="bundle-modal-title">{Bundle Name}</h3>
  <p class="bundle-modal-price">₱{price} / bundle</p>
</div>
<div class="bundle-modal-section">
  <div class="bundle-modal-section-label">Included Events</div>
  <ul class="inclusions-list">
    {component events with icon-CERT / icon-KIT}
  </ul>
</div>
<div class="bundle-modal-section">
  <div class="bundle-modal-section-label">What You Get</div>
  <ul class="inclusions-list">
    {full inclusions list with component name suffix}
  </ul>
</div>
```

### Behaviour
- Open: remove `hidden`, disable body scroll (`document.body.style.overflow = 'hidden'`)
- Close: add `hidden`, re-enable scroll — triggered by ✕ button OR backdrop click
- `openBundleDetailsModal(eventId)` function — looks up event in `eventsData`, populates `#bundle-modal-body`, removes `hidden`
- Wire `[data-bundle-details-id]` buttons after `renderEventCards` (same pattern as `[data-guidelines-id]`)

### CSS
```css
/* Modal backdrop */
.bundle-modal-backdrop {
  position: fixed; inset: 0; z-index: 1100;
  background: rgba(0,0,0,0.55); backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center; padding: 16px;
}
.bundle-modal-backdrop[hidden] { display: none; }

/* Modal sheet */
.bundle-modal {
  background: #fff; border-radius: 1.5rem;
  width: 100%; max-width: 480px; max-height: 85vh; overflow-y: auto;
  padding: 28px 24px 32px;
  position: relative;
  box-shadow: 0 32px 80px rgba(0,0,0,0.25);
}

/* Close button — 44px tap target */
.bundle-modal-close {
  position: absolute; top: 16px; right: 16px;
  width: 44px; height: 44px; border: none; background: #f5f5f5;
  border-radius: 50%; font-size: 1.4rem; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  color: #555; line-height: 1;
}
.bundle-modal-close:hover { background: #ffe8cc; color: #92400e; }

/* Modal header */
.bundle-modal-header { margin-bottom: 20px; padding-right: 40px; }
.bundle-modal-header h3 { font-family: 'Playfair Display', serif; font-size: 1.35rem; margin: 6px 0 4px; }
.bundle-modal-price { color: #92400e; font-weight: 600; font-size: 1rem; }

/* Section label */
.bundle-modal-section { margin-top: 18px; }
.bundle-modal-section-label {
  font-family: 'Josefin Sans', sans-serif; font-size: 0.7rem;
  letter-spacing: 0.14em; text-transform: uppercase; color: #92400e;
  margin-bottom: 10px;
}

/* Trigger button */
.bundle-details-btn {
  background: none; border: none; cursor: pointer;
  font-family: 'Josefin Sans', sans-serif; font-size: 0.78rem;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: #b45309; text-decoration: underline; text-decoration-color: rgba(180,83,9,0.35);
  padding: 0; margin-bottom: 14px;
}
.bundle-details-btn:hover { color: #92400e; }

/* Mobile: bottom-sheet */
@media (max-width: 640px) {
  .bundle-modal-backdrop { align-items: flex-end; padding: 0; }
  .bundle-modal { border-radius: 1.5rem 1.5rem 0 0; max-height: 90vh; max-height: 90dvh; }
}
```

---

## 2. Composite Split Image

### Goal
Visually communicate "two events in one" by showing each component event's image in the card media area.

### Structure
Replace the single `<img>` in the bundle card media area with two half-width image elements:

```html
<div class="event-card-media">
  <div class="bundle-split-media">
    <img class="bundle-half-img" src="{comp1.src}" style="object-position:{comp1.position}" alt="" />
    <div class="bundle-split-divider"></div>
    <img class="bundle-half-img" src="{comp2.src}" style="object-position:{comp2.position}" alt="" />
  </div>
  <div class="card-overlay overlay-bundle"></div>
  <div class="card-image-content">…</div>
</div>
```

If `bundle_components` is empty or has fewer than 2 entries, fall back to the existing single-image `<img>` path.

### CSS
```css
.bundle-split-media {
  position: absolute; inset: 0;
  display: flex;
}
.bundle-half-img {
  width: 50%; height: 100%;
  object-fit: cover;
  display: block;
}
.bundle-split-divider {
  width: 3px; flex-shrink: 0;
  background: linear-gradient(to bottom, rgba(245,158,11,0.15), rgba(245,158,11,0.7), rgba(245,158,11,0.15));
  z-index: 1;
}
```

`resolveEventVisual()` is called on each component event object to get `src` and `position`.

---

## 3. Mobile Grid Fix

`minmax(320px, 1fr)` clips on 375px viewport. Change to `minmax(290px, 1fr)`.

Also reduce card image height on mobile: at `max-width: 640px`, `event-card-media { height: 260px; }` (down from 340px default).

---

## 4. Files to Change

| File | Change |
|---|---|
| `public/index.html` | Bundle modal HTML + CSS; split-image media in `buildCardHTML`; modal open/close JS; `renderEventCards` wire-up; grid minmax; mobile card-media height |
