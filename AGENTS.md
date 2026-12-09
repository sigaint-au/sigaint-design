# AGENTS.md — Sigaint Design System v3.0

This repository is the canonical source of truth for **Sigaint's** visual identity, **GitHub Primer design principles**, **DaisyUI v5** component themes & recipes, brand assets, CLI themes, and UI conventions.

## For AI Agents Building External Sigaint Projects

1. Read [ai/system-prompt.md](ai/system-prompt.md) first for hard invariants and DO/DON'T rules (Primer aesthetic + DaisyUI v5 components).
2. Use [ai/token-cheatsheet.md](ai/token-cheatsheet.md) to map UI intent to exact **DaisyUI v5** semantic classes/variables (`bg-base-100`, `border-base-300`, `btn-primary`, `badge-soft`, `bg-neutral`) or Primer CSS variables. **Never hardcode hex values in application code.**
3. Copy idiomatic **DaisyUI v5** patterns from [ai/component-recipes.md](ai/component-recipes.md) (works across HTML/HTMX/Templ, React/TypeScript, Vue, Svelte, and Astro).
4. Pick exact logo and pattern paths from [assets/MANIFEST.json](assets/MANIFEST.json). Never redraw or retype the Sigaint logo.
5. Follow [ai/brand-voice-and-ux.md](ai/brand-voice-and-ux.md) for all labels, status text, errors, and marketing copy.
6. Standard iconography is **Lucide Icons** (`1.5px` stroke, 16/20/24px). Enforce `font-variant-numeric: tabular-nums` on all IPs, CIDRs, timestamps, counters, and metrics.

## For AI Agents Maintaining This Repository

- **Never hand-edit `dist/` or `llms-full.txt`**. Edit source files in `tokens/`, `scripts/build-assets.mjs`, `ai/`, or `docs/`, then run:
  ```bash
  npm run build
  ```
- **Every change must pass `npm run validate`** (zero unresolved token aliases, 100% WCAG 2.1 AA/AAA contrast compliance across all 4 themes, valid SVG XML, synchronized `assets/MANIFEST.json`, and zero broken internal links).
- Keep the repository lightweight: do not commit heavy legacy Adobe `.ai`/`.eps` binaries.
