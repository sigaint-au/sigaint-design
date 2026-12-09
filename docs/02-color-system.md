# 02 — Color System (Arctic Blue & Obsidian)

Sigaint v3.0 introduces **Arctic Blue & Obsidian**, built directly on GitHub Primer's 3-layer token model (**Primitives → Functional Semantic Tokens → Component/Stack Bridges**).

---

## Design Rationale

- **Obsidian Neutrals (`#0B0F14` → `#131920` → `#1C242E`)**: Replacing harsh `#000000` pure black as the default dark canvas with deep cool-slate Obsidian eliminates halation and eye fatigue during long Linux operations and software engineering sessions, while retaining `#030508` OLED black in `dark_high_contrast`.
- **Arctic Blue Primary (`#0B63CE` Light / `#58A6FF` Dark fg / `#1765D8` Dark CTA)**: Projects calm enterprise authority for B2B consulting and managed services while hitting WCAG AA/AAA effortlessly in both Light and Dark themes.
- **Ice Cyan Secondary Signal (`#0E7490` Light / `#22D3EE` Dark)**: Honors Sigaint's original teal/cyan heritage with a disciplined functional job—telemetry highlights, active metrics, CLI accents, version badges, and subtle brand patterns—never colliding with primary Arctic Blue CTAs.

---

## 4-Theme Functional Token Matrix

| Semantic Role | Primer CSS Variable | `light` | `dark` (Obsidian) | `light_high_contrast` | `dark_high_contrast` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Canvas | `--bgColor-default` | `#FFFFFF` | `#0B0F14` | `#FFFFFF` | `#030508` |
| Card / Chrome | `--bgColor-muted` | `#F6F8FA` | `#131920` | `#F2F5F8` | `#0C1117` |
| Recessed / Input | `--bgColor-inset` | `#EAEFF4` | `#070A0E` | `#E5ECF2` | `#000000` |
| Row Hover / Elevated | `--bgColor-emphasis-subtle` | `#EEF2F6` | `#1C242E` | `#E5ECF2` | `#161E29` |
| Table Header / Sub-Bar | `--sigaint-surface-header` (`--sg-surface-header`) | `#FAFBFD` | `#1C242E` | `#FFFFFF` | `#131920` |
| Terminal / Code | `--sigaint-surface-terminal` | `#070A0E` | `#070A0E` | `#030508` | `#000000` |
| Primary Ink | `--fgColor-default` | `#0D131A` | `#E6EDF3` | `#05080D` | `#FFFFFF` |
| Muted Ink | `--fgColor-muted` | `#526071` | `#8B9BB0` | `#364252` | `#B8C5D6` |
| Hairline Border | `--borderColor-default` | `#D0D9E2` | `#27313E` | `#526071` | `#5B6D82` |
| Accent Link / Text | `--fgColor-accent` | `#0B63CE` | `#58A6FF` | `#054EA8` | `#79C0FF` |
| Accent CTA Fill | `--bgColor-accent-emphasis` | `#0B63CE` | `#1765D8` | `#054EA8` | `#1765D8` |
| Signal Telemetry | `--sigaint-fgColor-signal` | `#0E7490` | `#22D3EE` | `#155E75` | `#67E8F9` |
| Success | `--fgColor-success` | `#157347` | `#3FB950` | `#0F5334` | `#56D364` |
| Attention / Warn | `--fgColor-attention` | `#9A5B00` | `#E3B341` | `#734200` | `#F0C65A` |
| Danger / Critical | `--fgColor-danger` | `#C81E32` | `#F85149` | `#881322` | `#FF7B72` |
| Done / Info Alt | `--fgColor-done` | `#6D42C7` | `#A371F7` | `#472491` | `#BC8CFF` |

---

## Data Visualization 6-Series Palette

Use `--data-series-1` through `--data-series-6` for telemetry graphs, throughput charts, and SLA dashboards:

| Series | Semantic Role | Light | Dark |
| :--- | :--- | :--- | :--- |
| `--data-series-1` | Primary Volume / Requests | `#0B63CE` | `#58A6FF` |
| `--data-series-2` | Secondary Telemetry / Edge | `#0E7490` | `#22D3EE` |
| `--data-series-3` | Healthy / Passed / Uptime | `#157347` | `#3FB950` |
| `--data-series-4` | Elevated Latency / Warnings | `#9A5B00` | `#E3B341` |
| `--data-series-5` | Blocked / Dropped / Errors | `#C81E32` | `#F85149` |
| `--data-series-6` | Historical Baseline / Cache | `#6D42C7` | `#A371F7` |

---

## Automated WCAG Contrast Verification

All foreground/background pairings across all 4 themes are verified automatically by `npm run validate` (`scripts/validate-system.mjs`):
- **Light & Dark**: Every text token pair meets **≥ 4.5:1 (WCAG AA)**; primary ink exceeds **16:1 (AAA)**.
- **Light High Contrast & Dark High Contrast**: Primary ink, muted ink, and primary accents meet **≥ 7.0:1 (WCAG AAA)**.

---

## Theme Switching (Primer Attribute Standard)

```html
<!-- Dark Obsidian flagship (consoles & apps) -->
<html data-color-mode="dark" data-dark-theme="dark" data-light-theme="light">

<!-- OS-adaptive (public consulting sites & docs) -->
<html data-color-mode="auto" data-light-theme="light" data-dark-theme="dark">

<!-- OLED High Contrast -->
<html data-color-mode="dark" data-dark-theme="dark_high_contrast">
```
