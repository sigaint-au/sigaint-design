# 04 — Spacing, Dual Density, Layout & Icons

---

## 4px Spatial Grid

All layout gaps, padding, and sizing follow GitHub Primer's **4px base grid** (`--base-size-4` through `--base-size-128`):
- Micro spacing: `4px` (`--base-size-4`), `8px` (`--base-size-8`), `12px` (`--base-size-12`)
- Component padding: `16px` (`--base-size-16`), `24px` (`--base-size-24`)
- Section rhythm: `32px`, `48px`, `64px`, `96px`

---

## Dual Density Architecture

Sigaint bridges dense infrastructure consoles and spacious consulting websites using a single attribute (`data-density`):

| Token | `data-density="compact"` *(Consoles, Tools, Tables)* | `data-density="comfortable"` *(Consulting & Marketing)* |
| :--- | :--- | :--- |
| `--sigaint-density-pad-card` | `16px` (`1rem`) | `24px` (`1.5rem`) |
| `--sigaint-density-pad-section` | `32px` (`2rem`) | `64px` (`4rem`) |
| `--sigaint-density-gap-stack` | `12px` (`0.75rem`) | `20px` (`1.25rem`) |
| `--sigaint-density-control-height` | `32px` (`2rem`, Primer medium) | `40px` (`2.5rem`, Primer large) |
| `--sigaint-density-table-cell-y` | `8px` | `12px` |
| `--sigaint-density-body-size` | `14px` (`0.875rem`) | `16px` (`1rem`) |

You can scope `data-density` on `<html>` or on any individual `<section>`.

---

## Primer Container Widths (`containerWidth`)

Sigaint adopts GitHub Primer's explicit container width scale rather than hardcoding a single workspace `max-width`:

| Token | Value | Tailwind Class | Primer `containerWidth` | Approved Use |
| :--- | :--- | :--- | :--- | :--- |
| `--container-sm` | `640px` | `max-w-xl` | — | Narrow auth cards, dialogs, focused single-column flows |
| `--container-md` | `768px` | `max-w-3xl` | `medium` | Focused wizards, single-column settings forms, narrow reading views |
| `--container-lg` | `1012px` | `max-w-5xl` | `large` | Documentation, editorial prose, standard settings `PageLayout` |
| `--container-xl` | `1280px` | `max-w-7xl` | `xlarge` | Public consulting/marketing pages & bounded overview `PageLayout` |
| `--container-full` | `100%` | `w-full` *(no `max-w`)* | `full` | **`SplitPageLayout` default**, operational consoles, fleet tables, log viewers, wide dashboards |

**Primer Fluid Workspace Rule**: Never hardcode `max-w-7xl mx-auto` around a `SplitPageLayout` right pane or its `PageHeader`. Let the shell span `100%` width with consistent responsive gutters (`px-4 sm:px-6 lg:px-8`), and constrain readable prose (`max-w-2xl` / `max-w-prose`) or narrow settings forms (`max-w-3xl` / `max-w-5xl`) **locally** inside `<main>`.

---

## Architectural Radii & 1px Hairlines

| Token | Value | Use For |
| :--- | :--- | :--- |
| `--borderRadius-small` | `4px` | Inline code chips, compact tags |
| `--borderRadius-medium` | `6px` | Buttons, inputs, selects, tabs (Primer default) |
| `--borderRadius-large` | `8px` | Cards, Primer boxes, banners, terminal blocks, tables |
| `--borderRadius-xlarge` | `12px` | Modals, dialogs, hero panels, feature showcases |
| `--borderRadius-full` | `9999px` | Soft semantic status pills, avatars |

**Border & Elevation Rule**: Establish hierarchy with **1px solid borders** (`var(--borderColor-default)`) and surface stepping (`default → muted → emphasis-subtle`), not heavy drop shadows. Reserve `--shadow-floating-medium` and `--shadow-floating-large` strictly for floating dropdowns, popovers, and dialogs.

---

## Standard Iconography: Lucide Icons (`1.5px` Stroke)

Sigaint standardizes exclusively on **[Lucide Icons](https://lucide.dev/)** for UI, DevOps, Linux, and infrastructure metaphors (`server`, `terminal`, `shield-check`, `cpu`, `network`, `hard-drive`, `git-branch`, `activity`, `lock`).

- **Stroke Width**: Always `1.5px` (`stroke-linecap="round"`, `stroke-linejoin="round"`).
- **Sizes**:
  - `16px` (`--icon-size-small` / `.sg-icon`): Inside buttons, pills, table rows, inline text.
  - `20px` (`--icon-size-medium` / `.sg-icon-md`): Sidebar navigation, section headers, banners.
  - `24px` (`--icon-size-large` / `.sg-icon-lg`): Feature cards, empty states (Blankslates).
- **Color**: Inherit `currentColor` (`--fgColor-muted` for passive chrome, `--fgColor-accent` or semantic tokens for active/status icons).
