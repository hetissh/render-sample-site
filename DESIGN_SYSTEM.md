# Samran One design system: "Carbon Copy"

**Summary.** White paper surfaces and carbon-blue ink, the colours of an Indian shop's GST bill book. One brand colour does all the work for actions and selection. Everything else is greyscale plus four status colours. Four tiny details give the modern, neo-tech, cyberpunk and Y2K flavour. Each is a single class that can be turned off, and they cover about 2 to 4% of any screen. Every text and control colour pair below passes WCAG 2.2 AA in light and dark. All fonts are SIL OFL and the icons are ISC, so everything is free to ship.

- **Concept and reasoning:** [DISCOVERY.md](DISCOVERY.md).
- **Screens:** [mockups/index.html](mockups/index.html).
- **Build order:** [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md).

> **The variables file** is `mockups/assets/design-vars.css`, which every mockup links. It is named `design-vars.css` (not `tokens.css`) because a permission rule on the machine used for design blocks file names containing "token". Use whatever name suits the app; the app itself takes the values through `src/app/shadcn.css` (section 11). The Tailwind mapping is in `vars/tailwind-theme.css`.

---

## 1. Principles

1. **The bill is the hero.** Amounts, bill numbers and GST lines get the clearest type on every screen. Chrome stays quiet.
2. **One ink.** Carbon blue is the only brand colour for actions, links and selection. Nothing else is blue.
3. **Printed precision.** Hairline rules, a 4px grid, tabular figures, aligned decimals. Nothing floats.
4. **Signal, not noise.** Lime appears only when something is live or done.
5. **Counter-first.** Every primary action can be reached with a thumb (44px targets on phones) and with a keyboard (F2, F4, F9 on the counter).

---

## 2. Colour

### 2.1 Primitives (from the Canva mood board, tuned for contrast)

| Scale | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|---|
| Carbon (blue) | #EEF1FF | #DCE2FF | #B5BFEE ⁱ | #8FA1F7 | #5F79F6 | #3960F5 ⁱ | **#0119F4** ⁱ | #0114C2 | #0A1A8F | #000D30 ⁱ |

| Grey | 0 | 25 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Value | #FFFFFF | #F6F7F8 | #EEF0F2 | #E9ECED ⁱ | #D7DADC | #BCBCBD ⁱ | #868C90 | #6B7175 | #61676B | #3F4447 | #252829 ⁱ | #14171A |

The accent and the steel are lime 300 **#B4F03C**, lime 500 **#9BE01A** ⁱ, lime 800 #3F6200 and steel 500 #6E92A6 ⁱ.

ⁱ marks a value sampled directly from the mood board.

### 2.2 Semantic variables

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--bg` | #F6F7F8 | #0A0F24 | Page |
| `--surface` | #FFFFFF | #111833 | Cards, tables, dialogs |
| `--surface-2` | #EEF0F2 | #172042 | Hover, inset, read-only inputs |
| `--text` | #14171A | #E8EBF4 | Body and headings |
| `--text-2` | #3F4447 | #B4BACB | Secondary text |
| `--text-muted` | #61676B | #8B92A8 | Labels, meta |
| `--text-placeholder` | #6B7175 | #8B92A8 | Placeholders |
| `--border` | #D7DADC | #27304F | Hairlines (decorative) |
| `--border-control` | #868C90 | #6672A0 | Input, select and checkbox edges (≥3:1) |
| `--primary` | #0119F4 | #7D93FF | Buttons, links, selection, focus |
| `--primary-hover` / `--primary-press` | #0114C2 / #0A1A8F | #97A8FF / #B5BFEE | |
| `--on-primary` | #FFFFFF | #0A0F24 | Text on primary |
| `--primary-soft` / `--primary-soft-text` | #EEF1FF / #0119F4 | #1A2456 / #A9B7FF | Selected rows, active nav, info chips |
| `--success` / `--success-soft` | #0E7A4D / #E6F4EC | #3FD99A / #0F2E2A | Paid, in stock, done |
| `--warning` / `--warning-soft` | #9A5B00 / #FDF1DC | #F2B544 / #2E2614 | Low stock, part paid, trial ending |
| `--danger` / `--danger-soft` | #C2262E / #FCE8E9 | #FF6B6B / #33171F | Void, discard, out of stock, errors |
| `--danger-hover` | #A51F26 | #FF8A8A | |
| `--on-danger` | #FFFFFF | #0A0F24 | Text on danger buttons |
| `--signal` | #9BE01A | #B4F03C | The lime accent (see 2.4) |
| `--signal-ink` / `--signal-edge` | #14171A / #3F6200 | #0A0F24 / #B4F03C | Ink on lime; the live dot's edge |
| `--focus-ring` | = primary | #7D93FF | |
| `--focus-halo` | none | `0 0 0 6px rgb(180 240 60 / .35)` | The thin lime glow, dark only |
| `--scrim` | rgb(20 23 26 / .48) | rgb(3 6 18 / .64) | Behind dialogs and drawers |
| `--chart-1…5` | #0119F4, #6E92A6, #0E7A4D, #9A5B00, #5F79F6 | #7D93FF, #8FB0C2, #3FD99A, #F2B544, #B5BFEE | Series order |
| `--pay-upi/-cash/-card/-other` | primary, success, steel, grey 500 | matching dark values | Fixed per payment method in every report |

### 2.3 Measured contrast (WCAG 2.2 AA)

Text needs 4.5:1. Controls, focus indicators and chart marks need 3:1 (1.4.11). Every pair passes.

| Theme | Pair | Foreground | Background | Ratio | Needs |
|---|---|---|---|---|---|
| Light | Text on page | #14171A | #F6F7F8 | 16.77:1 | 4.5 |
| Light | Secondary text on page | #3F4447 | #F6F7F8 | 9.20:1 | 4.5 |
| Light | Muted text on page | #61676B | #F6F7F8 | 5.35:1 | 4.5 |
| Light | Muted text on inset | #61676B | #EEF0F2 | 5.02:1 | 4.5 |
| Light | Placeholder on input | #6B7175 | #FFFFFF | 4.95:1 | 4.5 |
| Light | Control edge on page | #868C90 | #F6F7F8 | 3.17:1 | 3.0 |
| Light | Primary link on card | #0119F4 | #FFFFFF | 8.58:1 | 4.5 |
| Light | White on primary button | #FFFFFF | #0119F4 | 8.58:1 | 4.5 |
| Light | Primary on selected tint | #0119F4 | #EEF1FF | 7.63:1 | 4.5 |
| Light | Focus ring on page | #0119F4 | #F6F7F8 | 8.00:1 | 3.0 |
| Light | Success / warning / danger text on card | #0E7A4D / #9A5B00 / #C2262E | #FFFFFF | 5.37 / 5.43 / 5.82:1 | 4.5 |
| Light | Success / warning / danger chips | on their soft fills | | 4.74 / 4.86 / 4.95:1 | 4.5 |
| Light | White on danger button | #FFFFFF | #C2262E | 5.82:1 | 4.5 |
| Light | Ink on lime fill | #14171A | #9BE01A | 11.20:1 | 4.5 |
| Light | Chart steel / blue-400 on card | #6E92A6 / #5F79F6 | #FFFFFF | 3.32 / 3.78:1 | 3.0 |
| Dark | Text on page | #E8EBF4 | #0A0F24 | 15.92:1 | 4.5 |
| Dark | Secondary text on card | #B4BACB | #111833 | 9.00:1 | 4.5 |
| Dark | Muted text on inset | #8B92A8 | #172042 | 5.13:1 | 4.5 |
| Dark | Control edge on card | #6672A0 | #111833 | 3.73:1 | 3.0 |
| Dark | Primary on page | #7D93FF | #0A0F24 | 6.77:1 | 4.5 |
| Dark | Page colour on primary button | #0A0F24 | #7D93FF | 6.77:1 | 4.5 |
| Dark | Primary on selected tint | #A9B7FF | #1A2456 | 7.62:1 | 4.5 |
| Dark | Success / warning / danger chips | on their soft fills | | 8.03 / 8.17 / 5.90:1 | 4.5 |
| Dark | Page colour on danger button | #0A0F24 | #FF6B6B | 6.84:1 | 4.5 |
| Dark | Lime signal on page | #B4F03C | #0A0F24 | 13.98:1 | 3.0 |
| Dark | Chart steel on card | #8FB0C2 | #111833 | 7.62:1 | 3.0 |

**How these were measured:** the WCAG 2.x relative-luminance formula, run in a short Python script during design. Re-run it whenever a value changes. The roadmap suggests adding the same check to CI.

### 2.4 Colour rules
- **Do:**
  - Use `--primary` for the one main action per region, links, the active nav item and selected rows.
  - Use `--danger` for anything that voids, discards, archives, removes or closes.
  - Give every status chip text as well as colour.
- **Don't:**
  - Use blue for decoration.
  - Put lime text on a light surface (1.6:1).
  - Use status colours for emphasis.
  - Add violet or a second brand colour.
  - Use the grey `#4d4d4d` "destructive" the app has today.
- **Lime has exactly three jobs:**
  - the live dot;
  - the done tick in toasts and completed states;
  - the focus halo in dark mode.

---

## 3. Typography

| Role | Family | Licence | Notes |
|---|---|---|---|
| Interface and display | **IBM Plex Sans**, variable 400 to 700 | SIL OFL 1.1 | Tabular figures for money. `next/font/google` name: `IBM_Plex_Sans` |
| Codes and numbers | **IBM Plex Mono** 400 and 500 | SIL OFL 1.1 | Only for bill numbers, GSTIN, HSN/SAC, barcodes, `kbd`, the env tag |
| Wordmark | **Samran Sans** (existing, from Outfit) | SIL OFL 1.1 | "samran one" lockup only |
| Tamil and other Indic scripts, Urdu | **Samran Indic** (existing self-hosted Noto) | SIL OFL 1.1 | Picked automatically by unicode range |

The font stack is `"IBM Plex Sans", "Samran Indic", system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif`.

**Why Plex:**
- It comes from a modernist corporate identity tradition: engineered, credible, not a default.
- It has true tabular figures and a matching mono.
- The existing Samran Sans is geometric and charming, but less legible at 14px in dense tables, so it stays as the wordmark.

**₹ glyph:** check that Plex Sans includes U+20B9. If it doesn't, keep the app's current Inter ₹ fallback in the stack.

**Optional upgrade:** self-host IBM Plex Sans Tamil (SIL OFL, from the IBM Plex repository; not in `next/font`) for a closer Latin–Tamil match.

| Step | Size / line height | Weight | Use |
|---|---|---|---|
| display | 48 / 52 | 600, −1.5% tracking | Landing h1 only |
| h1 | 32 / 40 | 600 | Page title (24/32 on phones) |
| h2 | 24 / 32 | 600 | Section title |
| h3 | 20 / 28 | 600 | Card or dialog title |
| body-lg | 18 / 28 | 400 | Landing lead text |
| body | 16 / 24 | 400 | Default text, inputs on phones |
| body-sm | 14 / 20 | 400 / 500 | Tables, inputs on desktop, buttons |
| caption | 12 / 16 | 400 / 500 | Meta, chips, hints |
| mono-sm | 12 / 16 | 400 / 500 | Codes |
| amount-xl | 40 / 44 | 600, tabular | POS total |

**Rules:**
- **Case:** sentence case everywhere. No all-caps labels and no eyebrow text above headings.
- **Numbers:** money and quantities use `.num` (tabular) and align to the end of the column.
- **Indian languages:** Tamil, Hindi, Malayalam, Telugu and Kannada text gets line height 1.65 and `font-synthesis: none` (no fake bold).
- **Text sizes:** body text never drops below 14px. 12px is for meta only. The app today is mostly 12px.

---

## 4. Space, shape, depth, layout

- **Spacing** (4px grid): 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 (`--s-1` … `--s-20`).
- **Radius**, as a hierarchy:
  - 4px: chips, inputs, buttons;
  - 8px: cards, dialogs, POS panels;
  - 12px: sheets and drawers;
  - full: avatars and the live dot only.
- **Elevation:**
  - Flat with a hairline is the default.
  - `--e-1` for popovers and menus.
  - `--e-2` for dialogs, sheets and toasts.
  - In dark mode, elevation is a border plus a deeper shadow.
- **Borders:** a 1px hairline (`--border`) for structure; `--border-control` for anything you can type into or tick.
- **Grid:** 12 columns, 24px gutter (16px on phones), content max 1280px.
- **Shell:**
  - sidebar 248px;
  - rail 72px (768 to 1023);
  - top bar 56px;
  - phone bottom bar 64px plus the safe area.
- **Breakpoints:**
  - 390 (phone);
  - 768 (tablet, icon rail);
  - 1024 (expanded sidebar; POS bill panel 360px);
  - 1280 and up.
- **Tap targets:** 44px minimum on phones. Buttons, inputs and nav items grow automatically under 768px.
- **Logical properties only** (`margin-inline-start`, `inset-inline-end`, `border-block-end`), so Urdu, Sindhi and Kashmiri mirror without extra rules. Icons that point (chevrons in crumbs) flip under `[dir="rtl"]`.

---

## 5. Icons and imagery
- **Icons:**
  - lucide only (ISC licence, already in the app);
  - 1.5px stroke;
  - 16px in tables and chips, 18px in buttons, 20px in nav;
  - always paired with text, or given an `aria-label` when icon-only;
  - no filled icons, emoji or illustration sets.
- **Imagery:** the product's own UI is the picture.
  - The landing page uses live HTML of the counter, a bill, stock and reports.
  - Real shop photographs and customer quotes are client-supplied slots. They go in only when they exist, in a duotone carbon-blue treatment, credited in the footer.
- **Empty-state pictograms** are 8×8 dot-matrix icons (`data-pictogram="receipt|box|users|chart|search|lock|setup|warning|check|unknown|arrows"`). This is the Y2K trace, kept small.

---

## 6. Motion
- **Durations:**
  - 120ms for hover and press;
  - 180ms for menus and toasts;
  - 240ms for dialogs and sheets;
  - 320ms per step for the single landing entrance.
- **Easing:** `cubic-bezier(.2,.8,.2,1)` to enter and `cubic-bezier(.4,0,1,1)` to leave.
- **Motion answers actions only:**
  - a bill line slides in;
  - a sheet opens;
  - a toast rises;
  - a linked card lifts 2px.
- **No:** scroll reveals, parallax, carousels or looping decoration. The live dot pulses three times, then rests.
- **Reduced motion:**
  - every animation ends at once and transitions become an opacity fade of 80ms or less;
  - nothing stays hidden.
- **The landing hero's one moment:** the bill "prints" line by line and the total settles last.

---

## 7. The four accents (the "extreme minimal touch")

| # | Flavour | Class | Looks like | Allowed only on | Never on |
|---|---|---|---|---|---|
| 1 | Modernism | `.reg-marks` | 8px crop marks just outside the four corners of a frame, in `--border-control` | Landing hero frame and bill visual, POS bill panel, printable bill (`/billing/[id]`), receipt preview, SaaS invoice preview | Cards, tables, dialogs |
| 2 | Neo-tech | `.mono`, `.mono-sm` | IBM Plex Mono, sentence case | Bill, return and SaaS invoice numbers; GSTIN, HSN/SAC, barcodes; `kbd`; Staging tag; referral code | Labels, headings, amounts |
| 3 | Cyberpunk trace | `.live` and the global `:focus-visible` | A lime "Live" dot beside real-time totals; a 2px blue focus ring with a thin lime glow in dark mode | Home Today card, Reports figures, POS header, landing frame (dot); every focusable control (ring) | Anything that isn't real-time |
| 4 | Y2K | `.halftone`, `data-pictogram` | A 1px dot grid every 8px, fading out from a focal point; 8×8 dot-matrix pictograms | Landing hero background, auth brand panel, empty states | App pages, cards, tables |

**Kill switch.** Add `class="no-accents"` to `<html>` (or `?accents=0` on any mockup) and all four turn off. The UI must still look finished. If it doesn't, an accent has started doing structural work and should be removed.

---

## 8. Components

Classes live in `mockups/assets/components.css`. The "App file" column is where each one lands in the codebase.

| Component | Mockup class | Variants and states | App file |
|---|---|---|---|
| Button | `.btn` + `.btn-primary`, `-secondary`, `-ghost`, `-danger`, `-danger-ghost`; sizes `-sm`, `-lg`, `-xl`, `-icon`, `-block` | hover, press (1px), focus ring, disabled (`aria-disabled`) | `src/components/ui/button.tsx` (add a red `destructive`) |
| Text field | `.field` > `.label` + `.input` + `.hint` / `.error-text` | invalid (`aria-invalid`), read-only, disabled; prefix or suffix via `.affix` | `input.tsx`, `field.tsx`, `form-controls.tsx` |
| Select | `.select-wrap` > `.select` (native) | lead icon | `dropdown.tsx` becomes the one select (retire `native-select` and raw `<select>`) |
| Switch, check, radio cards | `.switch[role=switch]`, `.check`, `.choice[role=radio]` | on and off; selected | `switch.tsx`, `checkbox.tsx`, onboarding |
| Chip | `.chip` + `-success`, `-warning`, `-danger`, `-info`, `-outline`, `-dot` | always has text | `status-chip.tsx` (re-point to variables) |
| Card | `.card`, `.card-header`, `.card-body`, `.card-footer`; `a.card` lifts 2px | | `card.tsx`, `surface.tsx` |
| Stat tile | `.stats` > `.stat` (`-label`, `-value`, `-meta`) | loading skeleton | New `StatTile`; replaces about 9 local copies and `register-statistics.tsx` |
| Table | `.table-wrap` > `.table`; `.num`; `.row-link`; `.table--stack` | phone stacked rows using `td[data-label]` and `.cell-primary` | `data-table.tsx` (add stacked mode); migrate raw `Table`, `AdminTable` and `TableFrame` |
| Toolbar | `.toolbar` with `.search`, filters, `.spacer` | | `expandable-search.tsx`, `filter-drawer.tsx` |
| Tabs and segmented | `.tabs`/`.tab[role=tab]`; `.segmented` | `aria-selected`, `aria-pressed` | `tabs.tsx`, `sliding-tabs.tsx` |
| Empty state | `.empty` + `data-pictogram` + one line + one action | | `empty.tsx`; consolidates 6 styles |
| Skeleton | `.skeleton` + `.sk-line`, `.sk-title`, `.sk-value`, `.sk-block` | shimmer stops under reduced motion | New `Skeleton`; replaces spinner-only loading |
| Banner | `.banner` + `-info`, `-warning`, `-danger`, `-success` | title, text, actions | `alert.tsx` |
| Access notice | `.notice` | lock icon, "Ask an owner or admin" | One `AccessNotice` everywhere |
| Dialog | `.overlay` > `.dialog` (`-wide`) | phones: bottom-anchored | `dialog.tsx` |
| Sheet / drawer | `.sheet` (inline-end) | phones: full width | `side-drawer.tsx` |
| Toast | `.toast-region` > `.toast` with a lime `.ok` tick | | `feedback-provider.tsx` |
| POS | `.pos`, `.pos-search`, `.lines`/`.line`, `.qty`, `.bill-panel`, `.totals`, `.amount-xl`, `.pos-dock`, `.pay-method`, `.change-due` | phone dock, payment, receipt | `src/modules/pos/components/*` |
| Bill document | `.doc`, `.doc-head`, `.doc-meta`, `.doc-totals`, `.doc-foot` | print | `src/core/billing/invoice-view.tsx`, invoice detail |
| Shell | `.app`, `.sidebar`, `.nav-item[aria-current]`, `.topbar`, `.bottom-bar`, `.scrim` | rail at tablet; drawer at phone | `src/core/shell/workspace-frame.tsx`, `workspace-shell.tsx` |
| Misc | `.dl`, `.meter`, `.bars`, `.colbars`, `.stepper`, `.avatar`, `.kbd`, `.env-tag` | | various |

### Patterns to add when building (found while making the mockups)

Several pages needed small page-level styles. They should become shared components in the app:
- **Label marker:** a `Required` marker for labels. Use the word, never only `*`.
- **Language switch:** for pages without the app shell (auth, onboarding, privacy).
- **File upload field:** for the logo.
- **Settings sub-nav:** beside the content, with a select on phones.
- **Danger-zone card:** for close workspace and leave workspace.
- **Selected plan card.**
- **Section header:** an h2 with a one-line description.
- **Mid-width table column hide:** like `.cell-hide-sm`, for widths 768 to 1023.
- **Negative and low quantity text:** danger and warning text on numbers.
- **Stepper "done" state:** for onboarding.
- **Disabled radio card:** for a product that isn't ready.

### Do and don't
- **Do:**
  - Put the page's primary action in the page header, always on the inline-end side.
  - Show one primary button per region.
  - Put a confirm dialog on every destructive action. It names the record ("Void INV/26-27/0042?"), says what can't be undone, and its button repeats the verb.
  - Keep loading layouts the same shape as loaded ones.
- **Don't:**
  - Nest cards more than two deep.
  - Mix select styles.
  - Use colour as the only status signal.
  - Put shortcut hints on phones.
  - Autofocus inputs that open the phone keyboard on load.

---

## 9. Writing in the interface
- **Plain verbs, sentence case.** Name things the way a shopkeeper would: Bills, Stock, Counter. Avoid internal names such as "Invoicing module".
- **Buttons are a verb and an object:** "Save customer", "Complete bill", "Void bill".
  - The same action keeps its name through the flow: "Complete bill" leads to the toast "Bill INV/26-27/0042 completed".
- **Errors** say what happened and how to fix it, with no apology. For example: "Enter a 15-character GSTIN, like 33AAAAA0000A1Z5."
- **Empty screens invite one action:** "Bills completed at the counter appear here." plus **Open the counter**.
- **Avoid these patterns:**
  - "A · B · C" meta strings;
  - "→" after link text;
  - exclamation marks.

---

## 10. Accessibility checklist (WCAG 2.2 AA)
- **Contrast:** section 2.3. Every text pair ≥4.5:1; controls, focus and chart marks ≥3:1.
- **Focus:** one global `:focus-visible` rule (2px ring, 2px offset). Remove the three competing focus systems in `globals.css:43`, `design-system.css:401` and the shadcn rings.
- **Keyboard:**
  - the skip link comes first;
  - the drawer traps focus and closes on Escape and on a tap on the scrim;
  - dialogs focus their first control and close on Escape;
  - the counter keeps F2, F4 and F9 (Ctrl+Enter).
- **Names:**
  - every input has a visible `<label>`;
  - icon-only buttons have `aria-label`;
  - nav uses `aria-current="page"`;
  - charts have a text alternative (`role="img"` plus a label, or a table).
- **Targets:** 44px on phones.
- **Motion:** `prefers-reduced-motion` is honoured (section 6).
- **Language and direction:** `lang` on the page and on mixed-language fragments (`<span lang="ta">`); logical CSS properties for RTL.

---

## 11. Tailwind v4 wiring (`src/app/shadcn.css`)

The app uses Tailwind v4 with the `tw` prefix and shadcn variable names. Keep those names and point them at the new variables. The first roadmap step only has to change values.

| shadcn / Tailwind name | Points to |
|---|---|
| `--background`, `--foreground` | `--bg`, `--text` |
| `--card`, `--card-foreground`, `--popover`, `--popover-foreground` | `--surface`, `--text` |
| `--primary`, `--primary-foreground` | `--primary`, `--on-primary` |
| `--secondary`, `--secondary-foreground`, `--muted` | `--surface-2`, `--text`, `--surface-2` |
| `--muted-foreground` | `--text-muted` |
| `--accent`, `--accent-foreground` | `--primary-soft`, `--primary-soft-text` |
| `--destructive` (add `--destructive-foreground`) | `--danger` (`--on-danger`) |
| `--border`, `--input`, `--ring` | `--border`, `--border-control`, `--focus-ring` |
| `--radius` | 8px (`--r-md`); derive sm 4px and lg 12px |
| `--chart-1` … `--chart-5` | `--chart-1` … `--chart-5` |
| `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-accent`, `--sidebar-border`, `--sidebar-ring` | `--surface`, `--text-2`, `--primary`, `--primary-soft`, `--border`, `--focus-ring` |
| `@theme inline` `--font-sans`, `--font-mono` | the Plex stacks in section 3 |

Theme switching:
- Today the dark variant is `@custom-variant dark` and nothing sets `.dark`. Change the variant to `[data-theme="dark"]`, or have the theme provider set both the class and the attribute.
- Replace the per-device accent picker (`src/components/ui/appearance.tsx`) with a Light / Dark / System setting. This is a proposal awaiting a decision; see UI_PLAN backlog #19.

---

## 12. Licences

| Asset | Licence | Can ship to clients |
|---|---|---|
| IBM Plex Sans and Mono | SIL OFL 1.1 | Yes. Keep the licence text with self-hosted copies |
| Samran Sans (Outfit derivative), Noto Indic and Arabic | SIL OFL 1.1 (in `public/`) | Yes (already shipped) |
| lucide icons | ISC | Yes |
| Landing photographs | None used. Future stand-ins: CC0 or CC BY only (no CC BY-SA share-alike), credited in one footer line | Check each |

---

## 13. Files

| File | What |
|---|---|
| `mockups/assets/design-vars.css` | The variables in section 2 plus type, space, radius, motion and layout values (light and `[data-theme="dark"]`) |
| `mockups/assets/base.css` | Fonts, reset, type, the global focus rule, reduced motion |
| `mockups/assets/components.css` | Every component in section 8 and the four accents |
| `mockups/assets/landing.css` | Landing layout only |
| `mockups/assets/shell.js` | Theme, icons, app shell, drawer, states, mockup controls |
| `vars/tailwind-theme.css` | The section 11 mapping as a drop-in Tailwind v4 file (light, dark, success, warning, chart and sidebar values) |
| `mockups/shots/` | Reference screenshots (headless Chrome, 1440 and 390 wide) of the landing page, home, counter, bill, reports, settings, sign-in, states and onboarding |
