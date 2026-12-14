# Sigaint Primer UI Patterns — AI Quick Reference (Layouts, Actions, Formatting & Placement)

Mandatory behavioral & structural rules for AI agents building Sigaint UIs with **DaisyUI v5** under **GitHub Primer** design patterns.

---

## 1. Layout Archetypes (Pick One Per Screen)

| Archetype | When to Use | DaisyUI v5 + Tailwind v4 Structure |
| :--- | :--- | :--- |
| **`PageLayout`** | Consulting pages, docs, settings, standalone overviews | Sticky `navbar` (`min-h-14`) → optional 1 Banner → `PageHeader` → Primer `containerWidth`: `max-w-3xl` (`medium`, narrow forms), `max-w-5xl` (`large`, docs/settings), `max-w-7xl` (`xlarge`, marketing/overviews), or `w-full` (`full`, dense consoles/tables) |
| **`SplitPageLayout`** | Host fleets, log viewers, multi-tab consoles, admin apps | `drawer lg:drawer-open`: sticky left `w-64 bg-base-100 border-r border-base-300` pane (collapsible to `w-16` icon rail with `.tooltip-right`) + **fluid `full`-width right workspace** (`bg-base-200`, `w-full px-4 sm:px-6 lg:px-8` — **never** cap the shell with `max-w-7xl mx-auto`; constrain only prose/forms locally with `max-w-3xl`/`max-w-5xl`) |
| **12-Col Bento** | Executive / operational overview (3–8 asymmetric tiles) | `grid grid-cols-1 lg:grid-cols-12 gap-4` with 1 dominant tile (`lg:col-span-7` + `.sg-accent-top`) + supporting `card-border` tiles |

- **Strict `PageHeader` Rule**: Exactly **1** `PageHeader` per view. **NEVER** place a `PageHeader` inside a modal, drawer, or card.
- **Surface Nesting Invariant**: Sigaint uses 3 calibrated surfaces: `bg-base-200` (page canvas & recessed detail wells), `bg-base-100` (elevated cards, table bodies, modals, and inputs), and `--sg-surface-header` / `--sg-surface-subtle` (automatic on `.table thead`/`tfoot` and via `.sg-table-bar` / `.sg-box-bar` for table footers, card sub-bars, and modal/drawer footers — `#1C242E` dark, `#131920` dark-hc, `#FAFBFD` light, `#FFFFFF` light-hc). **NEVER** put `bg-base-200` on `<thead>` or table footers, and **NEVER** nest a bordered `bg-base-100` table inside a padded card—use a single flush **Titled Table Card (Primer Box)** container (`rounded-box border border-base-300 bg-base-100 overflow-hidden`).

---

## 2. Component Placement Rules

- **Global Navbar**: Top edge, sticky (`z-40`), monochrome Sigaint logo/sub-brand on left (`navbar-start`), search/status/user on right (`navbar-end`).
- **System Banners (`alert-soft`)**: Directly below navbar or top of content area. **MAX 1 banner visible at a time** — never stack banners.
- **Breadcrumbs (`breadcrumbs`)**: Top-leading inside `PageHeader`; collapse to `← Parent` on mobile (`< sm`).
- **Page Actions**: Top-trailing (right) inside `PageHeader`. Order left-to-right: `[Overflow ...]` → `[Secondary btn]` → **`[Primary btn-primary]`** (rightmost).
- **Local Section Nav (`tabs-border`)**: Anchored flush to bottom border of `PageHeader`. Never double-stack horizontal tab bars.
- **Table/List Toolbar**: Directly above table. Left: search input + filter dropdowns. Right: sort + bulk actions (when rows checked).
- **Pagination**: Directly below table. Left: `Showing 1–25 of 142` (`tabular-nums`). Right: DaisyUI `join` buttons.
- **Overlays**:
  - `<dialog class="modal">`: Destructive confirmations & short blocking forms only.
  - `drawer-end`: Non-blocking inspection (logs, diffs, node details).
  - `toast` (`toast-end toast-bottom`): Ephemeral low-stakes confirmations only — **NEVER** critical errors.

---

## 3. Action Hierarchy, Button Order & Forms

1. **One Primary CTA**: Never put two `btn-primary` buttons side-by-side; rarely more than one per page. Use calibrated **`.tabs-box`** for segmented mode switches (Form/YAML, time ranges, view toggles)—**never `join` + `btn-primary`**.
2. **Dialog Footer Order (`modal-action`)**: Right-aligned. Safe `Cancel` (`btn`, **left**) → Affirmative/Destructive (`btn-primary` or `btn-error`, **right**).
3. **Settings Form Footer Order**: Left-aligned below form fields: `Save changes` (`btn-primary`, **left**) → optional `Cancel` (`btn`, **right**).
4. **Destructive Confirmation**: High-risk actions (`Revoke`, `Delete`, `Terminate`) MUST open a `<dialog class="modal">` stating exact consequences before executing.
5. **Never Preemptively Disable Form Submit Buttons**: Keep submit enabled; validate on submit and display inline field errors (`text-xs text-error`) directly below each invalid input + optional single top error banner.
6. **Never Use Placeholders as Labels**: Every input/select requires a visible `<label for="...">` (1–3 words, sentence case). Put helper captions below the field.

---

## 4. Formatting, Empty States, Loading & Disclosure Icons

- **Sentence Case Everywhere**: Headings, buttons, tabs, labels, table headers (`Deploy policy`, `Allowlist CIDR`) — never Title Case.
- **Dates & Times**: Relative time (`14m ago`) with UTC ISO-8601 `tooltip` for recent items; `YYYY-MM-DD HH:mm:ssZ` (`font-mono tabular-nums`) in audit tables/logs.
- **Numbers, IPs, Hashes**: Always `font-mono tabular-nums`. Compact KPIs (`1.24M`), exact integers in tables (`8,419`).
- **Empty States (Blankslate)**: Centered `24px` muted Lucide icon → sentence-case title → 1–2 line factual explanation → max 1 `btn-primary btn-sm` CTA.
- **Loading States**: Use DaisyUI `skeleton` blocks matching final layout geometry (zero CLS). Use `loading-spinner loading-xs` only inside active submit buttons.
- **Progressive Disclosure Icons**:
  - `chevron-down` / `chevron-right` → inline expand/collapse (`collapse-arrow`, tree rows).
  - `ellipsis` (`...`) → overflow action menus (`dropdown`).
  - Labeled button + `chevron-down` → dropdown triggers (`Node actions ▾`).
