# Sigaint Design System v3.0 — Token Cheatsheet

Primary component framework: **DaisyUI v5** (Tailwind CSS v4) styled with **GitHub Primer's** visual discipline (`--border: 1px`, `--depth: 0`, `--noise: 0`). Low-level Primer CSS variables (`dist/css/sigaint-primer.css`) are also listed for custom CSS / non-Tailwind surfaces.

## 1. Surfaces & Elevation (3-Surface Primer Layering in Light & Dark)

| UI Intent | DaisyUI v5 Utility / Helper | CSS Variable | Primer CSS Variable | `sigaint-light` / `-hc` | `sigaint-dark` / `-hc` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Page Canvas & Recessed Wells | `bg-base-200` | `--color-base-200` | `--bgColor-muted` *(Light)* / `--bgColor-default` *(Dark)* | `#F6F8FA` / `#F2F5F8` | `#0B0F14` / `#030508` |
| Elevated Cards / Modals / Table Bodies | `bg-base-100` | `--color-base-100` | `--bgColor-default` *(Light)* / `--bgColor-muted` *(Dark)* | `#FFFFFF` / `#FFFFFF` | `#131920` / `#0C1117` |
| Table `<thead>` / `<tfoot>` & Card Sub-Bars | `.sg-table-bar`, `.sg-box-bar` *(automatic on `.table thead`/`tfoot`)* | `--sg-surface-header` *(alias `--sg-surface-subtle`)* | `--sigaint-surface-header` | `#FAFBFD` / `#FFFFFF` | `#1C242E` / `#131920` |
| 1px Hairline Border / Dividers | `border-base-300` | `--color-base-300` | `--borderColor-default` | `#D0D9E2` / `#526071` | `#27313E` / `#5B6D82` |
| Terminal / Code Block *(always dark)* | `bg-neutral text-neutral-content` | `--color-neutral` | `--sigaint-surface-terminal` | `#070A0E` / `#070A0E` | `#070A0E` / `#000000` |
| Primary Ink | `text-base-content` | `--color-base-content` | `--fgColor-default` | `#0D131A` / `#05080D` | `#E6EDF3` / `#FFFFFF` |
| Muted / Metadata Ink | `text-base-content/70` | — | `--fgColor-muted` | `#526071` / `#364252` | `#8B9BB0` / `#B8C5D6` |

> **Never put `bg-base-200` on `<thead>`, table footers, or card sub-bars.** In dark mode `bg-base-200` drops back to the `#0B0F14` canvas; in light mode it merges with `#F6F8FA`. Let calibrated `.table thead` / `.table tfoot` and `.sg-table-bar` / `.sg-box-bar` apply `--sg-surface-header` automatically.

## 2. Brand Accents & Semantic Statuses

| Role | DaisyUI v5 Classes | DaisyUI CSS Variable | `sigaint-light` | `sigaint-dark` | When to Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Arctic Blue (Primary)** | `btn-primary`, `text-primary`, `bg-primary` | `--color-primary` | `#0B63CE` | `#1765D8` | Primary CTAs, active nav, selected controls, focus |
| **Deep Signal (Secondary)** | `btn-secondary`, `badge-secondary` | `--color-secondary` | `#0E7490` | `#0891B2` | Secondary technical callouts, proxy/plugin tags |
| **Ice Cyan (Telemetry Accent)** | `badge-soft badge-accent`, `text-accent` | `--color-accent` | `#0E7490` | `#22D3EE` | Telemetry, live counters, version pills, CLI refs |
| **Info / Links** | `link-info`, `alert-soft alert-info`, `text-info` | `--color-info` | `#0B63CE` | `#58A6FF` | Informational banners, links, pending statuses |
| **Success (Healthy/Online)** | `badge-soft badge-success`, `status-success` | `--color-success` | `#157347` | `#3FB950` | Online nodes, `200 OK`, synced state, passing CI |
| **Warning (Degraded/Canary)** | `badge-soft badge-warning`, `status-warning` | `--color-warning` | `#9A5B00` | `#E3B341` | Canary rollouts, stale peers, dry-run, warnings |
| **Error (Critical/Offline)** | `btn-error`, `badge-soft badge-error`, `status-error` | `--color-error` | `#C81E32` | `#F85149` | Destructive actions, offline hosts, `HTTP 403` |

## 3. Primer Visual Geometry in DaisyUI v5 Themes

| DaisyUI Theme Variable | Value | Primer Aesthetic Equivalent |
| :--- | :--- | :--- |
| `--border` | `1px` | Primer 1px crisp hairline borders |
| `--depth` | `0` | Flat Primer controls (no glossy 3D shadow depth) |
| `--noise` | `0` | Clean architectural surfaces (zero grain) |
| `--radius-selector` | `0.375rem` (`6px`) | Checkboxes, toggles, badges |
| `--radius-field` | `0.375rem` (`6px`) | Buttons, inputs, selects, tabs (`--borderRadius-medium`) |
| `--radius-box` | `0.5rem` (`8px`) | Cards, alerts, modals (`--borderRadius-large`) |
| `--size-selector` / `--size-field` | `0.25rem` (`4px`) | Primer 4px spatial grid (`sm` = 32px, `md` = 40px) |

## 4. Dual Density & Primer Container Widths

| Context | Buttons | Inputs | Tables | Cards | Badges |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Compact Console** *(Primer Engineering)* | `btn-sm` (`32px`) | `input-sm` | `table-sm` | `card-sm` | `badge-sm` |
| **Comfortable Marketing / Docs** | `btn-md` (`40px`) | `input-md` | `table-md` | `card-md` | `badge-md` |

| Primer `containerWidth` | Token / Value | Tailwind Class | Approved Scope |
| :--- | :--- | :--- | :--- |
| `medium` | `--container-md` (`768px`) | `max-w-3xl` | Focused forms, wizards, narrow reading columns |
| `large` | `--container-lg` (`1012px`) | `max-w-5xl` | Docs, prose, standard settings `PageLayout` |
| `xlarge` | `--container-xl` (`1280px`) | `max-w-7xl` | Consulting/marketing pages & bounded overviews |
| `full` | `--container-full` (`100%`) | `w-full` *(no `max-w`)* | **`SplitPageLayout` default**, consoles, fleet tables, log viewers |

## 5. Theme Names (All 4 WCAG AA/AAA Verified)

- `sigaint-dark` — Obsidian & Arctic Blue (flagship consoles, apps, heroes)
- `sigaint-light` — Crisp White & Arctic Blue (public consulting sites, docs, print)
- `sigaint-dark-hc` — OLED High Contrast (`#030508` canvas, AAA ink & borders)
- `sigaint-light-hc` — Light High Contrast (`#FFFFFF` canvas, `#05080D` AAA ink)

---

## 6. Charts & Telemetry Series Tokens (Chart.js / ECharts / SVG)

Always read live CSS custom properties from `getComputedStyle(document.documentElement)` rather than hardcoding hexes, and re-theme via a `MutationObserver` watching `data-theme`:

| Chart Element | Token Source | `sigaint-light` | `sigaint-dark` | Styling Rule |
| :--- | :--- | :--- | :--- | :--- |
| **Series 1 (Primary Volume / Req)** | `--color-info` *(or `--color-primary`)* | `#0B63CE` | `#58A6FF` | `2px` solid line; area fill `10%` light / `12%` dark |
| **Series 2 (Blocked / Errors)** | `--color-error` | `#C81E32` | `#F85149` | `2px` solid line; area fill `10%` |
| **Series 3 (Cache / Edge Signal)** | `--color-accent` | `#0E7490` | `#22D3EE` | `1.75px` dashed (`[5, 4]`) or solid secondary |
| **Series 4 (Latency / Warnings)** | `--color-warning` | `#9A5B00` | `#E3B341` | `1.75px` line |
| **Series 5 (Healthy / Passed)** | `--color-success` | `#157347` | `#3FB950` | `1.75px` line |
| **Tooltip Surface** | `--color-base-100` + `--color-base-300` | `#FFFFFF` / `#D0D9E2` | `#131920` / `#27313E` | `1px` border, `8px` radius, `font-mono tabular-nums` |
| **Gridlines** | `--color-base-300` at `70%` alpha | `rgba(208,217,226,0.7)` | `rgba(39,49,62,0.7)` | `1px` horizontal hairlines only (omit vertical gridlines) |
| **Axis Labels** | `--color-base-content` at `65%` alpha | `#526071` | `#8B9BB0` | `11px` `JetBrains Mono` `tabular-nums` |

```js
// Live theme sync helper for Chart.js / ECharts
function readChartTokens() {
  const s = getComputedStyle(document.documentElement);
  const v = (k) => s.getPropertyValue(k).trim();
  return {
    series: [v('--color-info'), v('--color-error'), v('--color-accent'), v('--color-warning'), v('--color-success')],
    tooltipBg: v('--color-base-100'),
    border: v('--color-base-300'),
    text: v('--color-base-content'),
  };
}
new MutationObserver(() => updateChartTheme(readChartTokens()))
  .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
```

---

## 7. Code Editor Syntax Token Mapping (CodeMirror 6 / Monaco)

Derived from canonical `tokens.flat.json` scales for embedded YAML, JSON, `nftables`, and `systemd` editors:

| Editor Role | `sigaint-dark` | `sigaint-light` | `sigaint-dark-hc` | `sigaint-light-hc` |
| :--- | :--- | :--- | :--- | :--- |
| **Editor Surface** | `#070A0E` (`--color-neutral`) | `#FFFFFF` (`--color-base-100`) | `#000000` | `#FFFFFF` |
| **Gutter Surface / Ink** | `#0B0F14` / `#6B7E96` | `#F6F8FA` / `#526071` | `#030508` / `#B8C5D6` | `#F2F5F8` / `#364252` |
| **Active Line** | `rgba(88, 166, 255, 0.08)` | `rgba(11, 99, 206, 0.06)` | `rgba(121, 192, 255, 0.14)` | `rgba(5, 78, 168, 0.09)` |
| **Selection** | `#1A3A5C` | `#D9ECFF` | `#1F4B7A` | `#B2D8FF` |
| **Keys / Properties** | `#58A6FF` (`arctic.4`) | `#0B63CE` (`arctic.7`) | `#79C0FF` (`arctic.3`) | `#054EA8` (`arctic.8`) |
| **Strings** | `#3FB950` (`emerald.4`) | `#157347` (`emerald.7`) | `#56D364` (`emerald.3`) | `#0F5334` (`emerald.8`) |
| **Numbers / IPs / CIDRs** | `#22D3EE` (`signal.4`) | `#0E7490` (`signal.7`) | `#67E8F9` (`signal.3`) | `#155E75` (`signal.8`) |
| **Booleans / Keywords** | `#A371F7` (`violet.4`) | `#6D42C7` (`violet.6`) | `#BC8CFF` (`violet.3`) | `#472491` (`violet.8`) |
| **Comments** | `#6B7E96` (`obsidian.5`) | `#526071` (`obsidian.6`) | `#B8C5D6` (`obsidian.3`) | `#364252` (`obsidian.7`) |
| **Error / Warning Squiggle** | `#F85149` / `#E3B341` | `#C81E32` / `#9A5B00` | `#FF7B72` / `#F0C65A` | `#881322` / `#734200` |
