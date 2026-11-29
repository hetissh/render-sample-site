# Samran One: end-to-end UI plan

**Summary.**
- **Shape of the product:** a public landing page (a proposal), sign-in and sign-up, a 4-step onboarding, and a workspace with six feature areas grouped as Sell, Records, Stock and Reports, plus Settings and a separate platform admin.
- **Shared states:** every screen uses the same set: skeleton loading, a one-action empty state, an inline error with Try again, one "no access" notice, and a read-only banner when the trial ends.
- **Phones:** a bottom bar with the counter one tap away, and the counter's total and Complete bill pinned under the thumb.
- **Backlog:** 20 fixes in section 7, by severity.

Anything marked **Proposal** changes behaviour and needs an owner decision. Everything else restyles or fixes what exists.

---

## 1. Sitemap

```
Public       Landing (Proposal: no route today)   /sign-in   /sign-up   /invite/[token]   /privacy   /privacy/requests
First run    onboarding at any URL for a signed-in person with no workspace
Workspace /  Home
             Sell      Counter /pos  ·  Bills /billing, /billing/[id]
             Records   Customers /customer, /customer/[id]  ·  Products /products, /products/[id]
             Stock     Levels /stock, /stock/[productId]  ·  Movements /stock/movements
             Reports   /reports
             Settings  /settings/{business, branches, team, permissions, modules, billing, referrals, privacy, personal, activity}
                       /settings/billing/invoices/[invoiceId]
             Modules   /m/[moduleKey] (being set up / not installed)
Platform     /admin/{overview, businesses, privacy, registers, catalogue, templates, admins}
System       error, 404 (Proposal: app/not-found.tsx), suspended workspace, read-only, no access
```

## 2. Key flows

1. **First bill:**
   1. Landing: Start your free trial.
   2. Sign up (Clerk).
   3. Onboarding: Start (choose Point of sale), Business, Company details (GSTIN, state, logo), Review ("No payment collected"), then Create workspace.
   4. Home shows "Your workspace is ready" with Add products.
   5. Products: New product.
   6. Counter.
2. **Counter sale:**
   1. Search or scan (F2), or add a quick line (F4).
   2. Adjust quantities.
   3. Change the customer if needed.
   4. Complete bill (F9) opens Take payment: tap methods, split amounts, see the change.
   5. Complete bill again. The toast confirms the number, and stock and reports update in the same step.
   6. From the completed bill: New bill (focused), Print (receipt or A4), Return items, Open in Bills.
3. **Return:** from the completed bill or Bills: Return items, then per-line quantities, refund method, restock switch, and Create return. It gets its own `RET/…` number.
4. **Void:** Bill page, Void bill. The dialog names the bill, requires a reason, and says it can't be undone.
5. **Invite a cashier:**
   1. Settings, Team, Invite.
   2. Choose the role and branch access.
   3. The invitee receives the email, sees Accept, and lands on Counter.
6. **Trial ends:** a read-only banner appears everywhere. Viewing still works; write actions are disabled with the reason, and Choose a plan leads to Plan and billing.
7. **Privacy request (public):** /privacy: request type, details, consent, Submit request. The confirmation says what happens next. The admin works through it in /admin/privacy.

## 3. Navigation and information architecture

| Region | Contents | Notes |
|---|---|---|
| Sidebar (≥1024) | Brand · workspace and role · Home · **Sell** Counter, Bills · **Records** Customers, Products · **Stock** Levels, Movements · Reports · footer: Settings, Language, user | Group labels come from an optional `group` key on each module's `navigation[]` in `src/modules/*/index.ts` (small registry change). Only installed modules appear |
| Rail (768 to 1023) | Icons only, labels as `title` and `aria-label` | Collapse state is remembered (as today) |
| Top bar | Menu (phones), page title (phones), **branch switcher**, account | Branch moves here from the sidebar because bills and stock are per branch. It shows only with 2+ branches |
| Bottom bar (<768), **Proposal** | Home, Counter, Bills, More | More opens the drawer. Hidden on the counter, where the total dock takes its place |
| Drawer (<768) | The full sidebar | Closes on scrim, Escape and navigation; traps focus |
| Settings | In-page grouped nav (Workspace / Subscription / Privacy / You); a select on phones | Members see only Personal and Activity |
| Active state | `aria-current="page"` on the nav item for every feature route | Fixes backlog #5 |

## 4. Page inventory

Abbreviations: **L** loading, **E** empty, **X** error, **S** success or other states. Every mockup is in `mockups/`.

| Screen (route) | Purpose | Key components | States | Mockup |
|---|---|---|---|---|
| Landing (Proposal) | Explain the product to shop owners; start a trial | Nav, hero with the live counter frame, bill, stock, reports, team and languages, close, footer | S: entrance plays once, rests under reduced motion | `landing.html` |
| Sign in / sign up | Get into the workspace | Clerk form card, language switch, halftone brand panel | X: field error; L: Clerk loading | `sign-in.html`, `sign-up.html` |
| Onboarding | Create the workspace | Stepper, product radio cards, business form, company and GST form, logo upload, review summary | X: field errors; S: draft kept per account | `onboarding.html` |
| Invite | Join a workspace | Invitation card, accept or sign in with the invited email | L, X: expired, withdrawn, used, invalid | `invite.html` |
| Privacy (public) | Notice and data requests | Notice sections, request form | S: sent; X: rate-limited | `privacy.html` |
| Home `/` | Today at a glance; jump into work | Page header with Open the counter, trial banner, **Today** stats with Live (Proposal: from existing `reports.summary`), last 7 days, payments today, modules, company details, connections | L skeleton; E new workspace; X inline; S read-only | `home.html` |
| Counter `/pos` | Make a bill fast | Search or scan combobox, bill lines with quantity steppers, bill panel (customer, totals, amount-xl, Complete bill, Discard), recent bills sheet, payment dialog, receipt, return dialog, phone dock | E start a bill; S payment, completed, return, discard confirm | `pos.html` |
| Bills `/billing` | Find and manage bills | Toolbar (search by number or customer, filters sheet), table, stacked rows on phones, pagination | L, E, X | `bills.html` |
| Bill `/billing/[id]` | One bill: print, pay, return, void | Printable bill with crop marks, status (correct chip), payments, Record payment, Return items, Void bill dialog | L, X not found | `bill.html` |
| Customers `/customer` | People and businesses you bill | Search, Show archived, table, New customer sheet | L, E, X | `customers.html` |
| Customer `/customer/[id]` | Edit, archive, see their bills | Edit card (Reset, Save), recent bills (Proposal: cross-link), archive confirm, restore | L, X not found, S archived | `customer.html` |
| Products `/products` | Items you sell | Table (HSN, GST, price, barcode), New product sheet | L, E, X | `products.html` |
| Product `/products/[id]` | Edit an item | Edit form, stock at this branch (Proposal: cross-link), archive confirm | L, X | `product.html` |
| Stock levels `/stock` | What's on the shelf | Table with low and out chips, Set opening stock sheet, Stock movements link | L, E, X | `stock.html` |
| Stock movements `/stock/movements` | The ledger | Reason filter, table with signed quantities and source bills | L, E, X | `stock-movements.html` |
| Product stock `/stock/[productId]` | One item's stock | Current stock, adjust form, movements | L, X | `stock-product.html` |
| Reports `/reports` | Close the day or a period | Period presets, 4 stat tiles with Live, payment-mix bars, top items, day table with totals, sales register | L, E, X | `reports.html` |
| Settings `/settings/*` | Run the workspace | Grouped nav; 10 sections (business, branches, team, permissions, modules, plan and billing, referrals, privacy, personal, activity); SaaS invoice view; close-workspace danger zone | Per section: E, X; no access via AccessNotice | `settings.html?section=…` |
| Platform admin `/admin/*` | Internal operations | Overview stats, businesses table and drawer (suspend, entitlements), privacy, registers, catalogue, templates, administrators | X not authorised ("Claim administrator access") | `admin.html?section=…` |
| Module states `/m/[key]` | Module not ready | Being set up / Not installed panel with the managers' link to Settings, Modules | n/a | `states.html` |
| Error, 404, suspended | Recover | Inline error, branded 404 (Proposal), suspended notice | n/a | `states.html` |

## 5. Shared state rules
- **Loading:** a skeleton in the final layout's shape; stat tiles and table rows keep their height. Never "Loading page 1…".
- **Empty:** a dot-matrix pictogram, one sentence and one action. Filters that return nothing say so and offer Clear filters.
- **Error:**
  - stays inside the region that failed, says what failed, and offers Try again;
  - the rest of the page keeps working;
  - "This bill doesn't exist or was removed" replaces the whole-workspace error page.
- **No access:** one `AccessNotice`: lock, "You don't have access to Stock", "Ask an owner or admin to give you access."
- **Read-only (trial ended or past grace):**
  - a warning banner on every page;
  - write buttons `aria-disabled` with the reason in a hint;
  - reading and printing still work.
- **Success:** a toast repeats the verb and names the record ("Bill INV/26-27/0042 completed"); lime tick; 4 to 6 seconds; dismissible.
- **Destructive:** a confirm dialog names the record and the consequence; the danger button repeats the verb.

## 6. Responsive strategy

| Width | Shell | Content |
|---|---|---|
| 390 (phone) | Top bar plus bottom bar; drawer for everything else | One column; tables become stacked rows; sheets go full width; dialogs anchor to the bottom; inputs at 16px (no iOS zoom); shortcut hints hidden; the counter shows the sticky total dock and no autofocus |
| 768 (tablet) | 72px icon rail | Two-column forms; stats in 2 × 2 |
| 1024 | Full sidebar | Counter shows lines plus a 320 to 360px bill panel; detail pages show main plus a 360px side column |
| 1280+ | Full sidebar | Content max 1280px; the counter uses the full width |

## 7. UI backlog (by severity)

**Critical**

| # | Issue | Fix | Where |
|---|---|---|---|
| 1 | Destructive actions (Void, Discard, Archive, Close workspace) are styled grey (`--destructive: #4d4d4d`) | Red `destructive` variant; confirm dialogs name the record | `src/app/shadcn.css`, `src/components/ui/button.tsx`, dialogs in invoicing, pos, customers, catalogue, settings |
| 2 | Phone menu won't close on scrim tap or Escape, stays open after navigation, no focus trap | Radix Dialog-based sheet, or the mockup's behaviour | `src/core/shell/workspace-frame.tsx:54`, `src/lib/sidebar-state.ts` |
| 3 | Focus not visible on dropdown triggers and inputs; three focus systems | One global `:focus-visible` rule; remove the others | `src/app/mvp.css:1694`, `src/app/design-system.css:820`, `src/app/globals.css:43`, shadcn rings |
| 4 | Onboarding offers "Professional services", which has no screens; with one email per workspace this is close to a dead end | **Decision needed:** hide it, or mark it "Not ready yet" and disable it (shown in the mockup) | `src/core/onboarding/workspace-setup-form.tsx` |

**Major**

| # | Issue | Fix | Where |
|---|---|---|---|
| 5 | Active nav and phone title wrong on every module route | Match feature `basePath`s, not only `/m/…` | `src/core/shell/workspace-shell.tsx` |
| 6 | Core screens fall through to "We couldn't open this workspace"; unbranded 404 | `QueryBoundary` in core screens; add `src/app/not-found.tsx` | `src/core/billing/invoice-view.tsx`, settings, admin |
| 7 | Spinner-only loading; layout jumps | `Skeleton` primitive; skeleton rows in `DataTable` | `src/components/ui/data-table.tsx`, pages |
| 8 | Four token sets, about 900 hard-coded colours, black workspace vs blue auth, no dark mode | New variables; alias the legacy ones; dark theme | 8 global CSS files, CSS modules |
| 9 | Type too small (14px root, mostly 12px) | 16px body, 14px tables, 12px meta only | `globals.css`, `design-system.css` |
| 10 | Two table systems; no phone layout; mixed paging | One `DataTable` with stacked rows; one pagination pattern | `data-table.tsx`, settings, admin, reports |
| 11 | Three select variants; two "no permission" designs | One `Dropdown`; one `AccessNotice` | `dropdown.tsx`, `native-select.tsx`, settings, `invoice-view.tsx` |
| 12 | Home shows no figures | **Proposal:** a Today strip from existing `reports.summary`, only when Basic reports is installed | `src/core/home/workspace-home.tsx` |

**Minor**

| # | Issue | Fix | Where |
|---|---|---|---|
| 13 | Primary buttons in different places | Always the page header, inline-end | Customers, Products, Bills pages |
| 14 | Bill status chip always "posted" colour | Map Paid, Part paid, Unpaid, Void, Return to chip variants | `src/modules/invoicing/pages/invoice-detail.tsx` |
| 15 | Counter on phones: shortcut hints shown, autofocus opens the keyboard, fixed column widths with Tamil | Hide hints under 768px; no autofocus on touch; flexible columns | `src/modules/pos/*` |
| 16 | No cross-links (customer to bills, product to stock); filters and periods not in the URL | **Proposal:** recent bills on the customer page, stock card on the product page; URL state | customers, catalogue, invoicing, reporting pages |
| 17 | Manifest and viewport theme colours disagree | One value from the variables | `src/app/manifest.ts`, `src/app/layout.tsx` |
| 18 | Unused components and dependencies; duplicate logo SVGs | Remove after confirming | `src/components/ui/*`, `package.json`, `public/` |
| 19 | Accent picker offers violet, per device only | **Proposal:** replace it with Light / Dark / System | `src/components/ui/appearance.tsx`, `src/core/settings/personal-settings.tsx` |
| 20 | Admin nests `<nav>` in `<nav>`; inline styles on "not authorised" | Use one nav landmark; use classes | `src/core/admin/*` |

**Also recommended (privacy, minor):** mask customer phone numbers in lists (`•••• 4210`) and show them in full only on the detail page. This is a display change only, and it reduces casual exposure of personal data on a shop counter screen (DPDP data minimisation).

## 8. Where the mockups follow the code, and where they propose something

The mockups were built against the real screens. Where code and brief disagreed, **the code won**; anything new is marked `<!-- proposal -->` in the HTML.

**What the mockups take from the code:**
- **Low stock:** one threshold of **5 or fewer** for every product (`src/modules/inventory/lib/quantity.ts:14`).
- **Reports:**
  - "This week" runs Monday to today, across all branches.
  - The tile says "Tax".
  - Payments include "Other".
  - The day table has Sales, Returns and Tax.
- **Bills list:**
  - status filter Completed / Void (default Completed);
  - columns Type, Total, Paid;
  - Record payment appears only when money is due (the `bill.html?state=due` state).
- **Products:** Unit is its own column; stock tracking shows as "Tracked" / "Not tracked".
- **Plans** (`convex/core/subscription/catalog.ts`; prices exclude GST; **verify before showing anyone**):

  | Plan | Monthly | Yearly | Users | Branches |
  |---|---|---|---|---|
  | Essential | ₹299 | ₹1,788 | 2 | 1 |
  | Growth | ₹599 | ₹4,788 | 5 | 2 |
  | Scale | ₹999 | ₹9,588 | 15 | 3 |

  The trial is 14 days on Growth monthly. The plan limits also include voice-bill and AI items that have no code on this branch (see the project context, open question 12).
- **Settings groups:** the code uses Workspace, Billing, Security and Account; the mockup groups them more plainly.
- **Closing a workspace** is inline in the code; the mockup adds a confirm dialog (proposal).
- **Invitations** return the business, role, masked email and expiry (no branch).
- **Privacy request types:** see, correct or erase my data; withdraw consent; raise a grievance; nominate someone to act for me. The form has a required "Business concerned" field and no consent checkbox. The submit button is "Send privacy request", and the confirmation reads "Your request is recorded".
- **Clerk copy:** "Don't have an account? Sign up"; sign-up asks for first and last name.
- **Platform admin tiles:** active, suspended and closed businesses plus new privacy requests. Trial and paying counts appear in a "Businesses by plan" table.

**Proposals, not in the code today:**
- free-text search on Bills;
- bill numbers as the stock-movement source (the code shows "Bill", "Return bill" or "Manual");
- "Billed by" on the bill;
- masked phone numbers in the customer list;
- confirm dialogs before suspending a business or closing a workspace;
- the Today strip;
- cross-links (customer to bills, product to stock);
- the Light / Dark / System setting;
- the phone bottom bar.

## 9. Assumptions and open questions
- **Landing page location:** the landing is a design proposal. The app sends `noindex` on every path and `/` is the workspace, so a separate static marketing site is recommended. Where should it live?
- **Plans and prices:** plan names, limits and prices in the settings mockup come from `convex/core/subscription/catalog.ts` and need product sign-off before anyone shows them publicly.
- **Sample data:** all sample data is fictional (Anbu Stores, T. Nagar). GSTIN and barcode values are format examples, not real registrations.
- **Sign-in methods:** these come from Clerk settings. The mockup shows email-first.
