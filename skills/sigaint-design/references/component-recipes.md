# Sigaint Design System v3.0 — DaisyUI v5 Component Recipes (Primer Aesthetic)

All Sigaint UIs use **DaisyUI v5** components styled with **GitHub Primer's visual discipline** (`--border: 1px`, `--depth: 0`, `--noise: 0`, Primer calibration layer, `font-mono tabular-nums`, Lucide `1.5px` icons, and **sentence case** everywhere).

---

## Setup Reference (Pick ONE — Never Mix Package & CDN Syntax)

### Option A: Package Build (Vite, Next.js, Astro, Go Templ + Tailwind CLI)
```css
/* src/app.css */
@import "tailwindcss";
@import "./sigaint-daisyui-plugin.css";
/* Includes all 4 themes, @theme fonts, Primer component calibrations, and .sg-* utilities */
```

### Option B: Zero-Build / CDN (HTMX, Static HTML, Prototypes)
```html
<html lang="en" data-theme="sigaint-dark">
  <head>
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <link rel="stylesheet" href="/dist/css/sigaint-daisyui.css" />
  </head>
```

### Option C: Zero-CDN / Air-Gapped Self-Hosted Fonts (Tailwind CLI)
Because `@tailwindcss/cli` does not copy font assets out of `node_modules/`, copy WOFF2 files from `@fontsource-variable/{inter,plus-jakarta-sans,jetbrains-mono}` into `static/fonts/` during build and declare `@font-face` before importing `sigaint-daisyui-plugin.css`:
```css
@font-face {
  font-family: 'Plus Jakarta Sans';
  src: url('/static/fonts/plus-jakarta-sans-latin-wght-normal.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}
@font-face {
  font-family: 'Inter';
  src: url('/static/fonts/inter-latin-wght-normal.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}
@font-face {
  font-family: 'JetBrains Mono';
  src: url('/static/fonts/jetbrains-mono-latin-wght-normal.woff2') format('woff2');
  font-weight: 400 600;
  font-display: swap;
}
@import "tailwindcss";
@import "./sigaint-daisyui-plugin.css";
```

### Option D: Non-Destructive Console Theme Bootstrap & Switcher (Zero FOUC)
Never hand-edit `dist/css/sigaint-daisyui-plugin.css`. Set the initial theme attribute on `<html>` (`sigaint-dark` for consoles, `sigaint-light` for docs/marketing) and run a tiny inline pre-paint script in `<head>`:
```html
<html lang="en" data-theme="sigaint-dark">
  <head>
    <script>
      (function () {
        var valid = ['sigaint-dark', 'sigaint-light', 'sigaint-dark-hc', 'sigaint-light-hc'];
        var saved = localStorage.getItem('sigaint-theme');
        if (saved && valid.indexOf(saved) !== -1) {
          document.documentElement.setAttribute('data-theme', saved);
        }
      })();
    </script>
  </head>
```
- **2-state switcher** (most consoles): Toggle between `sigaint-dark` and `sigaint-light` (persist to `localStorage.setItem('sigaint-theme', next)`).
- **4-state selector** (settings / accessibility menu): Offer `sigaint-dark`, `sigaint-light`, `sigaint-dark-hc`, and `sigaint-light-hc` inside a `<select>` or `.tabs-box` control.

---

## 1. Operational Console Navbar + Sub-Brand Lockup (HTML / HTMX / Go Templ)

```html
<header class="navbar bg-base-100 border-b border-base-300 px-6 min-h-14">
  <div class="navbar-start gap-3">
    <div class="sg-subbrand">
      <img src="/assets/logos/svg/sigaint-mark-dark.svg" alt="Sigaint" width="36" height="23" class="object-contain" />
      <span class="sg-subbrand-divider" aria-hidden="true"></span>
      <span class="sg-heading text-base font-bold">Sarissa</span>
      <span class="badge badge-soft badge-accent badge-sm font-mono tabular-nums">v3.0.0</span>
    </div>
  </div>
  <div class="navbar-end gap-2">
    <span class="badge badge-soft badge-success badge-sm font-mono tabular-nums gap-1.5">
      <span class="status status-success status-xs"></span>
      Fleet synced · 3/3
    </span>
    <button type="button" class="btn btn-primary btn-sm">Deploy policy</button>
  </div>
</header>
```

---

## 2. Titled Table Card — Primer Box + Inline Expandable Row

> **Surface Nesting Rule**: Never nest a bordered `bg-base-100` table inside a padded card (creates double borders). Use a single flush **Primer Box** container (`rounded-box border border-base-300 bg-base-100 overflow-hidden`) with a `.sg-box-bar` header, a full-bleed `<table class="table table-sm">` (calibrated automatically via `--sg-surface-header` — **never** put `bg-base-200` on `<thead>` or table footers), and a `.sg-table-bar` pagination/footer bar underneath.

```html
<section class="rounded-box border border-base-300 bg-base-100 overflow-hidden">
  <!-- Primer Box Header Bar (.sg-box-bar uses 3rd surface token --sg-surface-header) -->
  <div class="sg-box-bar flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-base-300">
    <div class="flex items-center gap-2">
      <h2 class="sg-heading text-sm font-bold">Managed fleet nodes</h2>
      <span class="badge badge-ghost badge-sm font-mono tabular-nums">48</span>
    </div>
    <div class="flex items-center gap-2">
      <button type="button" class="btn btn-sm">Export CSV</button>
      <button type="button" class="btn btn-primary btn-sm">Enroll node</button>
    </div>
  </div>

  <!-- Flush Full-Bleed Table (<thead> calibrated automatically via --sg-surface-header; never add bg-base-200) -->
  <div class="overflow-x-auto">
    <table class="table table-sm">
      <thead class="text-xs">
        <tr>
          <th class="w-8"><span class="sr-only">Expand</span></th>
          <th>Managed host</th>
          <th>Endpoint</th>
          <th>Kernel</th>
          <th>Uptime</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody hx-get="/partials/fleet-rows" hx-trigger="every 15s" hx-swap="innerHTML">
        <tr class="hover:bg-base-200/70">
          <td>
            <button type="button" class="btn btn-ghost btn-xs btn-square" aria-expanded="true" aria-label="Toggle details for edge-syd-01">
              <svg class="w-4 h-4 stroke-[1.5] fill-none stroke-current rotate-90 transition-transform" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </td>
          <td class="font-semibold">edge-syd-01</td>
          <td class="font-mono tabular-nums">198.51.100.42</td>
          <td class="font-mono tabular-nums">6.12.8-lts</td>
          <td class="font-mono tabular-nums">142d 08h 19m</td>
          <td>
            <span class="badge badge-soft badge-success badge-sm gap-1.5">
              <span class="status status-success status-xs"></span> Online
            </span>
          </td>
        </tr>
        <!-- Expanded Inline Detail Row (recessed bg-base-200 well) -->
        <tr class="bg-base-200/75">
          <td colspan="6" class="px-5 py-3">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div><span class="text-base-content/60">WireGuard peer:</span> <code class="font-mono text-accent">10.42.0.1/24</code></div>
              <div><span class="text-base-content/60">GitOps commit:</span> <code class="font-mono tabular-nums">9a4f2c1b</code></div>
              <div><span class="text-base-content/60">Last heartbeat:</span> <span class="font-mono tabular-nums">4s ago</span></div>
            </div>
          </td>
        </tr>
        <tr class="hover:bg-base-200/70">
          <td>
            <button type="button" class="btn btn-ghost btn-xs btn-square" aria-expanded="false" aria-label="Toggle details for app-bne-02">
              <svg class="w-4 h-4 stroke-[1.5] fill-none stroke-current transition-transform" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </td>
          <td class="font-semibold">app-bne-02</td>
          <td class="font-mono tabular-nums">203.0.113.17</td>
          <td class="font-mono tabular-nums">6.12.7-lts</td>
          <td class="font-mono tabular-nums">00d 00h 04m</td>
          <td>
            <span class="badge badge-soft badge-warning badge-sm gap-1.5">
              <span class="status status-warning status-xs"></span> Canary patch
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Table Pagination / Footer Bar (.sg-table-bar uses --sg-surface-header — never bg-base-200) -->
  <div class="sg-table-bar flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-t border-base-300 text-xs">
    <span class="font-mono tabular-nums text-base-content/70">Showing 1–25 of 48</span>
    <div class="join">
      <button type="button" class="btn btn-xs join-item" disabled>Previous</button>
      <button type="button" class="btn btn-xs join-item">Next</button>
    </div>
  </div>
</section>
```

---

## 3. Telemetry KPI Stats Row (`stats` + `tabular-nums`)

```html
<div class="stats stats-vertical lg:stats-horizontal w-full border border-base-300 bg-base-100">
  <div class="stat">
    <div class="stat-title font-mono text-xs">Active nodes</div>
    <div class="stat-value font-mono tabular-nums text-info">48 / 48</div>
    <div class="stat-desc text-success">100% WireGuard mesh converged</div>
  </div>
  <div class="stat">
    <div class="stat-title font-mono text-xs">Blocked 24h</div>
    <div class="stat-value font-mono tabular-nums text-error">8,419</div>
    <div class="stat-desc">Sarissa edge perimeter ruleset</div>
  </div>
  <div class="stat">
    <div class="stat-title font-mono text-xs">P99 latency</div>
    <div class="stat-value font-mono tabular-nums text-accent">3.84ms</div>
    <div class="stat-desc">Sydney and Melbourne POPs</div>
  </div>
</div>
```

---

## 4. Dark-Anchored Linux Terminal / CLI Block (`mockup-code bg-neutral`)

Because `--color-neutral` is `#070A0E` and `--color-neutral-content` is `#E6EDF3` in **both** `sigaint-light` and `sigaint-dark`, `mockup-code bg-neutral text-neutral-content` stays dark-anchored automatically with zero hardcoded colors:

```html
<div class="mockup-code bg-neutral text-neutral-content border border-base-300 text-xs font-mono">
  <pre data-prefix="$"><code>systemctl status sigaint-edge.service --no-pager</code></pre>
  <pre data-prefix="●" class="text-success"><code>active (running) — 198.51.100.42:443 (142d uptime)</code></pre>
  <pre data-prefix=">" class="text-accent"><code>ref: sg-9a4f2c1b · nftables=synced · wg0=up</code></pre>
</div>
```

---

## 5. Consulting Hero with Clean Architectural Grid (Comfortable Density)

```html
<section class="relative overflow-hidden bg-base-200 border-b border-base-300 py-16 px-6 sg-accent-top sg-grid-bg">
  <div class="relative mx-auto max-w-5xl space-y-6">
    <p class="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
      Linux consulting · Software development · Managed services
    </p>
    <h1 class="sg-heading text-4xl font-bold tracking-tight text-base-content">
      Deterministic Linux infrastructure built for continuous uptime.
    </h1>
    <p class="max-w-2xl text-base text-base-content/70">
      Architecture audits, kernel and systemd engineering, bespoke Go/Rust/Python software, and 24/7 managed operations.
    </p>
    <div class="flex flex-wrap gap-3">
      <a href="#contact" class="btn btn-primary btn-md">Schedule architecture review</a>
      <a href="#services" class="btn btn-md">Explore managed services</a>
    </div>
  </div>
</section>
```

---

## 6. Primer-Compliant Form, HTMX `<dialog>` Confirmation & Destructive Modal

> **Primer Rules**: Always pair inputs with `<label for="...">`, keep inputs `bg-base-100 border-base-300`, put modal/drawer footer bars on `.sg-box-bar` (`--sg-surface-header`), never preemptively disable submit buttons, order dialog actions right-aligned (`Cancel` left, `Primary`/`Error` right), and replace `window.confirm()` with native `<dialog class="modal">`.

```html
<!-- Settings Form (left-aligned Save primary action per Primer settings pattern) -->
<form class="card card-border card-sm bg-base-100 max-w-md" novalidate>
  <div class="card-body gap-3">
    <h2 class="card-title sg-heading text-base">Add perimeter allowlist CIDR</h2>
    <fieldset class="fieldset">
      <label for="cidr-field" class="label text-xs font-medium text-base-content/80">IPv4 / IPv6 subnet</label>
      <input id="cidr-field" type="text" class="input input-sm w-full bg-base-100 font-mono" placeholder="203.0.113.0/24" />
      <p class="label text-xs text-base-content/65">Applied across synced Sarissa nodes after nftables dry-run.</p>
    </fieldset>
    <div class="flex items-center gap-2 pt-1">
      <button type="submit" class="btn btn-primary btn-sm">Apply rule</button>
      <button type="button" class="btn btn-sm">Cancel</button>
    </div>
  </div>
</form>

<!-- HTMX Destructive Action wired to native <dialog class="modal"> (no window.confirm) -->
<button
  type="button"
  class="btn btn-error btn-sm"
  hx-delete="/api/keys/prod-deploy-01"
  hx-confirm="Any CI/CD pipeline authenticating with prod-deploy-01 will receive HTTP 401 immediately."
  hx-on::confirm="event.preventDefault(); openConfirmDialog(event.detail);"
>
  Revoke API key
</button>

<dialog id="confirm-modal" class="modal">
  <div class="modal-box bg-base-100 border border-base-300 p-0 overflow-hidden">
    <div class="p-5 space-y-2">
      <h3 id="confirm-title" class="sg-heading text-lg font-bold">Revoke API key "prod-deploy-01"?</h3>
      <p id="confirm-body" class="text-sm text-base-content/75"></p>
    </div>
    <div class="modal-action m-0 px-5 py-3 sg-box-bar border-t border-base-300">
      <form method="dialog" class="flex gap-2">
        <button class="btn btn-sm">Cancel</button>
        <button type="button" id="confirm-accept" class="btn btn-error btn-sm">Revoke API key</button>
      </form>
    </div>
  </div>
  <form method="dialog" class="modal-backdrop"><button>close</button></form>
</dialog>

<script>
  function openConfirmDialog(detail) {
    const dlg = document.getElementById('confirm-modal');
    document.getElementById('confirm-body').textContent = detail.question;
    const ok = document.getElementById('confirm-accept');
    ok.onclick = () => { dlg.close(); detail.issueRequest(true); };
    dlg.showModal();
  }
</script>
```

---

## 6B. Collapsible `SplitPageLayout` Rail (`w-64 ↔ w-16`) + Fluid `PageHeader` (`width="full"`)

Matches GitHub Primer's full-bleed `SplitPageLayout`: both `PageHeader` and `<main>` default to `w-full` flush with the sidebar divider (`px-4 sm:px-6 lg:px-8`), never capped with a hardcoded `max-w-7xl mx-auto`. Inside `<main>`, apply `max-w-3xl` or `max-w-5xl` **locally** only on narrow settings forms or long-form reading sections.

Active `.menu-active` / `[aria-current="page"]` renders authentic GitHub Primer `NavList` geometry: a calm `~8%` neutral row fill on `<a>` plus a detached `4px × 24px` Arctic Blue vertical pill at `left: -8px` on the parent `<li>::before` (zero curved corner stripes and zero `.tooltip` collision on collapsed `w-16` icon links; keep at least `12px` / `p-3` horizontal gutter on the sidebar container):

```html
<div class="drawer lg:drawer-open min-h-screen bg-base-200">
  <input id="nav-drawer" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content flex flex-col min-w-0">
    <!-- PageHeader: 1 per view; full-width flush to sidebar in SplitPageLayout (Primer width="full") -->
    <div class="border-b border-base-300 bg-base-100 px-4 sm:px-6 lg:px-8 pt-5">
      <div class="w-full space-y-3">
        <div class="breadcrumbs text-xs p-0">
          <ul>
            <li><a href="#">Sigaint</a></li>
            <li><a href="#">Managed fleets</a></li>
            <li class="font-mono text-base-content">au-east-prod</li>
          </ul>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <h1 class="sg-heading text-2xl font-bold">Managed fleet nodes</h1>
            <span class="badge badge-soft badge-success badge-sm font-mono tabular-nums">48 online</span>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-sm">Export CSV</button>
            <button type="button" class="btn btn-primary btn-sm">Provision node</button>
          </div>
        </div>
        <div role="tablist" class="tabs tabs-border -mb-px">
          <a role="tab" class="tab tab-active">Nodes</a>
          <a role="tab" class="tab">Policies</a>
          <a role="tab" class="tab">Audit log</a>
        </div>
      </div>
    </div>
    <!-- Fluid Primer workspace: full width for tables/logs/Bento; wrap narrow forms locally in max-w-3xl / max-w-5xl -->
    <main class="w-full flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <!-- Toolbar + Titled Table Card / Bento / Blankslate -->
    </main>
  </div>

  <!-- Sidebar Rail: toggle w-64 <-> w-16. IMPORTANT: keep overflow-visible and px-3 (>= 12px) on both <aside> and inner rail wrapper so the detached left: -8px Primer pill is never clipped -->
  <aside class="drawer-side z-30 overflow-visible">
    <label for="nav-drawer" aria-label="Close navigation" class="drawer-overlay"></label>
    <div class="w-64 min-h-full bg-base-100 border-r border-base-300 px-3 py-3 overflow-visible flex flex-col justify-between">
      <ul class="menu menu-sm w-full gap-0.5 p-0">
        <li class="menu-title font-mono text-[11px] uppercase tracking-wider">Operations</li>
        <li>
          <a class="menu-active" aria-current="page" data-tip="Fleet nodes">
            <svg class="w-4 h-4 stroke-[1.5] fill-none stroke-current" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>
            <span class="flex-1">Fleet nodes</span>
            <span class="badge badge-ghost badge-xs font-mono tabular-nums">48</span>
          </a>
        </li>
        <li>
          <a data-tip="Sarissa policies">
            <svg class="w-4 h-4 stroke-[1.5] fill-none stroke-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span class="flex-1">Sarissa policies</span>
          </a>
        </li>
      </ul>
      <!-- Collapsed w-16 icon rail: keep overflow-visible and px-3 (12px) so left: -8px pill & tooltip-right are never clipped:
           <a class="menu-active tooltip tooltip-right justify-center" data-tip="Fleet nodes">...</a> -->
    </div>
  </aside>
</div>
```

---

## 6C. Primer Empty State (`Blankslate`) & Loading State (`skeleton`)

```html
<!-- Blankslate Empty State -->
<div class="rounded-box border border-base-300 bg-base-100 py-12 px-6 text-center space-y-3">
  <svg class="w-6 h-6 mx-auto text-base-content/50 stroke-[1.5] fill-none stroke-current" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/>
  </svg>
  <h2 class="sg-heading text-lg font-bold">No managed nodes match this filter</h2>
  <p class="text-sm text-base-content/70 max-w-md mx-auto">
    No Linux hosts in <code class="font-mono">au-east-prod</code> match the active status filter. Reset filters or enroll a new host.
  </p>
  <div class="flex justify-center gap-2 pt-1">
    <button type="button" class="btn btn-primary btn-sm">Enroll node</button>
    <button type="button" class="btn btn-ghost btn-sm">Reset filters</button>
  </div>
</div>

<!-- Skeleton Loading Placeholder (matches table row geometry to prevent CLS) -->
<div class="rounded-box border border-base-300 bg-base-100 p-4 space-y-3" aria-busy="true" aria-label="Loading fleet nodes">
  <div class="skeleton h-4 w-48"></div>
  <div class="skeleton h-9 w-full"></div>
  <div class="skeleton h-9 w-full"></div>
  <div class="skeleton h-9 w-full"></div>
</div>
```

---

## 6D. Console Primitives: Segmented `.tabs-box`, Slide-Over `drawer-end`, `⌘K` Palette, Bulk Bar & Toast Stack

### Segmented Mode Switcher (`.tabs-box` — NEVER use `join` + `btn-primary` for toggles)
```html
<div role="tablist" class="tabs tabs-box tabs-sm">
  <input type="radio" name="editor_mode" role="tab" class="tab" aria-label="Form" checked />
  <input type="radio" name="editor_mode" role="tab" class="tab font-mono" aria-label="YAML" />
  <input type="radio" name="editor_mode" role="tab" class="tab font-mono" aria-label="Diff" />
</div>
```

### Slide-Over Inspection Drawer (`drawer-end` — non-blocking logs / YAML / node detail)
```html
<div class="drawer drawer-end">
  <input id="inspect-drawer" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content">
    <label for="inspect-drawer" class="btn btn-sm">Inspect node</label>
  </div>
  <div class="drawer-side z-40">
    <label for="inspect-drawer" aria-label="Close inspector" class="drawer-overlay"></label>
    <div class="w-full max-w-lg min-h-full bg-base-100 border-l border-base-300 flex flex-col">
      <div class="flex items-center justify-between px-5 py-3.5 border-b border-base-300">
        <div class="flex items-center gap-2">
          <h2 class="sg-heading text-base font-bold font-mono">edge-syd-01</h2>
          <span class="badge badge-soft badge-success badge-xs">Online</span>
        </div>
        <label for="inspect-drawer" class="btn btn-ghost btn-xs btn-square" aria-label="Close">
          <svg class="w-4 h-4 stroke-[1.5] fill-none stroke-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </label>
      </div>
      <div class="p-5 flex-1 overflow-y-auto space-y-4">
        <div class="rounded-box bg-base-200 border border-base-300 p-3 text-xs font-mono tabular-nums">
          IPv4: 198.51.100.42 · Kernel: 6.12.8-lts · Uptime: 142d 08h 19m
        </div>
      </div>
      <div class="sg-box-bar px-5 py-3 border-t border-base-300 flex justify-end gap-2">
        <label for="inspect-drawer" class="btn btn-sm">Close</label>
        <button type="button" class="btn btn-primary btn-sm">Sync policy</button>
      </div>
    </div>
  </div>
</div>
```

### Command Palette (`⌘K` Modal), Floating Bulk-Action Bar & `alert-soft` Toast Stack
```html
<!-- Command Palette (⌘K) -->
<dialog id="cmd-palette" class="modal modal-top sm:modal-middle">
  <div class="modal-box max-w-lg bg-base-100 border border-base-300 p-0 overflow-hidden shadow-lg">
    <div class="flex items-center gap-2 px-4 py-3 border-b border-base-300">
      <input type="search" aria-label="Jump to host, policy, or action" class="input input-sm input-ghost w-full px-0 focus:outline-none" placeholder="Jump to host, policy, or command..." />
      <kbd class="kbd kbd-xs">Esc</kbd>
    </div>
    <ul class="menu menu-sm w-full p-2 max-h-72 overflow-y-auto">
      <li class="menu-title font-mono text-[11px] uppercase">Managed hosts</li>
      <li><a class="justify-between"><span class="font-mono">edge-syd-01</span><span class="badge badge-soft badge-success badge-xs">Online</span></a></li>
      <li><a class="justify-between"><span class="font-mono">app-bne-02</span><span class="badge badge-soft badge-warning badge-xs">Canary</span></a></li>
    </ul>
  </div>
  <form method="dialog" class="modal-backdrop"><button>close</button></form>
</dialog>

<!-- Floating Bulk-Action Bar (shown when >= 1 table row selected) -->
<div class="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 rounded-box bg-base-100 border border-base-300 shadow-lg px-4 py-2.5">
  <span class="text-xs font-mono tabular-nums font-semibold">3 nodes selected</span>
  <span class="h-4 w-px bg-base-300" aria-hidden="true"></span>
  <button type="button" class="btn btn-xs">Drain</button>
  <button type="button" class="btn btn-primary btn-xs">Apply canary</button>
  <button type="button" class="btn btn-ghost btn-xs">Clear</button>
</div>

<!-- Ephemeral Toast Stack (low-stakes confirmations only — never critical errors) -->
<div class="toast toast-end toast-bottom z-50 gap-2">
  <div role="status" class="alert alert-soft alert-success border border-base-300 py-2 px-4 text-xs shadow-lg">
    <span>Policy synced to 3/3 nodes.</span>
  </div>
</div>
```

---

## 7. Perimeter Block / Error Page (Strict-CSP Inline Variant)

Works under strict edge CSPs (`default-src 'none'; style-src 'unsafe-inline'; img-src data:`) with zero external image or font requests by using `.sg-grid-bg` (inline `data:image/svg+xml`) and an inline `<svg>` mark:

```html
<main class="min-h-screen grid place-items-center p-6 bg-base-200 sg-grid-bg">
  <section class="card card-border bg-base-100 max-w-md w-full sg-accent-top">
    <div class="card-body items-center text-center gap-3">
      <!-- Inline monochrome mark (substitute your product's own monochrome SVG mark if white-labeling) -->
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 76" width="48" height="30" class="text-base-content" fill="currentColor" aria-hidden="true">
        <g transform="scale(0.12 0.11956)"><path fill-rule="evenodd" d="M978.38,277.21H697.56C678.72,185.41,597.29,116.15,500,116.15S321.29,185.41,302.45,277.21H117.94C205.52,154.86,346.48,81.21,500,81.21c123.62,0,239.08,47.79,325.10,130.28h109.14C830.90,79.07,672.20,0,500,0C292.56,0,104.63,114.66,9.57,299.22L0,317.81l21.62,40.61h280.83C321.29,450.22,402.71,519.48,500,519.48s178.72-69.25,197.56-161.06h184.50C794.48,480.77,653.52,554.42,500,554.42c-123.62,0-239.08-47.79-325.10-130.28H65.76C169.10,556.56,327.80,635.63,500,635.63c207.45,0,395.37-114.66,490.43-299.22l9.57-18.59L978.38,277.21Z M500,438.27c-66.42,0-120.45-54.03-120.45-120.45S433.58,197.36,500,197.36s120.46,54.04,120.46,120.45S566.42,438.27,500,438.27Z"/></g>
      </svg>
      <span class="badge badge-soft badge-error font-mono">HTTP 403</span>
      <h1 class="sg-heading text-2xl font-bold">Request blocked</h1>
      <p class="text-sm text-base-content/70">Blocked by the managed edge security perimeter.</p>
      <div class="w-full rounded-box bg-neutral text-neutral-content border border-base-300 py-2.5 px-3 font-mono text-xs tabular-nums">
        Reference ID: <span class="text-accent">sg-9a4f2c1b</span>
      </div>
    </div>
  </section>
</main>
```

---

## 8. React / TypeScript, Vue 3, Svelte 5 & Web Components

```tsx
import React from 'react';

type StatusTone = 'success' | 'warning' | 'error' | 'accent' | 'info' | 'neutral';

export function StatusPill({
  tone = 'neutral',
  dot = false,
  mono = false,
  children,
}: {
  tone?: StatusTone;
  dot?: boolean;
  mono?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span className={`badge badge-soft badge-${tone} badge-sm gap-1.5 ${mono ? 'font-mono tabular-nums' : ''}`}>
      {dot && <span className={`status status-${tone} status-xs`} />}
      {children}
    </span>
  );
}
```
