# Samran One: discovery and design direction (phases 1 and 2)

**Summary:**
- **What the product is:** a GST billing counter and back office for Indian retail SMBs, used all day by owners and cashiers, often on phones.
- **What the mood board holds:** electric ultramarine with black, white and cool greys, dot-matrix and halftone imagery, and a small acid-lime spark.
- **Why it fits:** those cues match the product's own world. Indian shops write bills in blue carbon-copy bill books, receipts come from dot-matrix and thermal printers, and products carry barcodes.
- **What was toned down:** the board's black tiles, lime rings and chromatic gradients are reduced to a trace.
- **Approved direction:** "Carbon Copy" (Direction A).

---

## 1. Inputs
| Input | What was used |
|---|---|
| Project context | `_project-context/README.md`, `architecture.md`, `change_log.md`, `db_schema.md`; `docs/ai-rules/frontend.md` |
| Codebase audit | `src/app/*.css` (8 global files), `src/components/ui/*`, `src/core/shell/*`, every route and page component |
| Mood board | Canva whiteboard `DAHapElIEv4` (from the shared shortlink). One page, **image-only: no text, notes or presenter notes**. Read from its thumbnail; colours sampled from its pixels |
| Skills | `frontend-design` (concept, type, restraint) and `design-taste-frontend` (landing house rules and checks). Where they conflict with the brief, the brief wins |

## 2. Product context
- **Purpose:**
  - replaces Tally and spreadsheets;
  - core: workspace, branches, team, roles and permissions, modules, Razorpay plans with GST SaaS invoices, referrals, DPDP privacy, platform admin;
  - **POS v1:** customers, products, GST bills with split payments and returns, per-branch stock ledger, daily reports, the counter.
- **Users:**
  - owners and managers (all branches, settings, billing);
  - cashiers (the counter at their branch);
  - platform admins (owner, support and finance roles).
- **Key flows:**
  - sign-up → 4-step onboarding → home;
  - counter (scan → lines → payment → receipt → return);
  - bills;
  - stock;
  - reports;
  - settings.
- **Languages:** English and Tamil are offered. The registry holds 23 locales; Urdu, Sindhi and Kashmiri are RTL.
- **Stack:** Next.js 16, React 19, Tailwind v4 (`tw` prefix), shadcn/ui New York on Radix, lucide-react, Clerk, Convex (real time), Cloudflare Workers, PWA.
- **Limits that shaped the design:**
  - There is no landing page in the app, and every path is sent with `noindex`.
  - There are no testimonials, customer logos or usage figures, so none were invented.
  - Some catalogue modules have no screens and show "being set up".

## 3. Existing UI problems (from the codebase)
- **CSS:** about 8,400 lines of unlayered global CSS across 8 files, plus Tailwind and 25 CSS modules.
- **Colour:**
  - four token sets and about 900 hard-coded colours;
  - the workspace is black while auth is blue;
  - **destructive actions are grey**.
- **Type and modes:** a 14px root with mostly 12px text. There is no dark mode. Three focus systems compete, and focus is invisible on selects and inputs.
- **Shell:**
  - the phone menu can't be closed by tapping outside or pressing Escape, and stays open after navigation;
  - the active nav is wrong on every module route.
- **States and layout:**
  - spinner-only loading;
  - errors fall through to "We couldn't open this workspace";
  - six empty-state styles;
  - two table systems with no phone layout.
- **Home** shows no business figures.
- **Onboarding** offers "Professional services", which has no screens.

## 4. Mood board analysis
- **Left cluster (marks):**
  - a dot-matrix lime and green "idea" mark on black;
  - a tall electric-blue panel of white bars of varying length (it reads as a barcode or a bar chart);
  - four blue-to-cyan chromatic lozenges;
  - a multicolour interlocking-ring mark;
  - an emerald spiral.
- **Right cluster (imagery):**
  - a steel-blue duotone portrait in a `< >` tee;
  - a brand collage;
  - acid-lime concentric rings;
  - a hand holding a cobalt brochure;
  - a cobalt halftone globe;
  - a halftone mountain;
  - a pixelated white flower on cobalt.

**Sampled palette** (share of the board's non-white area):

| Role | Hex | Share |
|---|---|---|
| Ink black | #040405 | 22% |
| Electric ultramarine | #0119F4 | 6% (66% of the bars tile) |
| Cobalt | #1B39CA | 4% |
| Bright cobalt | #3960F5 | 4% |
| Azure | #0555F9 / #2669F3 | ~3% |
| Periwinkle tint | #B5BFEE | ~3% |
| Navy | #000D30 / #040F2E | ~2% |
| Steel duotone | #6E92A6 | ~4% |
| Acid lime / pale lime | #80CF0B / #EBF8BF | <2% |
| Emerald | #118D59 / #1FCF82 | <1% |
| Cool greys | #E9ECED, #D2D3D5, #BCBCBD, #9A999B, #3F4141, #252829 | ~10% |

- **Type:** the only legible type is the lowercase geometric "idea" mark and the white sans on the brochure, so the board suggests a clean grotesk with no serif. **The exact typefaces can't be identified** (open question).
- **Imagery:** duotone blue photography; halftone, dot-matrix and pixel rendering; flat colour fields.
- **Layout:** a strict tile grid, square black tiles next to solid blue blocks, generous white space.
- **Mood:** electric, precise, systematic, optimistic, graphic, digital-print.

## 5. Gap and synergy
- **Synergy:**
  - Ultramarine is close to the blue carbon copy in a shop's bill book.
  - Dot-matrix matches receipt printing, and the bars panel reads as a barcode or daily sales.
  - Blue signals trust for money and tax.
  - The app's public pages already use a blue (`#3158d4`), so this is an evolution, not a jump.
- **Toned down:**
  - full-bleed blue and black grounds, which tire the eye over a counter shift;
  - lime, which is 1.6:1 on white and so only usable as a fill or signal;
  - chromatic gradients and the multicolour mark;
  - halftone as decoration.
- **Brief vs product:** the brief says "IT-services / enterprise-grade". The users are shopkeepers and cashiers, so the design keeps enterprise credibility but chooses plain words, big targets and fast scanning over density.

## 6. Direction A, approved: "Carbon Copy"
**Concept:** white paper, carbon-blue ink, printed precision. The modern, neo-tech, cyberpunk and Y2K traces come from how bills are printed:
- crop marks;
- mono bill numbers;
- a live signal dot and focus glow;
- a dot-matrix texture.

**Principles:**
1. The bill is the hero.
2. One ink.
3. Printed precision.
4. Signal, not noise.
5. Counter-first.

**Why:**
- **Colour:** it uses the board's own blue at full strength, but only where it means "act" or "selected" (8.6:1 on white).
- **Type:** IBM Plex adds modernist, engineered type with true tabular figures and a matching mono. The existing Samran Sans (geometric, like the board's mark) stays as the wordmark.

Full specification: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## 7. Direction B, for the record: "Ultramarine Block"
This direction takes the board more literally:
- a solid ultramarine sidebar and black page header;
- Schibsted Grotesk with Noto Sans Tamil and Geist Mono (all OFL);
- lime for success actions;
- chromatic hairlines on cards;
- halftone photographs in empty states.

It is more brand-forward, but it was not chosen:
- the large saturated areas tire the eye during POS use;
- lime actions fail contrast on white;
- dark chrome makes it harder to keep light and dark themes working.
