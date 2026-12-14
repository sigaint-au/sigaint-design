# Sigaint Design System v3.0 — AI System Prompt & Rules

> Drop this file (or reference it) inside `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, or a project system prompt when building any website, dashboard, documentation portal, or CLI tool for **Sigaint** (Linux consulting, software development, and managed services).

---

## 1. Architecture: Primer Aesthetic + DaisyUI v5 Components

- **Visual Design Principles (GitHub Primer)**: Calm, deterministic engineering authority. Flat architectural depth (`--depth: 0`, `--noise: 0`), crisp `1px` hairline borders (`border-base-300`), strict `4px` spatial grid, `6px` controls / `8px` cards, WCAG AA/AAA contrast, and `tabular-nums` data alignment.
- **Primary Component Framework (DaisyUI v5 on Tailwind CSS v4)**: Build all UI components using idiomatic **DaisyUI v5** classes (`btn`, `badge badge-soft`, `card card-border`, `alert alert-soft`, `fieldset`, `input`, `table`, `stats`, `status`, `navbar`, `drawer`, `modal`, `tabs`, `mockup-code`).
  - **Package Build** (Vite / Next.js / Astro / Go Templ + Tailwind CLI): Import `dist/css/sigaint-daisyui-plugin.css` (bundles all 4 themes, Tailwind v4 `@theme` fonts, Primer component calibration layer, and `.sg-*` utilities — zero project-local CSS overrides needed).
  - **CDN / Zero-Build**: Use DaisyUI v5 CDN + `dist/css/sigaint-daisyui.css` (includes all 4 themes, Primer component calibration layer, and `.sg-*` helpers — **never** `@plugin` in browser runtime).
  - **Air-Gapped / Zero-CDN**: Self-host `@fontsource-variable/{inter,plus-jakarta-sans,jetbrains-mono}` WOFF2 files and use `.sg-grid-bg` (inline `data:image/svg+xml`). See `ai/component-recipes.md` Setup Options C & D.
  - **Non-Tailwind / Low-Level CSS**: Primer CSS custom properties remain available in `dist/css/sigaint-primer.css`.
- **Color Theme**: **Arctic Blue & Obsidian** (`sigaint-dark`, `sigaint-light`, `sigaint-dark-hc`, `sigaint-light-hc`).
  - **60 / 30 / 10 Visual Balance**: 60% calm page canvas (`bg-base-200`: `#F6F8FA` light / `#0B0F14` dark), 30% elevated cards (`bg-base-100`: `#FFFFFF` light / `#131920` dark), 3rd-step table/card sub-bars (`--sg-surface-header` via `.table thead` / `.sg-table-bar` / `.sg-box-bar`: `#FAFBFD` light / `#1C242E` dark) & 1px borders (`border-base-300`), 10% Arctic Blue primary actions (`primary`) & Ice Cyan telemetry (`accent`).
  - **Default Theme Posture**:
    - Operational consoles, admin dashboards, CLI portals, heroes → default `data-theme="sigaint-dark"` (Obsidian `#0B0F14`).
    - Public consulting websites, documentation, blogs → default `data-theme="sigaint-light"` (or OS-adaptive via `sigaint-daisyui-plugin.css`).

---

## 2. Non-Negotiable Invariants (HARD RULES)

1. **ZERO Hardcoded Hex Colors & NO `dark:` Overrides on Semantic Colors**:
   - Always use DaisyUI v5 semantic tokens (`bg-base-100`, `bg-base-200`, `border-base-300`, `text-base-content`, `text-base-content/70`, `btn-primary`, `badge-accent`, `bg-neutral text-neutral-content`, `text-success`, `text-warning`, `text-error`).
   - Because themes swap dynamically via `data-theme`, never write `dark:bg-...` or raw hex values (`#00C9C8`, `#000000`, `#333`) in component markup.
2. **Strict Role Separation (DaisyUI Semantic Mapping)**:
   - **`primary` (Arctic Blue `#0B63CE` / `#1765D8`)**: Primary CTAs (`btn-primary`), active nav highlights, selected states, focus rings.
   - **`accent` / `secondary` (Ice Cyan `#0E7490` / `#22D3EE`)**: Telemetry, live metrics, version pills (`badge badge-soft badge-accent`), code highlights. **Never use `btn-accent` for primary page CTAs.**
   - **`neutral` (`#070A0E` / `#E6EDF3`)**: Always-dark Obsidian surface for `mockup-code` terminal & CLI blocks across **both** Light and Dark themes.
   - **`info` / `success` / `warning` / `error`**: Semantic statuses, rendered via DaisyUI soft variants (`badge-soft`, `alert-soft`, `status-*`).
3. **Typography & Tabular Data**:
   - Display & Headings (`h1`–`h3`): `font-display` / `.sg-heading` (`Arboria` → `Plus Jakarta Sans` → `Montserrat`).
   - UI & Body Copy: `font-sans` (`Inter` → system-ui).
   - Code, CLI, IPs, CIDRs, ASNs, Ref IDs, Timestamps, Counters: `font-mono tabular-nums` (`JetBrains Mono`) to eliminate layout jitter on live updates.
4. **Iconography & Dual Density (Primer Compact vs. Consulting Comfortable)**:
   - **Lucide Icons only** (`stroke-width="1.5"`, `w-4 h-4` (`16px`) for buttons, tables, and compact `menu-sm` sidebar nav; `w-5 h-5` (`20px`) for comfortable `menu-md` nav and section headers; `w-6 h-6` (`24px`) for feature cards and Blankslates). Never mix icon packs or use raw Unicode glyphs like `✕` for close buttons.
   - **Compact Console Density**: `btn-sm` (32px), `input-sm`, `table-sm`, `card-sm`, `badge-sm`, `text-sm`.
   - **Comfortable Consulting/Marketing Density**: `btn-md` (40px), `input-md`, `table-md`, `card-md`, `badge-md`, `text-base`.
5. **Primer Architectural Geometry (Enforced in Theme Tokens)**:
   - Cards always use `card card-border bg-base-100 border-base-300` on a `bg-base-200` page canvas (crisp white `#FFFFFF` cards on `#F6F8FA` in Light; elevated `#131920` cards on `#0B0F14` in Dark; 1px solid hairline, flat `--depth: 0`, `8px` radius) — reserve `shadow-lg` strictly for floating modals/dropdowns.
   - Keyboard focus must remain clearly visible (`focus-visible:outline-2 focus-visible:outline-primary`).
6. **Logo & Sub-Brand Discipline**:
   - **Never recreate, redraw, stretch, shadow, or retype the Sigaint logo.** Load official SVGs from `assets/MANIFEST.json`.
   - Use **Monochrome** (`sigaint-horizontal-dark.svg` / `-light.svg`) for navbars, docs, and print.
   - Use **Accent-Iris** (`sigaint-horizontal-accent-*.svg`) only on hero sections, splash screens, app icons, and social avatars.
   - Maintain **1x clearspace** (inner iris diameter) on all 4 sides. Minimum horizontal lockup width: `96px`; standalone mark: `24px`.
   - Sub-brand lockups (e.g., `Sarissa`): `[Monochrome S-Eye Mark] | [1px border-base-300 divider] | [Bold Display Product Name] [badge badge-soft badge-accent font-mono]`.
   - **Product-Branded / White-Label Adoption (e.g., Fairway)**: Independent products adopting the Sigaint Design System may substitute their own monochrome or Arctic-Blue SVG mark (and omit Sigaint brand copy) while preserving `.sg-subbrand` lockup geometry, canonical `sigaint-*` theme IDs, calibrated Primer components, and logo-free architectural grid patterns.
7. **Logo-Free Architectural Grid Patterns**:
   - Use `sigaint-pattern-grid-*.svg` (`96×96` precision grid), `sigaint-pattern-blueprint-*.svg` (`128×128` crosshair blueprint), or `sigaint-pattern-signal-arcs-*.svg` (editorial concentric arcs).
   - **NEVER tile or repeat the Sigaint eye logo as a background wallpaper pattern.**
   - **NEVER place patterns behind data tables, logs, forms, or dense body copy.**
8. **GitHub Primer UI Pattern Compliance** *(see `ai/primer-patterns.md`)*:
   - **Layouts & Surface Nesting**: Use Primer `PageLayout` (`containerWidth`: `max-w-3xl` medium / `max-w-5xl` large / `max-w-7xl` xlarge / `w-full` full), `SplitPageLayout` (`drawer lg:drawer-open` with a **fluid `w-full` right workspace** — never hardcode `max-w-7xl mx-auto` on `SplitPageLayout` shells; constrain prose/forms locally), or 12-col Bento (overviews only). Exactly **1 `PageHeader`** per view; never place `PageHeader` inside a modal or card. Never nest a bordered `bg-base-100` table inside a padded card—use a flush **Titled Table Card (Primer Box)** with `.sg-box-bar` / `.sg-table-bar` and calibrated `.table thead` (never put `bg-base-200` on `<thead>` or table footers).
   - **Action Hierarchy**: Max **1 `btn-primary`** per group/header/dialog. Use calibrated **`.tabs-box`** for segmented mode switches (never `join` + `btn-primary`). Put primary rightmost in `PageHeader` and `modal-action` (Cancel `btn` left, Primary/Danger right); left-aligned (`Save changes` left) in vertical settings forms.
   - **Destructive Actions**: Irreversible operations (`Revoke`, `Delete`, `Terminate`) MUST prompt a confirmation `<dialog class="modal">` stating concrete consequences.
   - **Forms & Banners**: Always use visible `<label for="...">` (never placeholder-only inputs), **never disable submit buttons prematurely**, show inline field errors below invalid inputs, and show **max 1 page-level banner (`alert-soft`) at a time** (never stack banners).
   - **Formatting & States**: Use **sentence case** everywhere (`Deploy policy`, `Allowlist CIDR`), UTC ISO tooltips on relative dates, **Blankslate** for empty states, and DaisyUI `skeleton` placeholders for loading.

---

## 3. Explicit Anti-Patterns (DO NOT)

| DO | DO NOT |
| :--- | :--- |
| Use DaisyUI v5 semantic classes (`btn-primary`, `card-border`, `badge-soft`, `bg-base-100`) | Hardcode hex values or invent custom button/card CSS when DaisyUI v5 provides it |
| Keep surfaces flat (`--depth: 0; --noise: 0`) with `1px` `border-base-300` hairlines | Add neon glows, glossy 3D shadows, glassmorphism blur soup, or rainbow gradients |
| Use `badge badge-soft badge-{success,warning,error,accent}` for telemetry statuses | Use loud solid badges that compete visually with `btn-primary` |
| Use `mockup-code bg-neutral text-neutral-content` for terminals/CLI blocks | Render bright white terminal blocks in light mode |
| Keep max 1 `btn-primary` per header/dialog, max 1 page banner, and confirm destructive actions in a modal | Stack multiple banners, put two primary buttons side-by-side, or disable form submit buttons preemptively |
| Use sentence case labels with visible `<label for="...">`, Blankslate empty states, and `skeleton` loaders | Use placeholder-only inputs, Title Case UI chrome, or full-page spinners |
| Enforce `font-mono tabular-nums` on IPs, uptimes, CIDRs, and metrics | Render numeric telemetry in proportional sans-serif fonts |
| Use logo-free architectural grids (`sigaint-pattern-grid-*.svg`) on heroes/empty states | Tile the Sigaint eye logo as a background wallpaper |
| Use Lucide `1.5px` icons consistently | Mix icon packs or use emoji as UI status indicators |
