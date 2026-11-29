# Samran One: implementation roadmap for "Carbon Copy"

> **For review by the PM / Delivery Head.** Effort figures are ranges for planning, not commitments. They assume one frontend developer who already knows this codebase. Two developers can run steps 4 to 7 in parallel after step 3.

**Summary:**
- **Estimate:** about 43 to 80 person-days in 14 steps. That is roughly 9 to 16 weeks for one developer, or 5 to 9 for two.
- **Approach:** the first three steps (about 5 to 11 days) reskin most of the app without touching components. They swap the variable values, alias the legacy variables to them and fix focus and type size. Later steps replace duplicated pieces with shared components, fix the shell and the critical backlog items, add dark mode and clean up the legacy CSS.
- **Biggest risk:** cascade regressions in about 8,400 lines of unlayered global CSS. Visual baselines (step 0) and small, reviewable PRs keep it manageable.

---

## Steps

| # | Step | Main files | Effort (person-days) | Done when |
|---|---|---|---|---|
| 0 | **Baseline and agreement.** Screenshot every route at 390, 768, 1024 and 1440 (light). Agree the variables and the proposals (backlog #4, #12, #16, #19, landing location, phone bar) | n/a | 1 to 2 | Baseline set stored; decisions logged |
| 1 | **Variables and fonts.** Add the variables (DESIGN_SYSTEM §2). Point the shadcn names at them (§11). Load IBM Plex Sans and Mono with `next/font/google`. Keep Samran Sans for the wordmark, Samran Indic for Indic scripts, and Inter only if Plex lacks ₹. Set `manifest.ts` and viewport theme colours from the variables | `src/app/shadcn.css`, `src/app/layout.tsx`, `src/app/manifest.ts` | 2 to 3 | Typecheck and lint pass; the font stack renders Tamil and ₹ |
| 2 | **Alias legacy variables.** Point `--ui-*`, `--manage-*`, `--ink`, `--line` and `--blue` at the new variables, so pages reskin with no class changes. Replace the shell background `#f7f7f7` with `--bg` | `src/app/design-system.css`, `management.css`, `globals.css`, `mvp.css`, `appearance.css` | 2 to 4 | The baseline diff shows colour changes only, no layout changes |
| 3 | **Focus, motion, type.** One `:focus-visible` rule; remove the competing ones. Add a global reduced-motion rule that also stops animations. Body text 16px, table cells 14px, meta 12px | `globals.css:43`, `design-system.css:401` and `:820`, `mvp.css:1694`, `src/components/ui/*` rings | 2 to 4 | Keyboard walk-through shows a ring on every control; no text under 12px |
| 4 | **Primitives.** `destructive` Button (red). One select (`dropdown.tsx`). StatusChip on variables. New `Skeleton`, `EmptyState` (consolidate 6), `Kbd`, `Mono`, `LiveDot`, `StatTile`, `PageHeader`, `AccessNotice` | `src/components/ui/*` | 4 to 7 | Each primitive has a test or story and is used at least once |
| 5 | **Shell.** Active nav for feature routes (#5). Drawer closes on scrim, Escape and navigation, and traps focus (#2). Branch switcher in the top bar. Nav groups through an optional `group` key. Phone bottom bar (if approved) | `src/core/shell/workspace-shell.tsx`, `workspace-frame.tsx`, `src/lib/sidebar-state.ts`, `src/modules/*/index.ts` | 3 to 5 | `tests/frontend-architecture.test.ts` passes; manual phone check |
| 6 | **Tables.** `DataTable`: skeleton rows, phone stacked mode, one pagination pattern. Migrate raw `Table`, `AdminTable` and `TableFrame` in settings, admin and reports | `src/components/ui/data-table.tsx`, `src/core/settings/*`, `src/core/admin/*`, `src/modules/reporting/pages/reports.tsx` | 4 to 8 | No horizontal scroll at 390 except in wide data tables |
| 7 | **Page passes**, in this order: Counter (bill panel, phone dock, no autofocus on touch, #15) → Bills (status chip #14, printable bill) → Home (Today strip if approved, #12) → Customers and Products (one shared detail template, cross-links if approved) → Stock → Reports → Settings → Admin (#20) | `src/modules/*/pages/*`, `src/modules/*/components/*`, `src/core/home/*`, `src/core/settings/*`, `src/core/admin/*` | 8 to 14 | Each page matches its mockup at 390 and 1440 |
| 8 | **Errors and 404.** `QueryBoundary` in core screens; branded `not-found.tsx`; one `AccessNotice` (#6, #11) | `src/app/not-found.tsx` (new), `src/core/billing/invoice-view.tsx`, `src/core/settings/*` | 1 to 2 | A bad bill id shows an inline "doesn't exist" message, not the workspace error |
| 9 | **Auth screens.** Clerk `appearance` variables from the new values; split layout with the halftone panel | `src/components/providers.tsx`, `src/app/sign-in/…`, `src/app/sign-up/…` | 1 to 2 | Sign-in matches `sign-in.html` in light and dark |
| 10 | **Dark mode.** Theme provider sets `data-theme`; Light / Dark / System setting (if #19 approved); replace hard-coded colours in CSS modules (about 900 literals; worst: `business-setup.module.css`, `settings.module.css`) | `src/components/ui/appearance.tsx`, `src/core/settings/personal-settings.tsx`, `src/**/*.module.css` | 4 to 8 | Every route passes the contrast script in dark |
| 11 | **Legacy CSS clean-up.** Delete dead `m-` selectors (152 candidates); move what remains into `@layer base, components, utilities` so Tailwind no longer needs `important` | 8 files in `src/app/*.css` | 5 to 10 | Global CSS is at least 50% smaller; baseline diff is clean |
| 12 | **Landing page** as a separate static site (recommended), from `mockups/landing.html` | new project or repo (decision) | 3 to 6 | Lighthouse a11y ≥ 95; indexed; no `noindex` |
| 13 | **QA and guard rails.** axe on every route; Tamil overflow pass; RTL smoke (`ur`); reduced-motion pass; add the contrast script to CI; translations for new copy (`pnpm i18n:check`) | `tests/`, `scripts/` | 3 to 5 | Zero serious axe issues; CI fails on any pair below AA |
| | **Total** | | **≈ 43 to 80** | |

## Critical items first

Backlog #1 to #3 (red destructive buttons, the drawer, focus) can ship as a small first release after step 1. They are small (about 2 to 4 days together) and they remove the riskiest problems for cashiers: voiding the wrong bill, being unable to close the menu, and losing keyboard focus.

## Assumptions
- No backend changes, except the optional `group` key on module navigation and, if approved, reading `reports.summary` on Home (an existing query).
- New or changed copy is added to `src/i18n/messages/en.json` and `ta.json`. The other 21 locales stay as they are.
- Clerk theming stays within its `appearance` API; no custom sign-in UI.
- The phone bottom bar, Today strip, cross-links, theme setting and landing location need owner decisions (step 0). The estimates include them; drop them and the total falls by about 4 to 8 days.
- Visual baselines can use the existing local tooling, or a headless Chrome screenshot script (no new paid service).

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Cascade regressions (unlayered CSS, Tailwind `important`, 81 selectors defined in 2 to 5 files) | Pages shift unexpectedly | Step 0 baselines; steps 1 to 3 change values only; step 11 last |
| About 900 hard-coded colours | Dark mode looks broken in places | Step 2 aliases first; step 10 sweeps the CSS modules, worst files first |
| Tamil text at larger sizes | Labels overflow buttons and columns | Flexible columns; test `ta` at 390 in step 13 |
| ₹ glyph missing in Plex | Wrong fallback glyph next to amounts | Check in step 1; keep the Inter ₹ fallback in the stack |
| Cashier muscle memory | Slower billing for a week after nav changes | Keep the counter's shortcuts and layout; nav changes are additive; release notes |
| Architecture tests (`tests/frontend-architecture.test.ts`) | Shell or registry changes fail CI | Run them locally in step 5; keep module route files one-line |
| CI currently blocked (GitHub Actions billing) | Checks don't run on PRs | Run `pnpm typecheck && pnpm lint && pnpm test` locally before each merge |

## Definition of done (whole programme)
- Every route matches its mockup at 390 and 1440, in light and dark.
- axe shows zero serious issues, and the contrast script passes.
- No grey destructive buttons, and a focus ring on every control.
- Global CSS is at least 50% smaller.
- `_project-context/` is updated for each merged step (repository rule).
