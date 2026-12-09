# 06 — DaisyUI v5 Component Specifications (Primer Aesthetic)

Sigaint uses **DaisyUI v5** (on Tailwind CSS v4) as its primary component framework, tuned via `dist/css/sigaint-daisyui-plugin.css` (Package builds) and `dist/css/sigaint-daisyui.css` (CDN / static runtime) to embody **GitHub Primer's calm, flat engineering aesthetic**:

- `--border: 1px` — crisp Primer hairline borders on every control and surface
- `--depth: 0` & `--noise: 0` — strictly flat modern controls with zero 3D bevels or grain
- `--radius-field: 0.375rem` (`6px`) & `--radius-box: 0.5rem` (`8px`) — sharp architectural geometry
- `--color-neutral: #070A0E` — dark-anchored terminal/code blocks across **both** Light and Dark themes

---

## 1. Buttons (`btn`)

| Variant | DaisyUI v5 Classes | Primer Role | When to Use |
| :--- | :--- | :--- | :--- |
| **Primary CTA** | `btn btn-primary btn-sm` *(or `btn-md`)* | Arctic Blue emphasis action | Single most important action per view/modal |
| **Default / Secondary** | `btn btn-sm` | Primer bordered neutral button | Standard toolbar actions, cancel actions |
| **Danger / Destructive** | `btn btn-error btn-sm` | Crimson destructive action | Irreversible actions (`Revoke Key`, `Terminate Node`) |
| **Ghost / Invisible** | `btn btn-ghost btn-sm` | Primer invisible icon/action button | Dense table row actions, modal close buttons |
| **Soft Secondary** | `btn btn-soft btn-primary btn-sm` | Subtle tinted action | Secondary highlighted action without competing with primary CTA |

- **Dual Density**: Use `btn-sm` (`32px`) in operational consoles and `btn-md` (`40px`) on public consulting pages.

---

## 2. Soft Semantic Status Pills (`badge badge-soft` + `status`)

Sigaint uses DaisyUI v5's `badge-soft` modifier (tinted fill + crisp semantic ink) paired with `status` indicator dots for calm, legible telemetry badges:

| DaisyUI v5 Classes | Meaning | Example Copy |
| :--- | :--- | :--- |
| `badge badge-soft badge-success badge-sm` | Healthy, online, passing | `Online`, `200 OK`, `Synced` |
| `badge badge-soft badge-primary badge-sm` | Active selection / primary tag | `Active`, `Primary` |
| `badge badge-soft badge-accent badge-sm font-mono` | Telemetry, version, trusted proxy | `v3.0.0`, `trusted_proxy` |
| `badge badge-soft badge-warning badge-sm` | Degraded, canary, stale | `Canary`, `Dry-Run`, `Stale` |
| `badge badge-soft badge-error badge-sm` | Offline, blocked, critical | `Offline`, `HTTP 403` |
| `badge badge-soft badge-neutral badge-sm font-mono` | Neutral metadata | `linux-x86_64`, `6.12.8-lts` |

Pair with live status dots: `<span class="status status-success status-xs"></span>`.

---

## 3. Cards & Primer Boxes (`card card-border`)

- **Standard Primer Card**: `card card-border card-sm bg-base-100 border-base-300` on a `bg-base-200` page canvas (crisp white `#FFFFFF` cards on `#F6F8FA` in Light; elevated `#131920` cards on `#0B0F14` in Dark; use `card-md` for comfortable marketing density).
- **Featured / Console Card**: Add `.sg-accent-top` for the razor-sharp `2px` Arctic Blue → Ice Cyan top hairline (max 1–2 per viewport).
- **Never** rely on heavy drop shadows for resting cards; reserve `shadow-lg` exclusively for floating `modal-box` and `dropdown-content`.

---

## 4. Data Tables (`table`)

Wrap tables in `overflow-x-auto rounded-box border border-base-300 bg-base-100`:
- Use `table table-sm` for operational consoles and `table table-md` for documentation/marketing tables.
- Do **not** add `bg-base-200` to `<thead>` or table footers: `sigaint-daisyui-components.css` automatically styles `.table thead` and `.table tfoot` using the 3rd surface step `--sg-surface-header` (`#1C242E` dark / `#131920` dark-hc / `#FAFBFD` light / `#FFFFFF` light-hc) with `1px` `border-base-300` dividers and semibold muted ink. Use `.sg-box-bar` / `.sg-table-bar` for card headers and table pagination footers.
- Apply `font-mono tabular-nums` to every IP address, CIDR, kernel version, uptime, and metric cell.

---

## 5. Dark-Anchored Terminal & CLI Blocks (`mockup-code`)

Use `mockup-code bg-neutral text-neutral-content border border-base-300 text-xs font-mono`. Because `--color-neutral` is mapped to `#070A0E` and `--color-neutral-content` to `#E6EDF3` across both Light and Dark themes, terminals stay dark-anchored automatically without hardcoding hex values.

---

## 6. Forms (`fieldset`, `input`), Alerts (`alert-soft`) & Modals (`modal`)

- **Forms**: Group inputs in `<fieldset class="fieldset">` with `<legend class="fieldset-legend">`, `<input class="input input-sm w-full" />`, and `<p class="label">` helper text.
- **Contextual Banners**: Use `alert alert-soft alert-info`, `alert-success`, `alert-warning`, or `alert-error` paired with a `16px` Lucide icon (`stroke-width="1.5"`).
- **KPI Stats**: Use `stats border border-base-300 bg-base-100` with `stat-value font-mono tabular-nums`.
- **Dialogs**: Use native `<dialog class="modal">` with `modal-box border border-base-300`, `modal-action`, and `modal-backdrop`.

See [ai/component-recipes.md](../ai/component-recipes.md) for complete copy-pasteable DaisyUI v5 markup across HTML/HTMX/Templ, React/TS, Vue, and Svelte.
