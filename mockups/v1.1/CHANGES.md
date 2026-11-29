# Samran One mockups: v1.1 "Signal green"

v1.1 refines v1.0 ("Carbon Copy") without changing its typography, layout, components or copy. It makes two things the product's signatures:

- **Signal green (`#AADE4A`)**, sampled from the reference tick: the main action and every selected state.
- **Halftone dots**, whose size changes across a field: behind pages, around empty states, on the landing page, and as an interactive field on sign-in and sign-up.

v1.0 is untouched in `design/mockups/`. Open `index.html` in this folder for every screen. `states.html#signatures` shows the new pieces side by side.

## 1. Colour

**Roles**
- **Signal green:** actions and selection.
- **Carbon blue:** stays the ink, for links, focus rings, info banners and chart series.
- **Night carbon** (`#0A0F24`): the stage for the interactive field.

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--signal` | `#AADE4A` | `#AADE4A` | Main button, active nav marker, switch on, segmented selection, meters, today's bar, the tick |
| `--signal-hover` / `--signal-press` | `#95C83A` / `#85AC3E` | `#BDE572` / `#95C83A` | Button states |
| `--signal-ink` | `#14171A` | `#0A0F24` | Text and marks on green |
| `--signal-edge` | `#607B32` | `#AADE4A` | Outline on a green state fill, so the state passes WCAG 1.4.11 on white |
| `--signal-soft` | `#E6F5CA` | `#233036` | Active nav, selected suggestion, avatar |
| `--signal-softer` | `#F5FBE9` | `#1A2433` | Selected choice and payment method, new bill line |
| `--signal-text` | `#3F5A14` | `#BDE572` | Green words and icons on light surfaces |
| `--grad-signal` | `#BDE572 → #AADE4A → #95C83A` | same | The green feature figure, the landing close band |

**Measured contrast** (WCAG 2.2, the same script as v1.0)

| Pair | Ratio |
|---|---|
| Ink on green | 11.4:1 |
| Ink on hover green | 9.1:1 |
| Ink on pressed green | 6.8:1 |
| Navy on green (dark mode) | 12.0:1 |
| Green on dark background | 12.0:1 |
| Edge `#607B32` on white | 4.8:1 |
| Green text `#3F5A14` on white | 7.8:1 |
| Green text on `--signal-soft` | 6.8:1 |
| Ink on `--signal-soft` | 15.7:1 |
| Carbon-blue focus ring next to green | 5.4:1 |

**Never use green as text, icon or a lone state marker on a light surface** (1.6:1 on white). Put dark text or a dark mark on it, or outline it with `--signal-edge`.

**Rules for use**
1. One green main action per view. Secondary actions stay outlined.
2. Selected states are green: nav, tabs, segmented controls, switches, radios, checkboxes, choice cards and payment methods.
3. **One green feature figure per screen at most.** It's `.stat-signal`, e.g. Net sales on Home and Reports.
4. The tick (`.tick`, a green disc with an ink check, from the reference image) means *done* or *included*. It's never decoration.
5. Status colours don't change. Success stays `#0E7A4D`, so "paid" and "selected" never look the same.
6. On a green surface (`.on-signal`), the main button inverts to ink with green text.
7. `.btn-ink` is the carbon-blue button for a rare second emphasis.

The v1.0 names `--lime-300/500/800` still work: they now point to the green scale.

## 2. Halftone (`assets/halftone.js`)

**What it draws:** true halftone into any element with `data-ht`. The dot radius follows a field, so dots are large where something matters and shrink as the field fades. Dot colour moves from carbon blue (small dots) to signal green (large dots), which gives depth without gradients. The screen angle is 45°, as in print.

| Field | Where it's used | Key attributes |
|---|---|---|
| `corner` | Behind every workspace page (top inline-end, quiet); a second, fainter blue field at the page foot. Pages without the shell opt in with `<body data-page-ht>` (onboarding, invite, privacy, the gallery) | `data-ht-origin`, `data-ht-reach`, `data-ht-gamma` |
| `radial` | Around every empty-state and notice pictogram (added automatically by `shell.js`); the "Bill completed" tick on the counter | `data-ht-at`, `data-ht-inner` |
| `wave` | The landing close band (ink dots on green) | `data-ht-wavelength` |
| `band` | Dividers and strips | `data-ht-origin="start|end"` |
| `stage` | The interactive field (below) | `data-ht-motion="interactive"` |

**Shared attributes**
- `data-ht-gap`: dot pitch.
- `data-ht-max`: largest radius as a share of the pitch.
- `data-ht-alpha`
- `data-ht-color`: `mix`, `signal`, `primary`, `ink` or `stage`.
- `data-ht-angle`

Colours come from CSS variables (`--ht-signal`, `--ht-primary`, `--ht-ink`, `--ht-stage*`) and are read again when the theme changes.

**Where it's kept off:** the counter (`pos.html`) has no page field, because cashiers need a calm screen. Halftone never sits behind table text or form fields.

**Pictograms:** they now sit on a green disc with ink dots, the same construction as the reference tick.

## 3. The interactive sign-in field

**Where:** `sign-in.html`, `sign-up.html`, and a demo in `states.html#signatures`.

**What it does**
- **Cursor:** dots within about 150px swell, turn green and part slightly around the pointer, like a lens. The pointer position is smoothed, so the movement is fluid rather than jittery.
- **Click or tap** in the panel: a green ring ripples outward through the dots (about 520px/s, fading over 1.6s; at most 6 ripples at once).
- **Typing:** focusing an input sends a small ripple in from the edge next to the form, and each burst of typing sends another (throttled to 140ms). **Continue** sends a full ripple. On phones the panel is a slim header, so ripples rise from its bottom edge.
- **Rest:** a slow swell travels through the field. The densest dots sit at the inline-end bottom, away from the left-aligned copy. A faint text shadow keeps the copy readable over moving dots.
- **Landing hero:** uses the same engine in `soft` mode. The cursor swells the dots, but there is no ambient motion and it sleeps when the cursor leaves.

**Accessibility and performance**
- **Reduced motion:** with `prefers-reduced-motion: reduce`, the field renders once as a still image. There are no ripples or swell, and the pause control is hidden.
- **Pause control:** a visible **Pause animation** button (WCAG 2.2.2) is remembered per device (`localStorage: so-ht-paused`). On phones it's icon-only and keeps its accessible name.
- **Screen readers:** canvases are `aria-hidden` and take no pointer events. The page's text and form are unchanged.
- **Stopping:** animation stops when the field is off screen (IntersectionObserver), when the tab is hidden, and under `?accents=0`.
- **Rendering cost:** device pixel ratio is capped at 2. Dots are batched into 8 colour buckets, so each frame is 8 fills, not one per dot (about 3,000 dots on a 1440 × 900 panel).
- **Testing:** checked in headless Chrome with scripted cursor moves and clicks. The cursor lens and the ripple render, the reduced-motion run stays still, and no page logs a script error.

## 4. Files

| File | Change |
|---|---|
| `assets/design-vars.css` | Green scale, signal roles, gradients, tick graphic, halftone variables |
| `assets/base.css` | Green text selection and `mark`; font paths one level deeper |
| `assets/components.css` | Green actions and selection; `.tick`, `.stat-signal`, `.card-signal`, `.on-signal`, `.btn-ink`, `.chip-signal`; halftone hosts, `.picto-burst`, `.ht-pause`; pictogram on a green disc |
| `assets/halftone.js` | New: the renderer and the interactive field |
| `assets/shell.js` | Page fields, pictogram bursts, play and pause icons; asset paths one level deeper |
| `assets/landing.css` | Hero field layer, close band |
| `sign-in.html`, `sign-up.html` | Night-carbon stage, interactive field, ticks, typing ripples |
| `home.html`, `reports.html`, `landing.html` | Green Net sales figure; today's bar in green |
| `pos.html` | Tick and halftone burst on "Bill completed" |
| `settings.html` | Current plan marked in green |
| `states.html` | New "v1.1 signatures" section |
| `index.html` | v1.1 notes and a link back to v1.0 |
| `shots/` | Reference screenshots of v1.1 (light, dark, 390, interaction frames) |

All other pages pick up the changes through the shared files.

## 5. Not changed, and next steps

**Not changed**
- Typography (IBM Plex Sans and Mono, Samran Sans wordmark), layout, spacing, radius, copy and sample data.
- Production code under `src/` and `convex/`.
- The v1.0 handoff documents.

**Next steps, if v1.1 is approved**
1. Fold the green roles into `design/DESIGN_SYSTEM.md` and `design/vars/tailwind-theme.css`. Shadcn's `--primary` would map to green, and carbon blue would move to `--ring`, links and `--chart-1`.
2. Add a roadmap step for a small `<Halftone>` React component (a client component wrapping `halftone.js`), used on the auth screens through Clerk's layout. For review by the PM / Delivery Head: about 2 to 4 extra person-days.
3. Check the green against printed bills. Printed output stays black and white, so green never carries meaning on paper.
