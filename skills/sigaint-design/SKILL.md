---
name: sigaint-design
description: >-
  Apply the Sigaint Design System v3.0 — GitHub Primer visual principles and aesthetic built on
  the DaisyUI v5 component framework (Tailwind CSS v4), Arctic Blue & Obsidian 4-theme palette,
  optically refined S-Eye brand assets, Lucide 1.5px icons, Dual Density, Mermaid diagrams, and
  Linux CLI presets — when designing, theming, or building websites, dashboards, docs, diagrams,
  proposals, or CLI tools for Sigaint projects.
---

# Sigaint Design System v3.0 — Portable Agent Skill

Use this skill whenever designing, reviewing, or theming any web app, marketing site, console,
documentation portal, architecture diagram, client PDF, or CLI tool for **Sigaint** (Linux
consulting, software development, and managed services).

**Core Principle**: **GitHub Primer's visual look & engineering discipline** (flat `--depth: 0`,
`1px` hairline borders, `4px` spatial grid, calm surfaces, WCAG AA/AAA contrast, `tabular-nums`)
implemented with **DaisyUI v5** (`btn`, `badge-soft`, `card-border`, `alert-soft`, `fieldset`,
`table`, `stats`, `status`, `navbar`, `drawer`, `modal`, `mockup-code`) on Tailwind CSS v4.

## Bundled References (Progressive Disclosure)

Read only what you need for the current task — all reference files are self-contained inside this
skill directory:

1. **Hard Invariants & DO/DON'T Rules**: [references/system-prompt.md](./references/system-prompt.md)
2. **Primer Patterns (Layouts, Actions, Formatting & Placement)**: [references/primer-patterns.md](./references/primer-patterns.md)
3. **DaisyUI v5 & Primer Token Cheatsheet**: [references/token-cheatsheet.md](./references/token-cheatsheet.md)
4. **DaisyUI v5 Component Recipes (HTML/HTMX/Templ, React/TS, Vue/Svelte)**: [references/component-recipes.md](./references/component-recipes.md)
5. **Brand Voice & UX Microcopy**: [references/brand-voice-and-ux.md](./references/brand-voice-and-ux.md)
6. **Resolved Design Tokens (4 Themes JSON)**: [references/tokens.flat.json](./references/tokens.flat.json)
7. **Official Brand Asset Manifest (Logos, Favicons, Grids, Social Cards)**: [references/MANIFEST.json](./references/MANIFEST.json)
8. **Canonical Linux ANSI 16-Color Palette**: [references/ansi-palette.json](./references/ansi-palette.json)

> **Copying CSS Bundles or SVG/PNG Assets into a Target Project**:
> Canonical stylesheets live in `/home/mhahl/Developer/sigaint-design/dist/css/`:
> - **Package Build (Tailwind v4 + DaisyUI v5)**: `sigaint-daisyui-plugin.css` (includes all 4 `@plugin "daisyui/theme"` definitions, `@theme` font tokens, Primer component calibrations, and `.sg-*` utilities)
> - **CDN / Zero-Build**: `sigaint-daisyui.css` (includes all 4 `[data-theme]` themes, Primer component calibrations, and `.sg-*` utilities — no `@plugin`)
> - **Standalone Calibration Layer**: `sigaint-daisyui-components.css` (already embedded in both files above)
> - **Print / PDF**: `sigaint-print.css`
> - **Non-Tailwind / Primer CSS vars**: `sigaint-primer.css`
> Brand SVGs/PNGs live in `/home/mhahl/Developer/sigaint-design/assets/`.

---

## Execution Workflow

### Step 1: Configure DaisyUI v5 Theme, Fonts & Density
- **Package build**: `@import "tailwindcss";` + `@import "./sigaint-daisyui-plugin.css";` (never mix `@plugin` into CDN `<style>`, and never hand-edit generated `dist/` files).
- **CDN / Static**: Load DaisyUI v5 CDN + Tailwind v4 browser runtime + `sigaint-daisyui.css`.
- **Air-Gapped / Zero-CDN Fonts**: Self-host `@fontsource-variable/{inter,plus-jakarta-sans,jetbrains-mono}` WOFF2 files with `@font-face` declarations before importing `sigaint-daisyui-plugin.css` (see `references/component-recipes.md` Setup Option C).
- **Theme Posture & Zero-FOUC Switcher**:
  - Consoles / admin apps → set `<html data-theme="sigaint-dark">` + pre-paint `<head>` localStorage bootstrap script (Option D in `references/component-recipes.md`).
  - Public consulting sites / docs → set `<html data-theme="sigaint-light">` (or omit `data-theme` for automatic OS light/dark via `prefersdark: true`).
  - High contrast AAA options → `sigaint-dark-hc` (OLED `#030508`) and `sigaint-light-hc`. Expose 2-state Light/Dark toggle in navbars and optional 4-state selector (with `-hc`) in Settings.
- **Dual Density**:
  - Compact consoles (Primer density): `btn-sm`, `input-sm`, `table-sm`, `card-sm`, `badge-sm`.
  - Comfortable consulting/marketing: `btn-md`, `input-md`, `table-md`, `card-md`, `badge-md`.

### Step 2: Enforce Primer Visual Discipline in DaisyUI v5
- **Zero hardcoded hex codes** and **no `dark:` utility overrides** — use semantic DaisyUI tokens (`bg-base-100`, `bg-base-200`, `border-base-300`, `text-base-content`, `text-base-content/70`, `btn-primary`, `badge-soft`, `bg-neutral text-neutral-content`).
- **Arctic Blue (`primary`)**: Primary CTAs (`btn-primary`), active nav, focus rings.
- **Ice Cyan (`accent`)**: Telemetry, live counters, version pills (`badge badge-soft badge-accent`), CLI refs — never primary page CTAs.
- **Obsidian Terminal (`neutral`)**: `mockup-code bg-neutral text-neutral-content` stays dark-anchored (`#070A0E`) across both Light and Dark themes.
- **3-Surface Primer Elevation**: Page canvas & recessed wells use `bg-base-200` (`#F6F8FA` light / `#0B0F14` dark); cards, table bodies, and modals lift to `bg-base-100` (`#FFFFFF` light / `#131920` dark) with `1px` `border-base-300` hairlines (`card card-border bg-base-100 border-base-300`, flat `--depth: 0`); table `<thead>`/`<tfoot>` and card/modal sub-bars use the 3rd surface token `--sg-surface-header` / `--sg-surface-subtle` (`#FAFBFD` light / `#1C242E` dark / `#FFFFFF` light-hc / `#131920` dark-hc) automatically on `.table thead` and via `.sg-table-bar` / `.sg-box-bar` — **never** put `bg-base-200` on `<thead>` or table footers. Reserve shadows for modals/dropdowns.
- **Icons**: **Lucide Icons** only (`stroke-width="1.5"`, `16px`/`20px`/`24px`).
- **Typography**: `.sg-heading` (`Arboria` / `Plus Jakarta Sans`) on `h1`–`h3`; `Inter` on body/UI; `font-mono tabular-nums` (`JetBrains Mono`) on IPs, CIDRs, timestamps, metrics, and code.

### Step 3: Brand Assets, White-Label Products & Logo-Free Patterns
- **Sigaint-Branded Apps**: Use **Monochrome** logos (`sigaint-horizontal-dark.svg` / `-light.svg`) in navbars, footers, docs, and print; use **Accent-Iris** logos (`sigaint-horizontal-accent-*.svg`) only in heroes, splash screens, social previews, and app icons.
- **Product-Branded / White-Label Apps (e.g., Fairway)**: Independent products adopting this design system may substitute their own monochrome or Arctic-Blue SVG mark and omit Sigaint brand copy while keeping `.sg-subbrand` lockup geometry, canonical `sigaint-*` theme IDs, calibrated DaisyUI v5 components, and logo-free grid patterns.
- **Logo-Free Patterns & Strict-CSP Edge Pages**: Use `.sg-grid-bg` (CSP-safe inline `data:image/svg+xml`) or `sigaint-pattern-{grid,blueprint,signal-arcs}-*.svg` strictly on hero banners, empty states, and status/block pages. **NEVER** tile the logo as a wallpaper, and never place patterns behind tables, logs, or prose.

### Step 4: Pre-Delivery QA Checklist
- [ ] All UI components use idiomatic DaisyUI v5 classes (`btn`, `badge-soft`, `card-border`, `alert-soft`, `fieldset`, `table`, `stats`, `mockup-code`).
- [ ] Page follows Primer `PageLayout` (`medium`/`large`/`xlarge`/`full`), `SplitPageLayout` (fluid `w-full` right workspace; local `max-w-*` on prose/forms only), or 12-col Bento with max 1 `PageHeader`, max 1 `btn-primary` per header/dialog, and max 1 visible banner.
- [ ] Dialog actions are right-aligned (`Cancel` left, Primary/Error right); destructive actions require modal confirmation; submit buttons are never preemptively disabled.
- [ ] Sentence case used on headings, buttons, tabs, and visible `<label for="...">` form fields; Blankslate used for empty states and `skeleton` for loading.
- [ ] Both `sigaint-light` and `sigaint-dark` render cleanly with `1px` `border-base-300` hairlines and WCAG AA+ contrast.
- [ ] Zero hardcoded hex values or redundant `dark:` overrides leaked into component markup.
- [ ] All IPs, timestamps, version badges, and numeric columns use `font-mono tabular-nums`.
- [ ] All icons are Lucide `1.5px` stroke (`chevron` for collapse, `ellipsis` for overflow menus); zero mixed icon packs or emoji status icons.
- [ ] No tiled logo background wallpaper anywhere; only clean architectural grids/arcs on atmospheric panels.
