# 09 — Primer UI Patterns: Layouts, Actions, Formatting & Component Placement

Sigaint follows **GitHub Primer's behavioral and structural UI patterns** (`primer.style/ui-patterns`) implemented using **DaisyUI v5** components. Visual tokens alone do not make an interface feel like Primer—predictable page anatomy, disciplined action hierarchy, factual formatting, and consistent component placement do.

---

## 1. Page Layouts (`PageLayout`, `SplitPageLayout`, `PageHeader`)

Every Sigaint application screen must use one of three canonical Primer layout archetypes:

### A. `PageLayout` (Standard Content, Consulting & Top-Level Pages)
Used for consulting pages, documentation, resource details, standalone dashboards, and settings without a persistent app sidebar.
- **Primer `containerWidth` Tiers** (choose per view—never hardcode one width globally):
  - `medium` (`max-w-3xl` / `768px`): Narrow focused flows, wizards, single-column forms.
  - `large` (`max-w-5xl` / `1024px`, matching Primer `1012px`): Standard reading, documentation, settings pages.
  - `xlarge` (`max-w-7xl` / `1280px`): Consulting/marketing pages and bounded overview dashboards.
  - `full` (`w-full`, no `max-w`): Full-bleed operational tables, log viewers, and dense consoles with responsive gutters (`px-4 sm:px-6 lg:px-8`).
- **Regions**: Global `navbar` (`56px` / `min-h-14`) → Optional single System Banner → `PageHeader` → Main Content (+ optional `256px` left or right rail on `lg+`) → Footer.

### B. `SplitPageLayout` (Application Consoles, Sidebar Navigation & Heavy Filtering)
Used for host fleets, log explorers, documentation portals, and multi-section operational consoles. Matches GitHub Primer's full-bleed `SplitPageLayout` anatomy:
- **Left Pane (`w-64` / `256px`–`288px`, collapsible to `w-16` icon rail)**: Flushed to the left viewport edge with an independent vertical scroll container (`border-r border-base-300 bg-base-100`). Never creates nested dual scrollbars with the main pane.
- **Right Content Pane (`width="full"` by default)**: Fluid `100%` workspace (`flex-1 min-w-0 w-full`). **Do NOT hardcode `max-w-7xl mx-auto`** on `PageHeader` or `<main>`—keep both flush to the sidebar edge with responsive horizontal padding (`px-4 sm:px-6 lg:px-8` / `p-4 sm:p-6`) so fleet tables, log streams, and Bento grids use the full viewport on 1080p, 1440p, and ultrawide displays.
- **Local Readability Constraints**: Inside a fluid `SplitPageLayout` workspace, constrain **only** narrow sub-views locally (e.g., `max-w-2xl` on body paragraphs, `max-w-3xl` or `max-w-5xl` left-aligned on single-column settings forms) rather than capping the entire workspace shell.
- **Responsive Collapse (`< lg`)**: Left pane collapses cleanly into a DaisyUI `drawer` triggered from the `navbar-start`.

### C. Asymmetric 12-Col Bento Grid (Executive & Operational Overviews)
Used strictly for top-level overview screens with **3 to 8 cards of distinct visual priority** (`grid-cols-1 lg:grid-cols-12 gap-4`).
- Pair one dominant primary tile (`lg:col-span-7` or `8`, optional `.sg-accent-top`) with supporting activity/status/metric tiles (`lg:col-span-4` or `5`).
- Never use Bento grids for settings forms, dense CRUD tables, or documentation prose.

### D. `PageHeader` & Surface Nesting Rules (Strict Primer Compliance)
- **Exactly ONE `PageHeader` per main page view.**
- **NEVER place a `PageHeader` inside a modal, drawer, popover, or card.**
- **Surface Nesting Invariant**: Sigaint uses three calibrated surface layers: `bg-base-200` (page canvas and recessed detail wells), `bg-base-100` (elevated cards, table bodies, modals, and inputs), and `--sg-surface-header` / `--sg-surface-subtle` (automatic on `.table thead`/`tfoot` and via `.sg-table-bar` / `.sg-box-bar` for card headers, table footers, and modal/drawer footers — `#1C242E` dark, `#131920` dark-hc, `#FAFBFD` light, `#FFFFFF` light-hc). **Never** put `bg-base-200` on `<thead>` or table footers, and **never** nest a bordered `bg-base-100` table inside a padded card—use a single flush **Titled Table Card (Primer Box)** (`rounded-box border border-base-300 bg-base-100 overflow-hidden`).
- **Anatomy**:
  1. **Context Bar (Top Leading)**: `breadcrumbs` on desktop; collapses to a single `← Parent` link on mobile (`< sm`).
  2. **Title Row**: Leading `h1` (`sg-heading text-2xl font-bold`) + optional inline status badge (`badge-soft`); Trailing actions aligned right (`flex items-center gap-2`).
  3. **Description (Optional)**: Single concise sentence (`text-sm text-base-content/70`) below the title.
  4. **Local Navigation (Bottom Edge)**: `tabs tabs-border` anchored flush to the `PageHeader`'s bottom `border-b border-base-300`.

---

## 2. Canonical Page Anatomy & Component Placement

```text
+------------------------------------------------------------------------------+
| GLOBAL NAVBAR (min-h-14, bg-base-200, border-b border-base-300)              |
| [Sigaint Mark | Product]  [Primary Nav Links]          [Search] [Status/User]|
+------------------------------------------------------------------------------+
| OPTIONAL GLOBAL BANNER (max 1 per page, alert-soft, full-width, dismissible) |
+-------------------+----------------------------------------------------------+
| LEFT PANE (256px) | PAGE HEADER (1 per view, border-b border-base-300)       |
| Sticky nav/filter | [Breadcrumbs / ← Parent]                                 |
| bg-base-200       | [H1 Title + Status Pill]    [Secondary] [...] [Primary]  |
| border-r          | [Tab 1*]  [Tab 2]  [Tab 3]  <-- tabs-border flush bottom |
| (Drawer on <lg)   +----------------------------------------------------------+
|                   | WORKSPACE TOOLBAR (optional, above tables/lists)         |
|  • Overview       | [Search Input] [Filter ▾] [Filter ▾]    [Sort ▾] [View]  |
|  • Fleet Nodes    +----------------------------------------------------------+
|  • Policies       | MAIN CONTENT (Table / Bento / Form / Split / Blankslate) |
|  • Audit Logs     |                                                          |
|  • Settings       |   [1px border-base-300 cards/tables on bg-base-100]      |
|                   +----------------------------------------------------------+
|                   | PAGINATION BAR (Left: "Showing 1–25 of 142" | Right:join)|
+-------------------+----------------------------------------------------------+
```

### Definitive Component Placement Matrix

| Component | Exact Placement | DaisyUI v5 Implementation | Hard Constraint |
| :--- | :--- | :--- | :--- |
| **Global Navigation** | Top viewport edge, sticky (`z-40`) | `navbar bg-base-100 border-b border-base-300` | Always monochrome Sigaint logo on left |
| **System Banner** | Directly below navbar or top of main pane | `alert alert-soft alert-{info,warning,error}` | **Max 1 banner visible at a time** — never stack |
| **Breadcrumbs** | Top-leading inside `PageHeader` | `breadcrumbs text-xs` | Collapse to `← Parent` on mobile |
| **Page-Level CTAs** | Top-trailing (right) inside `PageHeader` | `btn btn-sm` + `btn btn-primary btn-sm` | **Max 1 `btn-primary`**; put primary rightmost |
| **Local Section Nav** | Bottom edge of `PageHeader` | `tabs tabs-border` | Flush with header bottom border; never double-stack tab rows |
| **Search & Filters** | Immediately above the table or list | `flex flex-wrap justify-between gap-2` | Search + filters left; sort/export/bulk actions right |
| **Bulk Row Actions** | Replaces or overlays table header bar when rows selected | `sg-table-bar border-b border-base-300` | Show exact count (`3 nodes selected`) + actions |
| **Field Validation** | Directly below the invalid input | `text-xs text-error flex items-center gap-1` | Never rely solely on border color or native browser popups |
| **Modal Dialog** | Viewport centered (`modal`) | `<dialog class="modal">` + `modal-box` | Use for destructive confirmations & blocking short forms only |
| **Side Drawer** | Right edge (`drawer-end`) or left nav (`drawer`) | DaisyUI `drawer` | Use for non-blocking detail inspection (logs, YAML diffs) |
| **Toast Notification** | Bottom-right corner (`toast-end toast-bottom`) | `toast` + `alert` | Ephemeral low-stakes confirmations only—**never critical errors** |

---

## 3. Actions, Hierarchy & Saving Patterns

### A. Button Hierarchy (Strict Primer Rule)
1. **Primary (`btn-primary`)**: The single highest-priority action in a view, form, or dialog. **Never place two `btn-primary` buttons side-by-side**, and rarely use more than one per page. For segmented mode switches (Form/YAML, time-range pickers, view toggles), use calibrated **`.tabs-box`** rather than `join` + `btn-primary`.
2. **Default (`btn border-base-300`)**: Standard secondary actions (`Export CSV`, `Inspect diff`, `Cancel` in dialogs).
3. **Soft (`btn-soft btn-primary`)**: Subtle highlighted secondary action that should stand out from neutral controls without competing with `btn-primary`.
4. **Ghost (`btn-ghost`)**: Low-emphasis inline/toolbar/close actions (`✕`, icon-only table row actions).
5. **Danger (`btn-error`)**: Irreversible or high-risk actions (`Revoke key`, `Delete cluster`, `Drain & terminate`).

### B. Button Ordering & Alignment
- **PageHeader Trailing Slot**: `[Ghost / Overflow ...]` → `[Default Secondary]` → **`[Primary CTA]`** (highest priority rightmost).
- **Modal / Dialog Footer (`modal-action`)**: Right-aligned. Safe fallback (`Cancel` using `btn`) on the **left**; affirmative or destructive confirmation (`Apply policy` using `btn-primary`, or `Revoke key` using `btn-error`) on the **right**.
- **Long Vertical Forms (Settings Pages)**: Left-aligned at the bottom of the form section (`Save changes` `btn-primary` on the left, followed by optional `Cancel` `btn`), matching GitHub Primer settings pages.

### C. Destructive Confirmation Flow
Irreversible operations **never execute on a single click**:
1. Trigger button (`btn-error` or red item in overflow menu) opens a `<dialog class="modal">`.
2. Modal title states the exact action (`Revoke API key "prod-deploy-01"?`).
3. Body explains concrete impact in 1–2 factual sentences (no vague "Are you sure?").
4. For high-blast-radius infrastructure actions (deleting a cluster, wiping a database), require typing the resource name before enabling final execution—otherwise keep buttons enabled and explain consequences clearly.
5. Footer: `Cancel` (`btn`, left) + `Revoke API key` (`btn-error`, right).

### D. Saving & Feedback Patterns
- **Explicit Save (Forms & Configs)**: Keep the `Save changes` button **enabled** (Primer strongly discourages preemptively disabling submit buttons, which leaves users guessing why a form cannot submit). On submit, validate and show an inline error summary + per-field error text if invalid, or show brief saving state (`loading loading-spinner loading-xs`) → clear confirmation (`Saved` inline or subtle toast).
- **Instant Toggle (Simple Booleans)**: Toggles (`toggle`) that persist immediately must show immediate optimistic feedback or inline status (`Enabled` / `Saving...`), with automatic revert + `alert-error` on failure.

---

## 4. Formatting, Forms, Empty States & Progressive Disclosure

### A. Sentence Case & Scannable Labels
- Use **sentence case** on all headings, buttons, form labels, tab names, and table headers (`Deploy policy`, `Allowlist CIDR`, `Zero-downtime kernel rollout`)—**not** Title Case.
- Form labels must be concise (**1–3 words**), always visible via `<label for="...">`. **Never use `placeholder` text as a substitute for a `<label>`.**
- Place helper captions **below** the control (`<p class="label text-xs text-base-content/65">`).

### B. Dates, Times, Numbers & Truncation
| Data Type | Primer + Sigaint Standard | Example |
| :--- | :--- | :--- |
| **Recent Activity (< 7 days)** | Relative string + UTC ISO-8601 `tooltip` | `14m ago` *(tooltip: `2026-12-09T09:14:02Z`)* |
| **Audit Logs / Timelines** | Explicit UTC ISO-like timestamp (`font-mono tabular-nums`) | `2026-12-09 09:14:02Z` |
| **KPI Summary Figures** | Compact human notation (`font-mono tabular-nums`) | `1.24M`, `99.998%`, `3.84ms` |
| **Table Counts & Metrics** | Exact grouped integers (`font-mono tabular-nums`), right-aligned when purely numeric | `8,419`, `142d 08h 19m` |
| **IPs, CIDRs, Hashes, Ref IDs** | Always `font-mono tabular-nums`; pair hashes/IDs with copy button | `198.51.100.42`, `sg-9a4f2c1b` |

### C. Empty States (`Blankslate`)
When a list, table, or search query has zero items, render a centered **Blankslate** inside `rounded-box border border-base-300 bg-base-100 py-12 px-6 text-center`:
1. **Icon**: Single `24px` muted Lucide icon (`text-base-content/50`).
2. **Heading**: Concise sentence-case title (`No managed hosts match your filter` or `No perimeter rules configured yet`).
3. **Description**: 1–2 calm sentences explaining why it's empty and how to resolve it.
4. **Action**: At most **one** `btn-primary btn-sm` CTA (plus optional `btn-ghost btn-sm` link to docs or `Reset filters`).

### D. Loading & Degraded States (`skeleton`)
- Prefer **DaisyUI `skeleton` placeholders** matching the final card/table row height over spinning loaders so the page never jumps (zero layout shift).
- Use `loading loading-spinner loading-xs` strictly inside an in-flight button (`Deploying...`).

### E. Progressive Disclosure Icon Discipline (Strict Primer Rule)
| Icon (Lucide `1.5px`) | Approved Purpose | Never Use For |
| :--- | :--- | :--- |
| **`chevron-down` / `chevron-right`** | Expanding/collapsing inline content (`collapse-arrow`, tree nodes) | Overflow menus or navigation links |
| **`ellipsis` (horizontal kebab `...`)** | Overflow action menus (`dropdown` in table rows or `PageHeader`) | Collapsing inline text |
| **Button + trailing `chevron-down`** | Labeled action/filter dropdown menus (`Filter ▾`, `Node actions ▾`) | Plain navigation links |
| **Never text-only toggles** | Always pair disclosure triggers with a clear icon or icon + label | — |
