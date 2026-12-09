# 01 — Brand Identity, Logos & Sub-Brands

The **Sigaint S-Eye** mark symbolizes continuous technical vigilance, clarity of systems insight, and architectural discipline. Version 3.0 optically refines the original S-Eye and geometric `Sigaint` wordmark onto clean integer coordinates (`120×76` mark, `400×76` horizontal, `240×164` stacked) while preserving its crisp, unmistakable silhouette.

---

## Master Logo Variants

| Variant | File (SVG) | Approved Context |
| :--- | :--- | :--- |
| **Primary Horizontal (Dark)** | [sigaint-horizontal-dark.svg](../assets/logos/svg/sigaint-horizontal-dark.svg) | Dark headers, consoles, footers, dark docs |
| **Primary Horizontal (Light)** | [sigaint-horizontal-light.svg](../assets/logos/svg/sigaint-horizontal-light.svg) | Light headers, consulting websites, proposals, print |
| **Primary Horizontal (Adaptive)** | [sigaint-horizontal.svg](../assets/logos/svg/sigaint-horizontal.svg) | Inline SVG inheriting CSS `currentColor` |
| **Vertical Stacked** | [sigaint-stacked-dark.svg](../assets/logos/svg/sigaint-stacked-dark.svg) / [light](../assets/logos/svg/sigaint-stacked-light.svg) | Square cards, splash screens, report covers |
| **Standalone Mark** | [sigaint-mark-dark.svg](../assets/logos/svg/sigaint-mark-dark.svg) / [light](../assets/logos/svg/sigaint-mark-light.svg) | Collapsed sidebars, badges, watermarks |
| **Accent-Iris Hero Lockup** | [sigaint-horizontal-accent-dark.svg](../assets/logos/svg/sigaint-horizontal-accent-dark.svg) / [light](../assets/logos/svg/sigaint-horizontal-accent-light.svg) | Hero banners, splash screens, Open Graph previews |
| **Accent-Iris Marks** | [Arctic Blue](../assets/logos/svg/sigaint-mark-accent-dark.svg) / [Ice Cyan](../assets/logos/svg/sigaint-mark-signal-dark.svg) | Social avatars, app icons, telemetry splash panels |
| **Adaptive Favicon** | [sigaint-favicon.svg](../assets/logos/svg/sigaint-favicon.svg) | Browser tabs (micro-tuned for `16×16` / `32×32` crispness) |

![Sigaint Horizontal Accent Light](../assets/logos/png/sigaint-horizontal-accent-light-800.png)

---

## Color Discipline: Monochrome vs. Accent-Iris

1. **Monochrome is Primary**: In navigation bars, dense application chrome, documentation headers, and printed/PDF proposals, always use pure monochrome (`#FFFFFF` on dark, `#0D131A` on light).
2. **Accent-Iris is Approved for Hero Moments**: The dual-tone S-Eye (monochrome S-arms paired with an **Arctic Blue** `#3B9EFF`/`#0B63CE` or **Ice Cyan** `#22D3EE` circular iris) is approved for hero sections, social avatars, app icons, and splash screens. Never use it in dense navbars or black-and-white print.

---

## Quantified Clearspace & Minimum Sizes

- **Clearspace Unit (`1x`)**: Equal to the diameter of the inner iris hole (`28.9` units on the `120×76` mark viewBox, or ~38% of mark height). Maintain at least **`1x` clearspace** on all four sides.
- **Minimum Digital Widths**:
  - Adaptive Favicon Tile: `16 × 16 px`
  - Standalone S-Eye Mark: `24 px` width
  - Stacked Lockup: `80 px` width
  - Horizontal Wordmark Lockup: `96 px` width (`140 px` for Accent-Iris variant)
- **Minimum Print Widths**:
  - Standalone Mark: `8 mm` width
  - Horizontal Lockup: `28 mm` width

---

## Masterbrand & Sub-Brand Lockup Standard

Sigaint uses a unified masterbrand for Linux consulting, software development, and managed services, paired with a standardized sub-brand lockup for software products (e.g., **Sarissa**):

```
[ Monochrome S-Eye Mark ]   |   ProductName   [ optional soft signal pill ]
                          1px slate
```

- Reference SVGs: [sigaint-subbrand-sarissa-dark.svg](../assets/logos/svg/sigaint-subbrand-sarissa-dark.svg), [sigaint-subbrand-sarissa-light.svg](../assets/logos/svg/sigaint-subbrand-sarissa-light.svg), [sigaint-subbrand-template.svg](../assets/logos/svg/sigaint-subbrand-template.svg).
- CSS class: `.sg-subbrand` (built into `dist/css/sigaint-primer.css`).

---

## Incorrect Logo Usage (Guardrails)

- **DO NOT** recreate, redraw, or retype the `Sigaint` wordmark in another font.
- **DO NOT** stretch, skew, rotate, or alter the relative scale between mark and wordmark.
- **DO NOT** apply drop shadows, outer neon glows, bevels, or arbitrary gradients to the logo.
- **DO NOT** place the white logo on pale backgrounds or the dark logo on Obsidian surfaces.
- **DO NOT** place the logo directly over busy, high-contrast photography without a solid Obsidian/White backing surface.
