#!/usr/bin/env node
/**
 * Sigaint Design System v3.0 — Design Token Compiler
 * Compiles W3C DTCG JSON files in tokens/ into:
 *   - dist/css/primitives.css
 *   - dist/css/themes/{light,dark,light-high-contrast,dark-high-contrast}.css
 *   - dist/css/sigaint-primer.css (unified bundle + Primer-aligned components)
 *   - dist/css/sigaint-tailwind.css (Tailwind CSS v4 @theme bridge)
 *   - dist/css/sigaint-daisyui.css (DaisyUI v5 theme bridge)
 *   - dist/css/sigaint-print.css (@media print proposal/SOW rules)
 *   - dist/json/tokens.flat.json (resolved JSON for AI & scripts)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TOKENS_DIR = path.join(ROOT, 'tokens');
const DIST_CSS = path.join(ROOT, 'dist', 'css');
const DIST_THEMES = path.join(DIST_CSS, 'themes');
const DIST_JSON = path.join(ROOT, 'dist', 'json');

fs.mkdirSync(DIST_THEMES, { recursive: true });
fs.mkdirSync(DIST_JSON, { recursive: true });

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(TOKENS_DIR, relPath), 'utf8'));
}

function flattenTokens(obj, prefix = [], out = {}) {
  for (const [key, val] of Object.entries(obj)) {
    if (key.startsWith('$')) continue;
    if (val && typeof val === 'object' && '$value' in val) {
      out[[...prefix, key].join('.')] = {
        value: val.$value,
        type: val.$type || 'unknown',
        description: val.$description || ''
      };
    } else if (val && typeof val === 'object') {
      flattenTokens(val, [...prefix, key], out);
    }
  }
  return out;
}

function resolveValue(raw, lookup, seen = new Set()) {
  if (typeof raw !== 'string') return String(raw);
  return raw.replace(/\{([^}]+)\}/g, (_, ref) => {
    if (seen.has(ref)) {
      throw new Error(`Circular token reference detected: ${ref}`);
    }
    const target = lookup[ref];
    if (!target) {
      throw new Error(`Unresolved token reference: {${ref}}`);
    }
    const nextSeen = new Set(seen);
    nextSeen.add(ref);
    return resolveValue(target.value, lookup, nextSeen);
  });
}

function toCssVarName(tokenKey) {
  // Convert dotted DTCG path into GitHub Primer CSS custom property naming
  // e.g. bgColor.default -> --bgColor-default
  //      base.color.arctic.7 -> --base-color-arctic-7
  //      sigaint.fgColor-signal -> --sigaint-fgColor-signal
  return `--${tokenKey.replace(/\./g, '-')}`;
}

function formatCssVars(flatMap, resolvedMap, indent = '  ') {
  return Object.keys(flatMap)
    .map((key) => `${indent}${toCssVarName(key)}: ${resolvedMap[key]};`)
    .join('\n');
}

// 1. Load primitives, typography, layout
const primitivesRaw = readJson('primitives.tokens.json');
const typographyRaw = readJson('typography.tokens.json');
const layoutRaw = readJson('layout.tokens.json');

const baseFlat = {
  ...flattenTokens(primitivesRaw),
  ...flattenTokens(typographyRaw),
  ...flattenTokens(layoutRaw)
};

const baseResolved = {};
for (const [k, meta] of Object.entries(baseFlat)) {
  baseResolved[k] = resolveValue(meta.value, baseFlat);
}

const BANNER = `/* ==========================================================================
 * Sigaint Design System v3.0 — Generated File (DO NOT EDIT DIRECTLY)
 * Source: tokens/*.tokens.json | Build: npm run build:tokens
 * Architecture: GitHub Primer Functional Tokens (Arctic Blue & Obsidian)
 * ========================================================================== */\n\n`;

// 2. Write dist/css/primitives.css
const densityCss = `
/* Dual Density Modes — Primer Compact (Consoles/Tools) vs Comfortable (Marketing/Docs) */
:root,
[data-density="compact"] {
  --sigaint-density-pad-card: var(--base-size-16);
  --sigaint-density-pad-section: var(--base-size-32);
  --sigaint-density-gap-stack: var(--base-size-12);
  --sigaint-density-control-height: var(--control-medium-size);
  --sigaint-density-table-cell-y: var(--base-size-8);
  --sigaint-density-table-cell-x: var(--base-size-12);
  --sigaint-density-body-size: var(--text-body-size-medium);
}

[data-density="comfortable"] {
  --sigaint-density-pad-card: var(--base-size-24);
  --sigaint-density-pad-section: var(--base-size-64);
  --sigaint-density-gap-stack: var(--base-size-20);
  --sigaint-density-control-height: var(--control-large-size);
  --sigaint-density-table-cell-y: var(--base-size-12);
  --sigaint-density-table-cell-x: var(--base-size-16);
  --sigaint-density-body-size: var(--text-body-size-large);
}
`;

const primitivesCss =
  BANNER +
  `:root {\n${formatCssVars(baseFlat, baseResolved)}\n}\n` +
  densityCss;

fs.writeFileSync(path.join(DIST_CSS, 'primitives.css'), primitivesCss, 'utf8');

// 3. Load and compile all 4 themes
const THEME_CONFIGS = [
  {
    id: 'light',
    file: 'themes/light.tokens.json',
    colorScheme: 'light',
    selector: `:root,\n[data-color-mode="light"][data-light-theme="light"],\n[data-color-mode="light"]:not([data-light-theme]),\n[data-color-mode="auto"][data-light-theme="light"],\n[data-color-mode="auto"]:not([data-light-theme])`
  },
  {
    id: 'light-high-contrast',
    file: 'themes/light-high-contrast.tokens.json',
    colorScheme: 'light',
    selector: `[data-color-mode="light"][data-light-theme="light_high_contrast"],\n[data-color-mode="auto"][data-light-theme="light_high_contrast"]`
  },
  {
    id: 'dark',
    file: 'themes/dark.tokens.json',
    colorScheme: 'dark',
    selector: `[data-color-mode="dark"][data-dark-theme="dark"],\n[data-color-mode="dark"]:not([data-dark-theme])`,
    autoDarkSelector: `[data-color-mode="auto"][data-dark-theme="dark"],\n[data-color-mode="auto"]:not([data-dark-theme])`
  },
  {
    id: 'dark-high-contrast',
    file: 'themes/dark-high-contrast.tokens.json',
    colorScheme: 'dark',
    selector: `[data-color-mode="dark"][data-dark-theme="dark_high_contrast"]`,
    autoDarkSelector: `[data-color-mode="auto"][data-dark-theme="dark_high_contrast"]`
  }
];

const themesResolved = {};
const themeCssBlocks = [];

for (const cfg of THEME_CONFIGS) {
  const themeRaw = readJson(cfg.file);
  const themeFlat = flattenTokens(themeRaw);
  const combinedLookup = { ...baseFlat, ...themeFlat };
  const resolved = {};
  for (const [k, meta] of Object.entries(themeFlat)) {
    resolved[k] = resolveValue(meta.value, combinedLookup);
  }
  themesResolved[cfg.id] = resolved;

  const varLines = formatCssVars(themeFlat, resolved);
  let css = `${cfg.selector} {\n  color-scheme: ${cfg.colorScheme};\n${varLines}\n}\n`;
  if (cfg.autoDarkSelector) {
    css += `\n@media (prefers-color-scheme: dark) {\n  ${cfg.autoDarkSelector.replace(/\n/g, '\n  ')} {\n    color-scheme: dark;\n${formatCssVars(themeFlat, resolved, '    ')}\n  }\n}\n`;
  }

  fs.writeFileSync(path.join(DIST_THEMES, `${cfg.id}.css`), BANNER + css, 'utf8');
  themeCssBlocks.push(css);
}

// 4. Write Primer-aligned component base layer & unified dist/css/sigaint-primer.css
const componentsCss = `
/* ==========================================================================
 * Sigaint Primer Base & Component Utilities (Zero-Framework Baseline)
 * ========================================================================== */

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  font-family: var(--fontStack-sansSerif);
  font-size: 16px;
  line-height: var(--text-body-lineHeight-medium);
  color: var(--fgColor-default);
  background-color: var(--bgColor-default);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  font-size: var(--sigaint-density-body-size);
  color: var(--fgColor-default);
  background-color: var(--bgColor-default);
}

h1, h2, h3, .sg-heading {
  font-family: var(--fontStack-display);
  color: var(--fgColor-default);
  font-weight: var(--base-fontWeight-bold);
  letter-spacing: var(--text-title-letterSpacing-medium);
}

code, pre, kbd, samp, .sg-mono {
  font-family: var(--fontStack-monospace);
}

.sg-tabular, .tabular-nums {
  font-variant-numeric: tabular-nums;
}

a {
  color: var(--fgColor-link);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

:focus-visible {
  outline: 2px solid var(--focus-outlineColor);
  outline-offset: 2px;
}

/* Lucide 1.5px Icon Utility */
.sg-icon {
  display: inline-block;
  width: var(--icon-size-small);
  height: var(--icon-size-small);
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
  flex-shrink: 0;
  vertical-align: text-bottom;
}
.sg-icon-md { width: var(--icon-size-medium); height: var(--icon-size-medium); }
.sg-icon-lg { width: var(--icon-size-large); height: var(--icon-size-large); }

/* Primer-aligned Buttons */
.sg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--base-size-6);
  height: var(--sigaint-density-control-height);
  padding: 0 var(--control-medium-paddingInline-normal);
  font-family: var(--fontStack-sansSerif);
  font-size: var(--text-body-size-medium);
  font-weight: var(--base-fontWeight-medium);
  line-height: 1;
  color: var(--control-fgColor-rest);
  background-color: var(--control-bgColor-rest);
  border: var(--borderWidth-thin) solid var(--control-borderColor-rest);
  border-radius: var(--borderRadius-medium);
  box-shadow: var(--shadow-resting-xsmall);
  cursor: pointer;
  transition: background-color var(--motion-duration-fast) var(--motion-easing-standard),
              border-color var(--motion-duration-fast) var(--motion-easing-standard);
  white-space: nowrap;
}
.sg-btn:hover:not(:disabled) {
  background-color: var(--control-bgColor-hover);
  border-color: var(--control-borderColor-hover);
  text-decoration: none;
}
.sg-btn:active:not(:disabled) {
  background-color: var(--control-bgColor-active);
}
.sg-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.sg-btn-primary {
  color: var(--button-primary-fgColor-rest);
  background-color: var(--button-primary-bgColor-rest);
  border-color: var(--button-primary-borderColor-rest);
}
.sg-btn-primary:hover:not(:disabled) {
  background-color: var(--button-primary-bgColor-hover);
  border-color: var(--button-primary-borderColor-rest);
}
.sg-btn-danger {
  color: var(--button-danger-fgColor-rest);
  background-color: var(--button-danger-bgColor-rest);
  border-color: transparent;
}
.sg-btn-danger:hover:not(:disabled) {
  background-color: var(--button-danger-bgColor-hover);
}
.sg-btn-invisible {
  background-color: transparent;
  border-color: transparent;
  box-shadow: none;
}
.sg-btn-invisible:hover:not(:disabled) {
  background-color: var(--bgColor-neutral-muted);
  border-color: transparent;
}
.sg-btn-sm {
  height: var(--control-small-size);
  padding: 0 var(--base-size-8);
  font-size: var(--text-body-size-small);
}

/* Soft Semantic Status Pills (15% Fill / 30% Border / 100% Ink) */
.sg-pill {
  display: inline-flex;
  align-items: center;
  gap: var(--base-size-4);
  padding: 2px var(--base-size-8);
  font-size: var(--text-body-size-small);
  font-weight: var(--base-fontWeight-medium);
  line-height: 1.4;
  border-radius: var(--borderRadius-full);
  border: var(--borderWidth-thin) solid var(--borderColor-default);
  background-color: var(--bgColor-neutral-muted);
  color: var(--fgColor-muted);
  white-space: nowrap;
}
.sg-pill-accent {
  background-color: var(--bgColor-accent-muted);
  border-color: var(--borderColor-accent-muted);
  color: var(--fgColor-accent);
}
.sg-pill-signal {
  background-color: var(--sigaint-bgColor-signal-muted);
  border-color: var(--sigaint-borderColor-signal-muted);
  color: var(--sigaint-fgColor-signal);
}
.sg-pill-success {
  background-color: var(--bgColor-success-muted);
  border-color: var(--borderColor-success-muted);
  color: var(--fgColor-success);
}
.sg-pill-attention {
  background-color: var(--bgColor-attention-muted);
  border-color: var(--borderColor-attention-muted);
  color: var(--fgColor-attention);
}
.sg-pill-danger {
  background-color: var(--bgColor-danger-muted);
  border-color: var(--borderColor-danger-muted);
  color: var(--fgColor-danger);
}
.sg-pill-done {
  background-color: var(--bgColor-done-muted);
  border-color: var(--borderColor-done-muted);
  color: var(--fgColor-done);
}

/* Primer Cards & Boxes */
.sg-box {
  background-color: var(--bgColor-muted);
  border: var(--borderWidth-thin) solid var(--borderColor-default);
  border-radius: var(--borderRadius-large);
  overflow: hidden;
}
.sg-box-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--base-size-12);
  padding: var(--base-size-12) var(--sigaint-density-pad-card);
  background-color: var(--sigaint-surface-header);
  border-bottom: var(--borderWidth-thin) solid var(--borderColor-default);
}
.sg-box-body {
  padding: var(--sigaint-density-pad-card);
  background-color: var(--bgColor-default);
}
.sg-card {
  padding: var(--sigaint-density-pad-card);
  background-color: var(--bgColor-muted);
  border: var(--borderWidth-thin) solid var(--borderColor-default);
  border-radius: var(--borderRadius-large);
}
.sg-card-accent-top {
  position: relative;
  overflow: hidden;
}
.sg-card-accent-top::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 2px;
  background: var(--sigaint-accent-gradient);
}

/* Inputs */
.sg-input {
  width: 100%;
  height: var(--sigaint-density-control-height);
  padding: 0 var(--base-size-12);
  font-family: var(--fontStack-sansSerif);
  font-size: var(--text-body-size-medium);
  color: var(--control-fgColor-rest);
  background-color: var(--bgColor-inset);
  border: var(--borderWidth-thin) solid var(--control-borderColor-rest);
  border-radius: var(--borderRadius-medium);
  transition: border-color var(--motion-duration-fast) var(--motion-easing-standard);
}
.sg-input::placeholder {
  color: var(--control-fgColor-placeholder);
}
.sg-input:focus {
  outline: 2px solid var(--focus-outlineColor);
  outline-offset: -1px;
  border-color: var(--control-borderColor-selected);
}

/* Banners / Flash Alerts */
.sg-banner {
  display: flex;
  align-items: flex-start;
  gap: var(--base-size-12);
  padding: var(--base-size-12) var(--base-size-16);
  border-radius: var(--borderRadius-large);
  border: var(--borderWidth-thin) solid var(--borderColor-default);
  background-color: var(--bgColor-muted);
  color: var(--fgColor-default);
  font-size: var(--text-body-size-medium);
}
.sg-banner-accent {
  background-color: var(--bgColor-accent-muted);
  border-color: var(--borderColor-accent-muted);
}
.sg-banner-success {
  background-color: var(--bgColor-success-muted);
  border-color: var(--borderColor-success-muted);
}
.sg-banner-attention {
  background-color: var(--bgColor-attention-muted);
  border-color: var(--borderColor-attention-muted);
}
.sg-banner-danger {
  background-color: var(--bgColor-danger-muted);
  border-color: var(--borderColor-danger-muted);
}

/* Dark-Anchored Terminal / Code Block (always dark across all themes) */
.sg-terminal {
  background-color: var(--sigaint-surface-terminal);
  color: var(--sigaint-fgColor-terminal);
  border: var(--borderWidth-thin) solid var(--sigaint-borderColor-terminal);
  border-radius: var(--borderRadius-large);
  font-family: var(--fontStack-monospace);
  font-size: var(--text-codeBlock-size);
  line-height: var(--text-codeBlock-lineHeight);
  overflow-x: auto;
}
.sg-terminal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--base-size-8) var(--base-size-16);
  border-bottom: var(--borderWidth-thin) solid var(--sigaint-borderColor-terminal);
  color: #8B9BB0;
  font-size: var(--text-body-size-small);
}
.sg-terminal pre {
  margin: 0;
  padding: var(--base-size-16);
}

/* Primer Data Tables */
.sg-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: var(--borderWidth-thin) solid var(--borderColor-default);
  border-radius: var(--borderRadius-large);
  background-color: var(--bgColor-default);
}
.sg-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: var(--text-body-size-medium);
}
.sg-table th {
  padding: var(--sigaint-density-table-cell-y) var(--sigaint-density-table-cell-x);
  font-size: var(--text-kicker-size);
  font-weight: var(--base-fontWeight-semibold);
  letter-spacing: var(--text-kicker-letterSpacing);
  text-transform: uppercase;
  color: var(--fgColor-muted);
  background-color: var(--sigaint-surface-header);
  border-bottom: var(--borderWidth-thin) solid var(--borderColor-default);
}
.sg-table td {
  padding: var(--sigaint-density-table-cell-y) var(--sigaint-density-table-cell-x);
  border-bottom: var(--borderWidth-thin) solid var(--borderColor-muted);
  vertical-align: middle;
}
.sg-table tbody tr:last-child td {
  border-bottom: none;
}
.sg-table tbody tr:hover td {
  background-color: var(--bgColor-emphasis-subtle);
}

/* Sub-brand Lockup Pattern: [Mark] | ProductName [badge] */
.sg-subbrand {
  display: inline-flex;
  align-items: center;
  gap: var(--base-size-12);
  color: var(--fgColor-default);
}
.sg-subbrand-divider {
  width: 1px;
  height: 1.25rem;
  background-color: var(--borderColor-emphasis);
  opacity: 0.65;
}
.sg-subbrand-name {
  font-family: var(--fontStack-display);
  font-weight: var(--base-fontWeight-bold);
  font-size: 1rem;
  letter-spacing: -0.015em;
}
`;

const unifiedPrimerCss =
  primitivesCss + '\n' + themeCssBlocks.join('\n') + '\n' + componentsCss;

fs.writeFileSync(path.join(DIST_CSS, 'sigaint-primer.css'), unifiedPrimerCss, 'utf8');

// 5. Write dist/css/sigaint-tailwind.css (Tailwind CSS v4 @theme bridge)
const tailwindCss = `${BANNER}/* Import sigaint-primer.css before this file (or alongside @import "tailwindcss";) */
@theme {
  /* Semantic Surface & Ink Colors */
  --color-canvas: var(--bgColor-default);
  --color-surface: var(--bgColor-muted);
  --color-inset: var(--bgColor-inset);
  --color-elevated: var(--bgColor-emphasis-subtle);
  --color-surface-header: var(--sigaint-surface-header);
  --color-terminal: var(--sigaint-surface-terminal);

  --color-ink: var(--fgColor-default);
  --color-ink-muted: var(--fgColor-muted);
  --color-ink-on-emphasis: var(--fgColor-onEmphasis);

  --color-border: var(--borderColor-default);
  --color-border-muted: var(--borderColor-muted);
  --color-border-emphasis: var(--borderColor-emphasis);

  /* Brand & Semantic Roles */
  --color-accent: var(--fgColor-accent);
  --color-accent-emphasis: var(--bgColor-accent-emphasis);
  --color-accent-muted: var(--bgColor-accent-muted);

  --color-signal: var(--sigaint-fgColor-signal);
  --color-signal-emphasis: var(--sigaint-bgColor-signal-emphasis);
  --color-signal-muted: var(--sigaint-bgColor-signal-muted);

  --color-success: var(--fgColor-success);
  --color-success-emphasis: var(--bgColor-success-emphasis);
  --color-success-muted: var(--bgColor-success-muted);

  --color-attention: var(--fgColor-attention);
  --color-attention-emphasis: var(--bgColor-attention-emphasis);
  --color-attention-muted: var(--bgColor-attention-muted);

  --color-danger: var(--fgColor-danger);
  --color-danger-emphasis: var(--bgColor-danger-emphasis);
  --color-danger-muted: var(--bgColor-danger-muted);

  --color-done: var(--fgColor-done);
  --color-done-emphasis: var(--bgColor-done-emphasis);
  --color-done-muted: var(--bgColor-done-muted);

  /* Typography */
  --font-display: var(--fontStack-display);
  --font-sans: var(--fontStack-sansSerif);
  --font-mono: var(--fontStack-monospace);

  /* Architectural Border Radius */
  --radius-sm: var(--borderRadius-small);
  --radius-md: var(--borderRadius-medium);
  --radius-lg: var(--borderRadius-large);
  --radius-xl: var(--borderRadius-xlarge);
}
`;
fs.writeFileSync(path.join(DIST_CSS, 'sigaint-tailwind.css'), tailwindCss, 'utf8');

// 6. Write DaisyUI v5 Themes — BOTH Package Build (@plugin) & CDN/Static Selector Versions
// True Primer 3-Surface Elevation across BOTH Light and Dark modes:
//   - base-200            = Page canvas & recessed wells (#F6F8FA light / #0B0F14 dark / #F2F5F8 light-hc / #030508 dark-hc)
//   - base-100            = Elevated cards, tables, modals & primary surfaces (#FFFFFF light / #131920 dark / #FFFFFF light-hc / #0C1117 dark-hc)
//   - --sg-surface-header = 3rd surface step for table <thead>/<tfoot> & card sub-bars (#FAFBFD light / #1C242E dark / #FFFFFF light-hc / #131920 dark-hc)
//   - base-300            = Crisp 1px Primer hairline borders (#D0D9E2 light / #27313E dark / #526071 light-hc / #5B6D82 dark-hc)
function buildDaisyVars(t, { isDark, isHc }) {
  const base100 = isDark ? t['bgColor.muted'] : t['bgColor.default'];
  const base200 = isDark ? t['bgColor.default'] : t['bgColor.muted'];
  const base300 = t['borderColor.default'];
  const surfaceHeader = t['sigaint.surface-header'];
  const baseContent = t['fgColor.default'];
  const primary = t['button.primary-bgColor-rest'];
  const primaryContent = '#FFFFFF';
  const secondary = t['sigaint.bgColor-signal-emphasis'];
  const secondaryContent = '#FFFFFF';
  const accent = t['sigaint.fgColor-signal'];
  const accentContent = isDark ? '#04151A' : '#FFFFFF';
  // Neutral is mapped to always-dark Obsidian terminal/code surface across Light & Dark themes
  const neutral = isHc && isDark ? '#000000' : '#070A0E';
  const neutralContent = isHc && isDark ? '#FFFFFF' : '#E6EDF3';
  const info = t['fgColor.accent'];
  const infoContent = isDark ? '#04101F' : '#FFFFFF';
  const success = isDark ? t['fgColor.success'] : t['bgColor.success-emphasis'];
  const successContent = isDark ? '#041509' : '#FFFFFF';
  const warning = isDark ? t['fgColor.attention'] : t['bgColor.attention-emphasis'];
  const warningContent = isDark ? '#1A1100' : '#FFFFFF';
  const error = isDark ? t['fgColor.danger'] : t['bgColor.danger-emphasis'];
  const errorContent = isDark ? '#1A0406' : '#FFFFFF';

  return `  --color-base-100: ${base100};
  --color-base-200: ${base200};
  --color-base-300: ${base300};
  --root-bg: var(--color-base-200);
  --sg-surface-header: ${surfaceHeader};
  --sg-surface-subtle: var(--sg-surface-header);
  --color-base-content: ${baseContent};
  --color-primary: ${primary};
  --color-primary-content: ${primaryContent};
  --color-secondary: ${secondary};
  --color-secondary-content: ${secondaryContent};
  --color-accent: ${accent};
  --color-accent-content: ${accentContent};
  --color-neutral: ${neutral};
  --color-neutral-content: ${neutralContent};
  --color-info: ${info};
  --color-info-content: ${infoContent};
  --color-success: ${success};
  --color-success-content: ${successContent};
  --color-warning: ${warning};
  --color-warning-content: ${warningContent};
  --color-error: ${error};
  --color-error-content: ${errorContent};
  --radius-selector: 0.375rem;
  --radius-field: 0.375rem;
  --radius-box: 0.5rem;
  --size-selector: 0.25rem;
  --size-field: 0.25rem;
  --border: 1px;
  --depth: 0;
  --noise: 0;`;
}

const daisyThemes = [
  { name: 'sigaint-light', src: 'light', colorScheme: 'light', isDefault: true, prefersDark: false, isDark: false, isHc: false },
  { name: 'sigaint-dark', src: 'dark', colorScheme: 'dark', isDefault: false, prefersDark: true, isDark: true, isHc: false },
  { name: 'sigaint-light-hc', src: 'light-high-contrast', colorScheme: 'light', isDefault: false, prefersDark: false, isDark: false, isHc: true },
  { name: 'sigaint-dark-hc', src: 'dark-high-contrast', colorScheme: 'dark', isDefault: false, prefersDark: false, isDark: true, isHc: true }
];

// 6A. Shared Primer Component Calibration Layer + .sg-* Helpers (SPEC-01, SPEC-02, REM-01, REM-02)
// Emitted UNLAYERED so overrides cleanly beat DaisyUI v5's @layer utilities rules
// while preserving utility overrides (e.g. bg-base-100 on .tabs-box, border-error on .card-border).
const daisyCalibrationCss = `/* 0. Viewport default canvas synced to DaisyUI --root-bg / --page-scroll-bg */
:root,
[data-theme] {
  --root-bg: var(--color-base-200);
}

/* 0B. 3rd Surface Token (--sg-surface-header / --sg-surface-subtle) for table headers, footers & card sub-bars */
:root,
[data-theme="sigaint-light"],
:root:has(input.theme-controller[value="sigaint-light"]:checked) {
  --sg-surface-header: ${themesResolved['light']['sigaint.surface-header']};
  --sg-surface-subtle: var(--sg-surface-header);
}
[data-theme="sigaint-light-hc"],
:root:has(input.theme-controller[value="sigaint-light-hc"]:checked) {
  --sg-surface-header: ${themesResolved['light-high-contrast']['sigaint.surface-header']};
  --sg-surface-subtle: var(--sg-surface-header);
}
[data-theme="sigaint-dark"],
:root:has(input.theme-controller[value="sigaint-dark"]:checked) {
  --sg-surface-header: ${themesResolved['dark']['sigaint.surface-header']};
  --sg-surface-subtle: var(--sg-surface-header);
}
[data-theme="sigaint-dark-hc"],
:root:has(input.theme-controller[value="sigaint-dark-hc"]:checked) {
  --sg-surface-header: ${themesResolved['dark-high-contrast']['sigaint.surface-header']};
  --sg-surface-subtle: var(--sg-surface-header);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --sg-surface-header: ${themesResolved['dark']['sigaint.surface-header']};
    --sg-surface-subtle: var(--sg-surface-header);
  }
}

/* 1. Authentic GitHub Primer NavList active & mousedown (:active) states:
 *    Override DaisyUI's --menu-active-bg/fg (prevents pitch-black #070A0E flash on :active mousedown)
 *    + calm neutral row fill (~8% base-content) + detached 4px x 24px Arctic Blue vertical pill
 *    at left: -8px on parent <li>::before (zero curved corners; never collides with .tooltip on <a>)
 */
.menu {
  --menu-active-bg: color-mix(in oklab, var(--color-base-content) 8%, transparent);
  --menu-active-fg: var(--color-base-content);
}
.menu :where(li) {
  position: relative;
}
.menu :where(li):has(> :is(.menu-active, [aria-current="page"]))::before {
  content: "";
  position: absolute;
  left: -8px;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 24px;
  border-radius: 6px;
  background-color: var(--color-primary);
  pointer-events: none;
}
.menu :where(li > a, li > button, li > details > summary):is(.menu-active, [aria-current="page"]) {
  background-color: var(--menu-active-bg);
  color: var(--menu-active-fg);
  font-weight: 600;
}
.menu :where(li > a, li > button, li > details > summary):is(.menu-active, [aria-current="page"]) svg {
  color: var(--color-base-content);
}

/* 2. Primer Underline Tabs (.tabs-border) — Arctic Blue active bar */
.tabs-border .tab:is(.tab-active, [aria-selected="true"], input:checked),
.tabs-border .tab:has(input:checked) {
  color: var(--color-base-content);
  font-weight: 600;
  --tab-border-color: var(--color-primary);
}
.tabs-border .tab:is(.tab-active, [aria-selected="true"], input:checked)::before,
.tabs-border .tab:has(input:checked)::before {
  background-color: var(--color-primary);
}

/* 3. Segmented / Boxed Tabs (.tabs-box) — keep DaisyUI default track bg so bg-base-100 overrides win */
.tabs-box:not(.border-0, .border-transparent) {
  border: 1px solid var(--color-base-300);
}
.tabs-box .tab:is(.tab-active, [aria-selected="true"], input:checked),
.tabs-box .tab:has(input:checked) {
  background-color: color-mix(in oklab, var(--color-primary) 16%, var(--color-base-100));
  color: var(--color-base-content);
  font-weight: 600;
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--color-primary) 45%, var(--color-base-300));
}

/* 4. Flat --depth: 0 Primer 1px hairline defaults (.card-border & neutral .btn) */
.card-border:not(.border-primary, .border-secondary, .border-accent, .border-info, .border-success, .border-warning, .border-error, .border-neutral, .border-transparent) {
  border-color: var(--color-base-300);
}
.btn:not(.btn-primary, .btn-secondary, .btn-accent, .btn-info, .btn-success, .btn-warning, .btn-error, .btn-ghost, .btn-link, .btn-soft, .btn-outline) {
  --btn-bg: var(--color-base-100);
  --btn-fg: var(--color-base-content);
  --btn-border: var(--color-base-300);
}
.btn:not(.btn-primary, .btn-secondary, .btn-accent, .btn-info, .btn-success, .btn-warning, .btn-error, .btn-ghost, .btn-link, .btn-soft, .btn-outline):hover {
  --btn-bg: color-mix(in oklab, var(--color-base-content) 6%, var(--color-base-100));
  --btn-border: color-mix(in oklab, var(--color-base-content) 24%, var(--color-base-300));
}

/* 5. Ghost badges (.badge-ghost) — legible on bg-base-200 canvas, headers & sidebars */
.badge-ghost {
  background-color: color-mix(in oklab, var(--color-base-content) 8%, transparent);
  border-color: var(--color-base-300);
  color: var(--color-base-content);
}

/* 6. Form control focus border transitions to Arctic Blue */
:is(.input, .select, .textarea):not(.input-error, .select-error, .textarea-error, .input-success, .select-success, .textarea-success):is(:focus, :focus-within) {
  border-color: var(--color-primary);
  outline-color: var(--color-primary);
}

/* 6B. Table headers, footers & card sub-bars — 3rd Surface Step (--sg-surface-header) */
.table :where(thead),
.table.table-pin-rows :where(thead tr) {
  background-color: var(--sg-surface-header);
  color: color-mix(in oklab, var(--color-base-content) 65%, transparent);
  border-bottom: 1px solid var(--color-base-300);
}
[data-theme="sigaint-light-hc"] .table :where(thead),
[data-theme="sigaint-dark-hc"] .table :where(thead),
:root:has(input.theme-controller[value="sigaint-light-hc"]:checked) .table :where(thead),
:root:has(input.theme-controller[value="sigaint-dark-hc"]:checked) .table :where(thead) {
  color: color-mix(in oklab, var(--color-base-content) 80%, transparent);
}
.table :where(thead th) {
  background-color: transparent;
  font-weight: 600;
  border-bottom-color: var(--color-base-300);
}
.table :where(tfoot) {
  background-color: var(--sg-surface-header);
  border-top: 1px solid var(--color-base-300);
}
.sg-table-bar,
.sg-box-bar {
  background-color: var(--sg-surface-header);
}

/* 7. Sigaint Primer Engineering Helpers (.sg-*) — Default Light (matches default: true), Dark via theme or prefers-color-scheme */
.sg-heading {
  font-family: var(--font-display, var(--fontStack-display, 'Arboria', 'Plus Jakarta Sans', 'Montserrat', sans-serif));
  letter-spacing: -0.015em;
}
.sg-tabular {
  font-variant-numeric: tabular-nums;
}
.sg-accent-top {
  position: relative;
  overflow: hidden;
}
.sg-accent-top::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 2px;
  background: linear-gradient(90deg, #0B63CE 0%, #0E7490 100%);
}
[data-theme="sigaint-dark"] .sg-accent-top::before,
[data-theme="sigaint-dark-hc"] .sg-accent-top::before,
:root:has(input.theme-controller[value="sigaint-dark"]:checked) .sg-accent-top::before,
:root:has(input.theme-controller[value="sigaint-dark-hc"]:checked) .sg-accent-top::before {
  background: linear-gradient(90deg, #3B9EFF 0%, #22D3EE 100%);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) .sg-accent-top::before {
    background: linear-gradient(90deg, #3B9EFF 0%, #22D3EE 100%);
  }
}
.sg-subbrand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
}
.sg-subbrand-divider {
  width: 1px;
  height: 1.25rem;
  background-color: var(--color-base-300);
}
/* Logo-free CSP-safe engineering grid backdrop (Light default; Dark via explicit data-theme or OS prefers-color-scheme) */
.sg-grid-bg {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96' fill='none'%3E%3Cpath d='M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96' stroke='%23E5ECF2' stroke-width='1' opacity='0.85'/%3E%3Cpath d='M96 0V96M0 96H96' stroke='%23D0D9E2' stroke-width='1' opacity='0.9'/%3E%3Ccircle cx='48' cy='48' r='1.25' fill='%230B63CE' opacity='0.28'/%3E%3C/svg%3E");
  background-size: 96px 96px;
}
[data-theme="sigaint-dark"] .sg-grid-bg,
[data-theme="sigaint-dark-hc"] .sg-grid-bg,
:root:has(input.theme-controller[value="sigaint-dark"]:checked) .sg-grid-bg,
:root:has(input.theme-controller[value="sigaint-dark-hc"]:checked) .sg-grid-bg {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96' fill='none'%3E%3Cpath d='M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96' stroke='%231B232D' stroke-width='1' opacity='0.65'/%3E%3Cpath d='M96 0V96M0 96H96' stroke='%2327313E' stroke-width='1' opacity='0.8'/%3E%3Ccircle cx='48' cy='48' r='1.25' fill='%2358A6FF' opacity='0.35'/%3E%3C/svg%3E");
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) .sg-grid-bg {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96' fill='none'%3E%3Cpath d='M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96' stroke='%231B232D' stroke-width='1' opacity='0.65'/%3E%3Cpath d='M96 0V96M0 96H96' stroke='%2327313E' stroke-width='1' opacity='0.8'/%3E%3Ccircle cx='48' cy='48' r='1.25' fill='%2358A6FF' opacity='0.35'/%3E%3C/svg%3E");
  }
}`;

// Standalone modular calibration file (for consumers who import themes & calibrations separately)
const daisyComponentsCss = `${BANNER}/* Sigaint DaisyUI v5 Primer Component Calibration Layer (Unlayered to beat DaisyUI @layer utilities)
 * Already bundled inside dist/css/sigaint-daisyui-plugin.css and dist/css/sigaint-daisyui.css.
 */

${daisyCalibrationCss}
`;
fs.writeFileSync(path.join(DIST_CSS, 'sigaint-daisyui-components.css'), daisyComponentsCss, 'utf8');

// 6B. PACKAGE BUILD ONLY: dist/css/sigaint-daisyui-plugin.css (@plugin "daisyui/theme" + @theme fonts + calibration)
const daisyPluginCss = `${BANNER}/* PACKAGE BUILD ONLY — Tailwind CSS v4 + DaisyUI v5 (@plugin syntax)
 * Usage in your main app.css:
 *   @import "tailwindcss";
 *   @import "./path/to/sigaint-daisyui-plugin.css";
 *
 * Includes:
 *   - All 4 WCAG AA/AAA Sigaint themes (sigaint-light, sigaint-dark, sigaint-light-hc, sigaint-dark-hc)
 *   - Tailwind v4 @theme font tokens (font-display, font-sans, font-mono)
 *   - Unlayered Primer Component Calibration Layer (beats DaisyUI v5 @layer utilities cleanly)
 *   - .sg-* engineering helpers (OS-adaptive Light/Dark .sg-accent-top & CSP-safe .sg-grid-bg)
 *
 * Consoles defaulting to dark with a manual switcher: set <html data-theme="sigaint-dark">
 * and add the pre-paint <head> FOUC script documented in ai/component-recipes.md — never hand-edit this file.
 */

@plugin "daisyui" {
  themes: false;
}

@theme {
  --font-display: ${baseResolved['fontStack.display']};
  --font-sans: ${baseResolved['fontStack.sansSerif']};
  --font-mono: ${baseResolved['fontStack.monospace']};
}

${daisyThemes
  .map(
    (th) => `@plugin "daisyui/theme" {
  name: "${th.name}";
  default: ${th.isDefault};
  prefersdark: ${th.prefersDark};
  color-scheme: "${th.colorScheme}";
${buildDaisyVars(themesResolved[th.src], th)}
}`
  )
  .join('\n\n')}

${daisyCalibrationCss}
`;
fs.writeFileSync(path.join(DIST_CSS, 'sigaint-daisyui-plugin.css'), daisyPluginCss, 'utf8');

// 6C. CDN / STATIC RUNTIME ONLY: dist/css/sigaint-daisyui.css (standard CSS selectors, no @plugin or @theme)
const daisyCdnCss = `${BANNER}/* CDN / ZERO-BUILD RUNTIME — DaisyUI v5 Themes + Primer Calibration (No @plugin directives)
 * Usage with DaisyUI v5 CDN:
 *   <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
 *   <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
 *   <link rel="stylesheet" href="dist/css/sigaint-daisyui.css" />
 * Set <html data-theme="sigaint-dark"> (consoles/apps) or <html data-theme="sigaint-light"> (docs/marketing).
 */

${daisyThemes
  .map((th) => {
    const vars = buildDaisyVars(themesResolved[th.src], th);
    const rootFallback = th.isDefault ? `:where(:root),\n` : '';
    return `${rootFallback}:root:has(input.theme-controller[value="${th.name}"]:checked),\n[data-theme="${th.name}"] {\n  color-scheme: ${th.colorScheme};\n${vars}\n}`;
  })
  .join('\n\n')}

${daisyCalibrationCss}
`;
fs.writeFileSync(path.join(DIST_CSS, 'sigaint-daisyui.css'), daisyCdnCss, 'utf8');

// 7. Write dist/css/sigaint-print.css (Client Proposals, SOWs, Architecture PDFs)
const printCss = `${BANNER}/* Sigaint Print & PDF Proposal Stylesheet
 * Ensures dark-mode pages print crisply on A4/Letter paper with monochrome logos
 * and high-contrast typography.
 */

@media print {
  @page {
    size: auto;
    margin: 18mm 16mm;
  }

  :root,
  [data-color-mode],
  [data-theme] {
    color-scheme: light !important;
    --bgColor-default: #FFFFFF !important;
    --bgColor-muted: #F6F8FA !important;
    --bgColor-inset: #F0F3F6 !important;
    --fgColor-default: #05080D !important;
    --fgColor-muted: #364252 !important;
    --fgColor-accent: #054EA8 !important;
    --fgColor-link: #054EA8 !important;
    --borderColor-default: #9AA8B8 !important;
    --borderColor-muted: #CBD4DF !important;
    --sigaint-surface-header: #FFFFFF !important;
    --sg-surface-header: #FFFFFF !important;
    --sg-surface-subtle: #FFFFFF !important;
    --sigaint-surface-terminal: #F6F8FA !important;
    --sigaint-fgColor-terminal: #05080D !important;
    --sigaint-borderColor-terminal: #9AA8B8 !important;
  }

  body {
    background: #FFFFFF !important;
    color: #05080D !important;
    font-size: 10.5pt !important;
    line-height: 1.45 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Hide interactive web chrome */
  nav, .no-print, [data-no-print], button.sg-btn:not(.print-keep) {
    display: none !important;
  }

  /* Keep architectural sections and code blocks intact across page breaks */
  h1, h2, h3, h4 {
    break-after: avoid;
    page-break-after: avoid;
  }

  .sg-card, .sg-box, .sg-terminal, .sg-banner, .sg-table-wrap, pre, blockquote {
    break-inside: avoid;
    page-break-inside: avoid;
    box-shadow: none !important;
  }

  a[href^="http"]::after {
    content: " (" attr(href) ")";
    font-family: var(--fontStack-monospace);
    font-size: 8.5pt;
    color: #526071;
  }
}
`;
fs.writeFileSync(path.join(DIST_CSS, 'sigaint-print.css'), printCss, 'utf8');

// 8. Write dist/json/tokens.flat.json
const flatExport = {
  $meta: {
    name: 'Sigaint Design System',
    version: '3.0.0',
    architecture: 'GitHub Primer Functional Tokens',
    palette: 'Arctic Blue & Obsidian',
    generatedAt: new Date().toISOString()
  },
  base: baseResolved,
  themes: themesResolved
};
fs.writeFileSync(
  path.join(DIST_JSON, 'tokens.flat.json'),
  JSON.stringify(flatExport, null, 2) + '\n',
  'utf8'
);

console.log('Built tokens successfully:');
console.log('  - dist/css/primitives.css');
console.log('  - dist/css/themes/{light,dark,light-high-contrast,dark-high-contrast}.css');
console.log('  - dist/css/sigaint-primer.css');
console.log('  - dist/css/sigaint-tailwind.css');
console.log('  - dist/css/sigaint-daisyui-components.css (Primer Component Calibration Layer)');
console.log('  - dist/css/sigaint-daisyui-plugin.css (Tailwind v4 + DaisyUI v5 @plugin + @theme + calibration)');
console.log('  - dist/css/sigaint-daisyui.css (DaisyUI v5 CDN / Static Runtime + calibration)');
console.log('  - dist/css/sigaint-print.css');
console.log('  - dist/json/tokens.flat.json');
