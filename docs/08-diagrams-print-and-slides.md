# 08 — Mermaid Diagrams, Print PDFs & Slides

Consulting engagements and managed services rely heavily on clear architecture diagrams, client proposals/SOWs, and executive presentations. Sigaint v3.0 provides turnkey presets for all three.

---

## 1. Architecture Diagrams (Mermaid.js)

Official presets live in `diagrams/`:
- **Dark Obsidian** (web docs, consoles, dark slides): [diagrams/mermaid-dark.json](../diagrams/mermaid-dark.json)
- **Light Arctic** (client proposals, SOWs, print PDFs): [diagrams/mermaid-light.json](../diagrams/mermaid-light.json)
- **Reference Infrastructure Examples**: [diagrams/mermaid-examples.md](../diagrams/mermaid-examples.md)

### Diagram Craft Rules
- Always quote Mermaid node labels containing parentheses, slashes, or colons (e.g., `Edge["Caddy Reverse Proxy (TLS 1.3)"]`).
- Use `flowchart LR` for network/packet flows and `flowchart TD` for layered software stacks.
- Limit diagrams to **≤ 12 nodes per view**; group clusters cleanly inside `subgraph` boundaries.
- Export vector `.svg` via `mmdc` for print/PDF crispness.

---

## 2. Client Proposals, SOWs & Print (`@media print`)

Include [dist/css/sigaint-print.css](../dist/css/sigaint-print.css) on any HTML-to-PDF report or web document:
```html
<link rel="stylesheet" href="dist/css/sigaint-primer.css" />
<link rel="stylesheet" href="dist/css/sigaint-print.css" media="print" />
```

What `sigaint-print.css` enforces automatically:
- Forces pure white paper canvas (`#FFFFFF`) and high-contrast ink (`#05080D`) even if the user viewed the document in Dark Obsidian mode.
- Switches code/terminal blocks to clean recessed light gray (`#F6F8FA`) with crisp 1px slate borders to avoid toner-heavy black ink rectangles.
- Hides interactive web chrome (`nav`, buttons, `.no-print`).
- Prevents awkward page splits inside cards, tables, banners, and code blocks (`break-inside: avoid`).
- Appends full monospace URLs after external hyperlinks for paper readers.
- Always swap logos to **Monochrome Light** ([sigaint-horizontal-light.svg](../assets/logos/svg/sigaint-horizontal-light.svg)) on print covers and running headers.

---

## 3. Slide Deck Guidelines (16:9 Presentations)

| Slide Type | Background | Typography & Layout |
| :--- | :--- | :--- |
| **Title / Section Cover** | [sigaint-hero-bg-dark.png](../assets/social/sigaint-hero-bg-dark.png) (`#0B0F14` Obsidian + subtle Blueprint & Signal Arcs) | Accent-Iris or Monochrome White horizontal lockup top-left; Display title `44–52pt`; Ice Cyan monospace kicker `14pt` |
| **Technical / Diagram Slide** | Dark Obsidian `#0B0F14` or Clean Light `#FFFFFF` (consistent per deck) | 1px bordered `#131920` / `#F6F8FA` cards; `JetBrains Mono` for CLI/configs; Mermaid SVGs rendered with matching theme |
| **Running Footer** | Subtle 1px hairline border (`#27313E` dark / `#D0D9E2` light) | Monochrome S-Eye mark (`24px` wide) bottom-left, document title center-left, tabular slide number (`01`, `02`) bottom-right |
| **Executive Summary / Metrics** | 3-column stat grid with `tabular-nums` large figures (`36–48pt`) | Arctic Blue for primary KPI, Emerald for SLA/uptime, Ice Cyan for throughput/edge telemetry |
