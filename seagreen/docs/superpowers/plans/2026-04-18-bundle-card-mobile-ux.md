# Bundle Card Mobile UX Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Shorten bundle cards by moving inclusions into a modal popup, add a composite split-image showing both component event photos, and fix the card grid for mobile screens.

**Architecture:** All changes are in `public/index.html` (vanilla JS, HTML, CSS — no build step). The bundle modal is a single shared `<div>` placed before `</body>` and populated by `openBundleDetailsModal(eventId)`. The split image uses two `<img>` tags inside the existing `.event-card-media` container. The grid breakpoint is tightened from `320px` to `290px` minmax.

**Tech Stack:** Vanilla HTML/CSS/JS, no build step. Changes are live on server restart (or immediately for static files served from `public/`).

---

## File Map

| File | What changes |
|---|---|
| `public/index.html` | (1) New CSS for modal + split-image + mobile tweaks; (2) Bundle modal HTML before `</body>`; (3) `buildCardHTML` — split-image media, remove inline inclusions, add details button; (4) `openBundleDetailsModal` function + close logic; (5) `renderEventCards` wire-up; (6) Grid minmax + mobile card-media height |

---

## Task 1: CSS — modal, split image, mobile fixes

**Files:**
- Modify: `public/index.html` (CSS `<style>` block, around line 505 after `.inclusion-text`)

- [ ] **Step 1: Add bundle modal CSS**

After the line:
```css
    .inclusion-text { padding-top: 10px; }
```
Add:
```css
    /* ── Bundle details modal ───────────────────────── */
    .bundle-modal-backdrop {
      position: fixed; inset: 0; z-index: 1100;
      background: rgba(0,0,0,0.55); backdrop-filter: blur(4px);
      display: flex; align-items: center; justify-content: center; padding: 16px;
    }
    .bundle-modal-backdrop[hidden] { display: none; }
    .bundle-modal {
      background: #fff; border-radius: 1.5rem;
      width: 100%; max-width: 480px; max-height: 85vh; overflow-y: auto;
      padding: 28px 24px 32px; position: relative;
      box-shadow: 0 32px 80px rgba(0,0,0,0.25);
    }
    .bundle-modal-close {
      position: absolute; top: 16px; right: 16px;
      width: 44px; height: 44px; border: none; background: #f5f5f5;
      border-radius: 50%; font-size: 1.5rem; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      color: #555; line-height: 1; padding: 0;
    }
    .bundle-modal-close:hover { background: #ffe8cc; color: #92400e; }
    .bundle-modal-header { margin-bottom: 20px; padding-right: 48px; }
    .bundle-modal-header h3 {
      font-family: 'Playfair Display', serif; font-size: 1.35rem; margin: 8px 0 4px;
    }
    .bundle-modal-price { color: #92400e; font-weight: 600; font-size: 1rem; margin: 0; }
    .bundle-modal-section { margin-top: 20px; }
    .bundle-modal-section-label {
      font-family: 'Josefin Sans', sans-serif; font-size: 0.7rem;
      letter-spacing: 0.14em; text-transform: uppercase; color: #92400e;
      margin-bottom: 10px;
    }
    .bundle-details-btn {
      background: none; border: none; cursor: pointer;
      font-family: 'Josefin Sans', sans-serif; font-size: 0.78rem;
      letter-spacing: 0.1em; text-transform: uppercase;
      color: #b45309; text-decoration: underline;
      text-decoration-color: rgba(180,83,9,0.35);
      padding: 0; margin-bottom: 14px; display: block;
    }
    .bundle-details-btn:hover { color: #92400e; }
    /* ── Bundle split image ─────────────────────────── */
    .bundle-split-media {
      position: absolute; inset: 0; display: flex;
    }
    .bundle-half-img {
      width: 50%; height: 100%; object-fit: cover; display: block;
    }
    .bundle-split-divider {
      width: 3px; flex-shrink: 0;
      background: linear-gradient(to bottom,
        rgba(245,158,11,0.1), rgba(245,158,11,0.75), rgba(245,158,11,0.1));
      z-index: 1;
    }
```

- [ ] **Step 2: Add mobile tweaks in the `@media (max-width: 640px)` block**

Find the existing `@media (max-width: 640px)` block (around line 849). It already has:
```css
      .modal { border-radius: 20px 20px 0 0; max-height: 95vh; max-height: 95dvh; }
      .modal-overlay { align-items: flex-end; padding: 0; }
```
Add these lines inside the same media block:
```css
      .bundle-modal-backdrop { align-items: flex-end; padding: 0; }
      .bundle-modal { border-radius: 1.5rem 1.5rem 0 0; max-height: 90vh; max-height: 90dvh; }
      .event-card-media { height: 260px; }
```

- [ ] **Step 3: Fix grid minmax**

Find:
```css
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
```
Replace with:
```css
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
```

- [ ] **Step 4: Verify CSS is valid — check server responds**

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/register/
```
Expected: `200`

---

## Task 2: Bundle modal HTML element

**Files:**
- Modify: `public/index.html` (around line 1013, between guidelines modal end and booking modal)

- [ ] **Step 1: Add bundle details modal HTML**

Find this exact comment line (around line 1014):
```html
<!-- ── BOOKING MODAL ──────────────────────────────────────── -->
```
Insert before it:
```html
<!-- ── BUNDLE DETAILS MODAL ────────────────────────────────── -->
<div class="bundle-modal-backdrop" id="bundle-modal-backdrop" hidden>
  <div class="bundle-modal" role="dialog" aria-modal="true" aria-labelledby="bundle-modal-title">
    <button class="bundle-modal-close" id="bundle-modal-close" aria-label="Close details">&times;</button>
    <div id="bundle-modal-body"></div>
  </div>
</div>

```

- [ ] **Step 2: Verify HTML structure — no JS errors on page load**

```bash
curl -s http://localhost:3001/register/ | grep -c "bundle-modal-backdrop"
```
Expected: `2` (once in CSS, once in HTML)

---

## Task 3: `buildCardHTML` — split image + remove inline inclusions + add details button

**Files:**
- Modify: `public/index.html` (lines 1251–1352, the `buildCardHTML` function)

- [ ] **Step 1: Replace the card media section for bundle events**

Inside `buildCardHTML`, find the media block (lines 1301–1315):
```javascript
  <article class="event-card${soldOut ? ' sold-out' : ''}">
    <div class="event-card-media">
      <img class="event-card-image" src="${visual.src}" alt="${esc(ev.name)}" loading="lazy" style="object-position:${visual.position}" />
      <div class="card-overlay overlay-${accentClass}"></div>
      <div class="card-image-content">
```
Replace with:
```javascript
  <article class="event-card${soldOut ? ' sold-out' : ''}">
    <div class="event-card-media">
      ${isBundle && ev.bundle_components?.length >= 2
        ? (() => {
            const v0 = resolveEventVisual(ev.bundle_components[0]);
            const v1 = resolveEventVisual(ev.bundle_components[1]);
            return `<div class="bundle-split-media">
              <img class="bundle-half-img" src="${v0.src}" alt="" loading="lazy" style="object-position:${v0.position}" />
              <div class="bundle-split-divider"></div>
              <img class="bundle-half-img" src="${v1.src}" alt="" loading="lazy" style="object-position:${v1.position}" />
            </div>`;
          })()
        : `<img class="event-card-image" src="${visual.src}" alt="${esc(ev.name)}" loading="lazy" style="object-position:${visual.position}" />`
      }
      <div class="card-overlay overlay-${accentClass}"></div>
      <div class="card-image-content">
```

- [ ] **Step 2: Remove inline "Included Events" list from card body**

Find this entire block in `buildCardHTML` (lines 1324–1334):
```javascript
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
```
Delete it entirely (leave nothing in its place — the next line `${inclusionsHTML}` is also removed in step 3).

- [ ] **Step 3: Remove inline `${inclusionsHTML}` from bundle card body and add details button**

Find (line 1335):
```javascript
      ${inclusionsHTML}
```
Replace with:
```javascript
      ${isBundle
        ? `<button type="button" class="bundle-details-btn" data-bundle-details-id="${ev.id}">What&rsquo;s included? &rarr;</button>`
        : inclusionsHTML
      }
```

- [ ] **Step 4: Verify card renders — check events API returns bundles**

```bash
curl -s http://localhost:3001/api/events | node -e "
const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));
console.log('bundles:', d.events.filter(e=>e.category==='Bundle').map(e=>e.name));
"
```
Expected: 3 bundle names printed.

---

## Task 4: `openBundleDetailsModal` + close logic

**Files:**
- Modify: `public/index.html` (JS section, after the `openGuidelines` function, around line 1494)

- [ ] **Step 1: Add `openBundleDetailsModal` function**

Find the line (around line 1495):
```javascript
// ─────────────────────────────────────────────────────────
//  Modal logic
```
Insert before it:

```javascript
// ─────────────────────────────────────────────────────────
//  Bundle details modal
// ─────────────────────────────────────────────────────────
const bundleModalBackdrop = document.getElementById('bundle-modal-backdrop');
const bundleModalClose    = document.getElementById('bundle-modal-close');

function openBundleDetailsModal(eventId) {
  const ev = eventsData.find(e => e.id === eventId);
  if (!ev) return;

  const compInclusions = [
    { img: '/register/assets/img/icon-MEAL.svg',  text: '1 Meal' },
    { img: '/register/assets/img/icon-SNACK.svg', text: '1 Snack' },
    { img: '/register/assets/img/icon-KIT.svg',   text: 'Participants Kit (Bag, Cupping Spoon, T-shirt, Small Bukidnon Coffee Festival Token)' },
    { img: '/register/assets/img/icon-CERT.svg',  text: 'Certificate' },
  ];
  const workshopInclusions = [
    { img: '/register/assets/img/icon-KIT.svg',  text: 'Workshop Materials' },
    { img: '/register/assets/img/icon-CERT.svg', text: 'Certificate of Completion' },
  ];

  const components = ev.bundle_components || [];

  const includedEventsHTML = components.map(comp => `
    <li class="inclusion-item">
      <span class="inclusion-icon inclusion-icon-bundle">
        <img src="/register/assets/img/${comp.category === 'Competition' ? 'icon-CERT' : 'icon-KIT'}.svg" alt="" aria-hidden="true" class="inclusion-svg" />
      </span>
      <span class="inclusion-text">${esc(comp.name)}</span>
    </li>`).join('');

  const allInclusions = [];
  components.forEach(comp => {
    const base = comp.category === 'Competition' ? compInclusions : workshopInclusions;
    base.forEach(inc => {
      allInclusions.push({ img: inc.img, text: `${inc.text} (${esc(comp.name.split(':')[0].trim())})` });
    });
  });
  const whatYouGetHTML = allInclusions.map(inc => `
    <li class="inclusion-item">
      <span class="inclusion-icon inclusion-icon-bundle">
        <img src="${inc.img}" alt="" aria-hidden="true" class="inclusion-svg" />
      </span>
      <span class="inclusion-text">${inc.text}</span>
    </li>`).join('');

  document.getElementById('bundle-modal-body').innerHTML = `
    <div class="bundle-modal-header">
      <span class="badge badge-bundle">Bundle</span>
      <h3 id="bundle-modal-title">${esc(ev.name)}</h3>
      <p class="bundle-modal-price">₱${ev.price.toLocaleString()} / bundle</p>
    </div>
    ${components.length ? `
    <div class="bundle-modal-section">
      <div class="bundle-modal-section-label">Included Events</div>
      <ul class="inclusions-list">${includedEventsHTML}</ul>
    </div>` : ''}
    ${allInclusions.length ? `
    <div class="bundle-modal-section">
      <div class="bundle-modal-section-label">What You Get</div>
      <ul class="inclusions-list">${whatYouGetHTML}</ul>
    </div>` : ''}
  `;

  bundleModalBackdrop.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
}

function closeBundleDetailsModal() {
  bundleModalBackdrop.setAttribute('hidden', '');
  document.body.style.overflow = '';
}

bundleModalClose.addEventListener('click', closeBundleDetailsModal);
bundleModalBackdrop.addEventListener('click', (e) => {
  if (e.target === bundleModalBackdrop) closeBundleDetailsModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !bundleModalBackdrop.hasAttribute('hidden')) closeBundleDetailsModal();
});

```

- [ ] **Step 2: Verify no JS errors — check page loads**

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/register/
```
Expected: `200`

---

## Task 5: Wire `[data-bundle-details-id]` in `renderEventCards`

**Files:**
- Modify: `public/index.html` (lines 1411–1421, inside `renderEventCards`)

- [ ] **Step 1: Add bundle details button wire-up**

Find the existing `[data-guidelines-id]` wire-up block (lines 1411–1415):
```javascript
  document.querySelectorAll('[data-guidelines-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      openGuidelines(parseInt(btn.dataset.guidelinesId, 10));
    });
  });
```
After it, add:
```javascript
  document.querySelectorAll('[data-bundle-details-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      openBundleDetailsModal(parseInt(btn.dataset.bundleDetailsId, 10));
    });
  });
```

- [ ] **Step 2: End-to-end verify — register page loads + events load**

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/register/
```
Expected: `200`

```bash
curl -s http://localhost:3001/api/events | node -e "
const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));
const b=d.events.filter(e=>e.category==='Bundle');
console.log('bundles:', b.length, '| each has components:', b.map(e=>e.bundle_components?.length));
"
```
Expected: `bundles: 3 | each has components: [ 2, 2, 2 ]`

---

## Self-Review

**Spec coverage:**
- ✅ Inclusions moved to modal (Tasks 3, 4)
- ✅ "What's included?" button in card body (Task 3, Step 3)
- ✅ Modal: component events section + what you get section (Task 4)
- ✅ Modal close: ✕ button, backdrop click, Escape key (Task 4)
- ✅ Mobile bottom-sheet modal (Task 1, Step 2)
- ✅ Composite split-image for bundles with ≥2 components (Task 3, Step 1)
- ✅ Fallback single image for bundles with <2 components (Task 3, Step 1)
- ✅ Grid minmax 290px (Task 1, Step 3)
- ✅ Mobile card media height 260px (Task 1, Step 2)

**No placeholders found.**

**Type consistency:**
- `data-bundle-details-id` on button → `btn.dataset.bundleDetailsId` in wire-up ✅
- `openBundleDetailsModal` defined in Task 4 → called in Task 5 ✅
- `closeBundleDetailsModal` defined and called consistently ✅
- `bundleModalBackdrop.setAttribute('hidden','')` / `removeAttribute('hidden')` consistent with `hidden` attribute on the HTML element ✅
