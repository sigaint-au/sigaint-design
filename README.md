# Sigaint Design System `v3.0`

**Arctic Blue & Obsidian** — a design system built on **GitHub Primer's visual principles and aesthetic**, powered by **DaisyUI v5** (Tailwind CSS v4) as its primary component framework, alongside optically refined brand assets, an AI consumption pack, and Linux CLI themes for **Sigaint** (Linux consulting, software development, and managed services).

![Sigaint Design System v3.0 Brand Reference Sheet](assets/social/sigaint-brand-sheet.png)

---

## Core Architecture

- **Primer Design Principles + DaisyUI v5 Components**: Calm flat architectural depth (`--depth: 0`, `--noise: 0`), crisp `1px` hairline borders (`--border: 1px`), `4px` spatial grid, `6px`/`8px` radii, and WCAG AA/AAA discipline delivered through idiomatic **DaisyUI v5** components (`btn`, `badge-soft`, `card-border`, `alert-soft`, `fieldset`, `table`, `stats`, `status`, `mockup-code`, `navbar`, `modal`).
- **4 Complete DaisyUI v5 & Primer Themes**: `sigaint-dark` (Obsidian `#0B0F14`), `sigaint-light` (Crisp White `#FFFFFF`), `sigaint-dark-hc` (OLED `#030508` AAA), and `sigaint-light-hc` (AAA) — compiled from single-source W3C DTCG tokens.
- **Arctic Blue & Obsidian Palette**: Authoritative **Arctic Blue** (`primary`) for CTAs/links/focus paired with heritage **Ice Cyan** (`accent`) for telemetry and always-dark Obsidian (`neutral` `#070A0E`) for terminal/code blocks across both Light and Dark themes.
- **Dual Density**: Compact console sizing (`btn-sm`, `input-sm`, `table-sm`, `card-sm`) for engineering dashboards vs comfortable sizing (`btn-md`, `input-md`, `table-md`, `card-md`) for public consulting sites.
- **Lucide Icons (`1.5px` stroke)** & **Hybrid Typography** (`Arboria` / `Plus Jakarta Sans` headings, `Inter` UI body, `JetBrains Mono` code/telemetry with `tabular-nums`).

---

## Quick Start

### 1. DaisyUI v5 + Tailwind CSS v4 — Package Build *(Primary)*
```css
/* src/app.css */
@import "tailwindcss";
@import "./dist/css/sigaint-daisyui-plugin.css";
```
```html
<html lang="en" data-theme="sigaint-dark">
  <body class="bg-base-200 text-base-content">
    <button class="btn btn-primary btn-sm">Deploy Fleet Update</button>
  </body>
</html>
```

### 2. DaisyUI v5 — CDN / Zero-Build (HTMX, Go Templ, Static HTML)
```html
<!doctype html>
<html lang="en" data-theme="sigaint-dark">
  <head>
    <link rel="icon" type="image/svg+xml" href="assets/logos/svg/sigaint-favicon.svg" />
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <link rel="stylesheet" href="dist/css/sigaint-daisyui.css" />
    <link rel="stylesheet" href="dist/css/sigaint-print.css" media="print" />
  </head>
  <body class="bg-base-200 text-base-content">
    <button class="btn btn-primary btn-sm">Deploy Fleet Update</button>
  </body>
</html>
```

### 3. Low-Level Primer CSS Custom Properties (Non-Tailwind / Custom CSS)
```html
<link rel="stylesheet" href="dist/css/sigaint-primer.css" />
```

### 4. Onboarding Future AI Projects
Choose any consumption mode:
- **Drop-in System Prompt / Rules**: Copy [ai/system-prompt.md](ai/system-prompt.md) into your project's `AGENTS.md`, `CLAUDE.md`, or `.cursorrules`.
- **Portable Agent Skill**: Copy or symlink [skills/sigaint-design/SKILL.md](skills/sigaint-design/SKILL.md) into your agent's skills directory.
- **Single-File Context (`llms.txt`)**: Point AI tools at [llms.txt](llms.txt) or [llms-full.txt](llms-full.txt).
- **Multimodal Vision Reference**: Attach [assets/social/sigaint-brand-sheet.png](assets/social/sigaint-brand-sheet.png) alongside `ai/system-prompt.md`.

### 5. Interactive Living Showcase
Open the interactive showcase locally (zero build required):
```bash
python3 -m http.server 8080
# Visit http://localhost:8080/showcase/
```

---

## Repository Map

| Directory / File | Purpose |
| :--- | :--- |
| [tokens/](tokens/) | W3C DTCG source-of-truth JSON (`primitives`, 4 themes, `typography`, `layout`) |
| [dist/](dist/) | Compiled CSS bundles (`sigaint-primer.css`, `sigaint-tailwind.css`, `sigaint-daisyui.css`, `sigaint-print.css`) and `tokens.flat.json` |
| [assets/](assets/) | Optically refined SVG & PNG logos, adaptive favicon, 3-pattern engineering suite, OG/hero cards, and `MANIFEST.json` |
| [ai/](ai/) | AI system prompt, token cheatsheet, 5-stack component recipes, and brand voice guide |
| [skills/sigaint-design/SKILL.md](skills/sigaint-design/SKILL.md) | Portable Agent Skill for Antigravity & Open Agent Skills |
| [docs/](docs/) | Human documentation (`00-overview.md` through `09-primer-patterns-and-placement.md` + `CHANGELOG.md`) |
| [cli/](cli/) | Canonical 16-color ANSI palette + Ghostty, Alacritty, Kitty, WezTerm, Tmux, Go Lipgloss, Python Rich themes |
| [diagrams/](diagrams/) | Mermaid.js Dark Obsidian & Light Arctic theme configs + infrastructure examples |
| [showcase/](showcase/) | Zero-build interactive living showcase (4 themes + Dual Density + playground) |
| [scripts/](scripts/) | Token compiler, SVG/PNG asset exporter, `llms-full.txt` builder, and WCAG/integrity validator |

---

## Developer Scripts

```bash
npm run build:tokens   # Compile W3C DTCG JSON -> dist/css/* & dist/json/*
npm run build:assets   # Emit master SVGs, raster PNGs (ImageMagick), & assets/MANIFEST.json
npm run build:llms     # Rebuild llms-full.txt from canonical docs & tokens
npm run validate       # Run WCAG AA/AAA contrast, SVG XML, manifest, CSS, & link checks
npm run build          # Execute the complete build + validation pipeline
```
