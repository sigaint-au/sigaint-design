# 05 — Brand Patterns & Imagery

Sigaint v3.0 replaces the legacy repeating logo wallpaper with a clean, **logo-free 3-Pattern Engineering Suite**, available as seamless SVG tiles and 2× PNGs in both Dark Obsidian and Light Arctic themes.

---

## The 3-Pattern Engineering Suite

| Pattern | Dark Asset | Light Asset | Tile Size | Best Used On |
| :--- | :--- | :--- | :--- | :--- |
| **01. Precision Engineering Grid** | [sigaint-pattern-grid-dark.svg](../assets/patterns/svg/sigaint-pattern-grid-dark.svg) | [sigaint-pattern-grid-light.svg](../assets/patterns/svg/sigaint-pattern-grid-light.svg) | `96 × 96 px` | Hero banners, empty states (Blankslates), perimeter block/error pages |
| **02. Architectural Blueprint Grid** | [sigaint-pattern-blueprint-dark.svg](../assets/patterns/svg/sigaint-pattern-blueprint-dark.svg) | [sigaint-pattern-blueprint-light.svg](../assets/patterns/svg/sigaint-pattern-blueprint-light.svg) | `128 × 128 px` | Engineering documentation headers, consulting service heroes, diagram canvases |
| **03. Concentric Signal Arcs** | [sigaint-pattern-signal-arcs-dark.svg](../assets/patterns/svg/sigaint-pattern-signal-arcs-dark.svg) | [sigaint-pattern-signal-arcs-light.svg](../assets/patterns/svg/sigaint-pattern-signal-arcs-light.svg) | `480 × 480 px` | Editorial focal backgrounds, Open Graph cards, slide covers, status headers |

---

## Opacity & Placement Guardrails

- **No Logo Wallpaper**: **NEVER** tile or repeat the Sigaint S-Eye mark as a background pattern. Reserve the logo strictly for clean brand lockups.

- **Calibrated Contrast (4%–6% Effective Visibility)**: All SVG tiles ship pre-calibrated for low visual noise on `#0B0F14` / `#131920` (dark) or `#FFFFFF` / `#F6F8FA` (light). When overlaying via a separate layer, keep opacity between `0.35` and `0.75` on the pre-calibrated SVG (never boost contrast above subtle atmosphere).
- **Strict Exclusion Zones**: **NEVER** place any brand pattern behind dense data tables, log streams, forms, code blocks, or long-form reading prose.

### CSS Usage Example
```css
.sg-hero-blueprint {
  background-color: var(--bgColor-default);
  background-image: url("../assets/patterns/svg/sigaint-pattern-blueprint-dark.svg");
  background-size: 128px 128px;
}
```

---

## Social, Open Graph & Hero Reference Assets

| Asset | Dimensions | File |
| :--- | :--- | :--- |
| Open Graph Card (Dark Flagship) | `1200 × 630 px` | [sigaint-og-dark.png](../assets/social/sigaint-og-dark.png) |
| Open Graph Card (Light Consulting) | `1200 × 630 px` | [sigaint-og-light.png](../assets/social/sigaint-og-light.png) |
| GitHub Org / Repo Social Banner | `1280 × 640 px` | [sigaint-github-banner.png](../assets/social/sigaint-github-banner.png) |
| 16:9 Obsidian Hero & Slide Backdrop | `1920 × 1080 px` | [sigaint-hero-bg-dark.png](../assets/social/sigaint-hero-bg-dark.png) |
| Single-Frame Brand Reference Sheet | `1920 × 1080 px` | [sigaint-brand-sheet.png](../assets/social/sigaint-brand-sheet.png) |

![Sigaint Dark Open Graph Preview](../assets/social/sigaint-og-dark.png)

---

## Photography & Illustration Treatment

When photography is used on consulting case studies or team pages:
1. Prefer real engineering environments (racks, workstations, architecture) over staged corporate stock photos.
2. Apply subtle desaturation (`filter: saturate(0.25) contrast(1.05)`) or a cool Obsidian slate wash (`rgba(11, 15, 20, 0.55)`) so imagery harmonizes with Arctic Blue & Obsidian surfaces.
3. Never place text or logos over unmasked high-contrast photographic backgrounds.
