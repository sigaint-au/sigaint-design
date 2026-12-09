# 00 — Overview & Design Philosophy

**Sigaint Design System v3.0** unifies Sigaint's brand identity across **Linux consulting**, **custom software development**, and **managed services**. It combines **GitHub Primer's visual principles and aesthetic** (flat architectural surfaces, 1px hairline borders, 4px grid, calm contrast) with **DaisyUI v5** (Tailwind CSS v4) as the primary component framework.

![Sigaint Brand Reference Sheet](../assets/social/sigaint-brand-sheet.png)

---

## Three Design Pillars

1. **Deterministic Precision**: Crisp 1px hairline borders, a strict 4px spatial grid, `tabular-nums` monospace data alignment, and zero decorative bloat. Interfaces behave predictably during live telemetry updates.
2. **Calm Engineering Authority**: Balanced **Arctic Blue & Obsidian** surfaces engineered for long operational sessions without eye strain, avoiding loud cybersecurity clichés.
3. **Dual-Audience Clarity (Humans + AI)**: Every rule is backed by machine-readable W3C DTCG tokens, Primer CSS variables, `assets/MANIFEST.json`, and concise AI prompt packs (`llms.txt`, `ai/system-prompt.md`, `skills/sigaint-design/SKILL.md`).

---

## 60 / 30 / 10 Visual Balance

| Share | Role | Primer Tokens |
| :--- | :--- | :--- |
| **60%** | Primary Canvas | `--bgColor-default` (`#0B0F14` Dark / `#FFFFFF` Light) |
| **30%** | Cards, Chrome, Dividers & Slate Ink | `--bgColor-muted`, `--bgColor-inset`, `--borderColor-default`, `--fgColor-muted` |
| **10%** | Interactive Actions & Telemetry Signals | `--fgColor-accent` / `--bgColor-accent-emphasis` (Arctic Blue), `--sigaint-fgColor-signal` (Ice Cyan), and semantic statuses |

---

## Dual-Posture Theming (DaisyUI v5 `data-theme`)

Sigaint ships 4 WCAG-verified DaisyUI v5 themes (`sigaint-dark`, `sigaint-light`, `sigaint-dark-hc`, `sigaint-light-hc`) compiled from the same W3C DTCG tokens as our Primer CSS variables:

- **Consoles, Operational Dashboards, Heroes**: Flagship Dark Obsidian (`data-theme="sigaint-dark"`).
- **Public Consulting Sites, Documentation, Blogs**: Crisp Light (`data-theme="sigaint-light"`, or automatic OS switching via `dist/css/sigaint-daisyui-plugin.css`).
- **Accessibility Modes**: Both `sigaint-light-hc` and `sigaint-dark-hc` (OLED `#030508`) achieve WCAG AAA contrast on primary text and brand accents.

---

## Documentation Index

- [01 — Brand Identity, Logos & Sub-Brands](01-brand-identity.md)
- [02 — Color System (Arctic Blue & Obsidian)](02-color-system.md)
- [03 — Typography & Tabular Numerals](03-typography.md)
- [04 — Spacing, Dual Density, Layout & Icons](04-spacing-layout-elevation.md)
- [05 — Brand Patterns & Imagery](05-patterns-and-imagery.md)
- [06 — Primer Component Specifications](06-components.md)
- [07 — Linux CLI & Terminal Themes](07-cli-and-terminal.md)
- [08 — Mermaid Diagrams, Print PDFs & Slides](08-diagrams-print-and-slides.md)
- [09 — Primer UI Patterns: Layouts, Actions, Formatting & Placement](09-primer-patterns-and-placement.md)
- [Changelog & Migration Guide (v2.1 → v3.0)](CHANGELOG.md)
