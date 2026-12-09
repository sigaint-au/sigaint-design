# Changelog & Migration Guide (v1 / v2.1 → v3.0)

## v3.0.0 — Arctic Blue & Obsidian (GitHub Primer Architecture)

Major modernization expanding Sigaint from a single-product security style guide (v2.1 Sarissa) into a company-wide, multi-stack, AI-consumable design system for **Linux consulting, software development, and managed services**.

### What Changed from v2.1

| Area | Legacy v2.1 (`Final File`) | Modernised v3.0 (`sigaint-design`) | Migration Action |
| :--- | :--- | :--- | :--- |
| **Framework & Tokens** | Ad-hoc DaisyUI slots (`base-100..300`) with pure black/cyan | **GitHub Primer Visual Principles + DaisyUI v5 Component Framework** (`sigaint-daisyui-plugin.css` & `sigaint-daisyui.css`, flat `--depth: 0`, `1px` hairlines) backed by W3C DTCG + Primer CSS tokens | Import `dist/css/sigaint-daisyui-plugin.css` (package build) or `sigaint-daisyui.css` (CDN) and set `data-theme="sigaint-dark"` / `sigaint-light` |
| **Dark Canvas** | Pure Black `#000000` / `#0A0C0E` / `#111519` | **Obsidian Slate** `#0B0F14` / `#131920` / `#1C242E` (+ `#030508` OLED in `dark_high_contrast`) | Replace hardcoded `#000000` / `#111519` with `var(--bgColor-default)` / `var(--bgColor-muted)` |
| **Primary Accent** | Electric Cyan `#00C9C8` (dark) / `#007F7E` (light) | **Arctic Blue** `#58A6FF` fg / `#1765D8` CTA (dark) & `#0B63CE` (light) | Use `--fgColor-accent` and `--bgColor-accent-emphasis` for CTAs, links, focus rings |
| **Heritage Cyan/Teal** | Primary CTA + Deep Teal `#47817F` | **Ice Cyan Signal** (`#22D3EE` dark / `#0E7490` light) dedicated to telemetry, version badges, CLI, and patterns | Replace `#00C9C8` telemetry highlights with `var(--sigaint-fgColor-signal)` |
| **Logo Vectors** | Illustrator exports with negative `translate(...)` offsets | Clean normalized integer viewBoxes (`120×76`, `400×76`, `240×164`), dual-tone Accent-Iris variants, micro-tuned adaptive `sigaint-favicon.svg` | Swap SVG references using `assets/MANIFEST.json` |
| **Typography** | Arboria / Montserrat for everything | Hybrid stack: `Arboria` / `Plus Jakarta Sans` headings + `Inter` UI body + `JetBrains Mono` (`tabular-nums`) | Use `--fontStack-display`, `--fontStack-sansSerif`, `--fontStack-monospace` |
| **Iconography & Density** | Unspecified | **Lucide Icons** (`1.5px` stroke) + **Dual Density** (`compact` console / `comfortable` marketing) | Standardize icons on Lucide 1.5px; set `data-density` on root/sections |
| **Brand Patterns** | Repeating brick-offset eye wallpaper | **Logo-Free 3-Pattern Engineering Suite**: Precision Grid, 32px Crosshair Blueprint Grid, Concentric Signal Arcs | Replace legacy eye wallpaper with clean grid tiles from `assets/patterns/svg/` |
| **AI & Linux Tooling** | PDF only | `llms.txt`, `llms-full.txt`, `AGENTS.md`, `ai/*`, portable `SKILL.md`, 7 CLI/TUI themes, Mermaid presets, `@media print`, interactive showcase | Reference `llms.txt` or `ai/system-prompt.md` in future AI projects |
