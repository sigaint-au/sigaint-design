#!/usr/bin/env node
/**
 * Sigaint Design System v3.0 — Automated Quality & Compliance Validator
 *
 * Verifies:
 *   1. W3C DTCG tokens & resolved flat JSON (zero unresolved aliases)
 *   2. WCAG 2.1 AA / AAA contrast ratios across all 4 themes
 *   3. Balanced CSS braces & zero unresolved {alias} placeholders in dist/css/*
 *   4. Well-formed SVG XML + explicit viewBox across all assets
 *   5. 100% file existence & PNG dimension accuracy against assets/MANIFEST.json
 *   6. Zero broken relative file links in README.md, AGENTS.md, llms.txt, and docs/*.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let failures = 0;
let checks = 0;

function pass(msg) {
  checks++;
  console.log(`  [PASS] ${msg}`);
}

function fail(msg) {
  checks++;
  failures++;
  console.error(`  [FAIL] ${msg}`);
}

function hexToRgb(hex) {
  const m = /^#([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!m) return null;
  const n = m[1];
  return [
    parseInt(n.slice(0, 2), 16),
    parseInt(n.slice(2, 4), 16),
    parseInt(n.slice(4, 6), 16)
  ];
}

function luminance([r, g, b]) {
  const [R, G, B] = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrastRatio(hexA, hexB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return null;
  const l1 = luminance(a);
  const l2 = luminance(b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

function readPngDimensions(absPath) {
  const buf = fs.readFileSync(absPath);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function walkFiles(dir, ext, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, ext, out);
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

// ---------------------------------------------------------------------------
// 1. Validate Resolved Tokens & WCAG 2.1 Contrast Across All 4 Themes
// ---------------------------------------------------------------------------
console.log('\n1. Validating Tokens & WCAG 2.1 Contrast Ratios...');
const flatTokens = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'dist', 'json', 'tokens.flat.json'), 'utf8')
);

const flatRawText = JSON.stringify(flatTokens);
if (/\{[a-zA-Z0-9._-]+\}/.test(flatRawText)) {
  fail('Unresolved {alias} reference found in dist/json/tokens.flat.json');
} else {
  pass('Zero unresolved token aliases in dist/json/tokens.flat.json');
}

const contrastSuites = [
  { theme: 'light', minDefault: 4.5, minMuted: 4.5, minAccent: 4.5 },
  { theme: 'dark', minDefault: 4.5, minMuted: 4.5, minAccent: 4.5 },
  { theme: 'light-high-contrast', minDefault: 7.0, minMuted: 7.0, minAccent: 7.0 },
  { theme: 'dark-high-contrast', minDefault: 7.0, minMuted: 7.0, minAccent: 7.0 }
];

for (const suite of contrastSuites) {
  const t = flatTokens.themes[suite.theme];
  const pairs = [
    ['fgColor.default on bgColor.default', t['fgColor.default'], t['bgColor.default'], suite.minDefault],
    ['fgColor.default on bgColor.muted', t['fgColor.default'], t['bgColor.muted'], suite.minDefault],
    ['fgColor.default on sigaint.surface-header', t['fgColor.default'], t['sigaint.surface-header'], suite.minDefault],
    ['fgColor.muted on bgColor.default', t['fgColor.muted'], t['bgColor.default'], suite.minMuted],
    ['fgColor.muted on bgColor.muted', t['fgColor.muted'], t['bgColor.muted'], suite.minMuted],
    ['fgColor.muted on sigaint.surface-header', t['fgColor.muted'], t['sigaint.surface-header'], suite.minMuted],
    ['fgColor.accent on bgColor.default', t['fgColor.accent'], t['bgColor.default'], suite.minAccent],
    ['sigaint.fgColor-signal on bgColor.default', t['sigaint.fgColor-signal'], t['bgColor.default'], suite.minAccent],
    ['fgColor.success on bgColor.default', t['fgColor.success'], t['bgColor.default'], suite.minAccent],
    ['fgColor.attention on bgColor.default', t['fgColor.attention'], t['bgColor.default'], suite.minAccent],
    ['fgColor.danger on bgColor.default', t['fgColor.danger'], t['bgColor.default'], suite.minAccent],
    ['fgColor.done on bgColor.default', t['fgColor.done'], t['bgColor.default'], suite.minAccent],
    ['primary CTA ink on emphasis', t['button.primary-fgColor-rest'], t['button.primary-bgColor-rest'], 4.5],
    ['danger CTA ink on emphasis', t['button.danger-fgColor-rest'], t['button.danger-bgColor-rest'], 4.5]
  ];
  let themeFailed = false;
  for (const [label, fg, bg, min] of pairs) {
    const r = contrastRatio(fg, bg);
    if (!r || r < min) {
      fail(`${suite.theme} — ${label} (${fg} on ${bg}) = ${r ? r.toFixed(2) : 'NaN'}:1 < ${min}:1`);
      themeFailed = true;
    }
  }
  if (!themeFailed) {
    pass(`${suite.theme}: all ${pairs.length} semantic contrast pairs pass (>= ${suite.minDefault}:1)`);
  }
}

// ---------------------------------------------------------------------------
// 2. Validate Generated CSS Integrity
// ---------------------------------------------------------------------------
console.log('\n2. Validating Generated CSS Bundles...');
const cssFiles = walkFiles(path.join(ROOT, 'dist', 'css'), '.css');
for (const file of cssFiles) {
  const rel = path.relative(ROOT, file);
  const css = fs.readFileSync(file, 'utf8');
  const opens = (css.match(/\{/g) || []).length;
  const closes = (css.match(/\}/g) || []).length;
  const unresolved = /\{base\.|\{bgColor\.|\{fgColor\./.test(css);
  if (opens !== closes || unresolved) {
    fail(`${rel}: brace balance (${opens}/${closes}) or unresolved alias`);
  } else {
    pass(`${rel}: valid CSS (${opens} blocks, 0 unresolved aliases)`);
  }
}

// ---------------------------------------------------------------------------
// 3. Validate SVG Well-Formedness
// ---------------------------------------------------------------------------
console.log('\n3. Validating SVG Master Vectors...');
const svgFiles = walkFiles(path.join(ROOT, 'assets'), '.svg');
let svgBad = 0;
for (const file of svgFiles) {
  const rel = path.relative(ROOT, file);
  const xml = fs.readFileSync(file, 'utf8').trim();
  const hasRoot = xml.startsWith('<svg ') && xml.endsWith('</svg>');
  const hasViewBox = /viewBox="\d+\s+\d+\s+\d+\s+\d+"/.test(xml);
  if (!hasRoot || !hasViewBox) {
    fail(`${rel}: missing valid <svg> envelope or integer viewBox`);
    svgBad++;
  }
}
if (svgBad === 0) {
  pass(`All ${svgFiles.length} SVG assets have valid XML envelopes and integer viewBoxes`);
}

// ---------------------------------------------------------------------------
// 4. Validate assets/MANIFEST.json & PNG Dimensions
// ---------------------------------------------------------------------------
console.log('\n4. Validating assets/MANIFEST.json & Exported PNGs...');
const manifest = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'assets', 'MANIFEST.json'), 'utf8')
);
const entries = [
  ...manifest.logos.marks,
  ...manifest.logos.horizontal,
  ...manifest.logos.stacked,
  ...manifest.logos.faviconsAndAppIcons,
  ...manifest.logos.subbrands,
  ...manifest.patterns,
  ...manifest.socialAndReference
];

let missingCount = 0;
let dimMismatch = 0;
for (const entry of entries) {
  for (const key of ['path', 'png']) {
    if (!entry[key]) continue;
    const abs = path.join(ROOT, entry[key]);
    if (!fs.existsSync(abs) || fs.statSync(abs).size === 0) {
      fail(`Missing or empty asset in MANIFEST.json: ${entry[key]}`);
      missingCount++;
      continue;
    }
    if (entry[key].endsWith('.png') && entry.width && entry.height) {
      const dims = readPngDimensions(abs);
      if (!dims || dims.width !== entry.width || dims.height !== entry.height) {
        fail(`PNG dimension mismatch for ${entry[key]}: expected ${entry.width}x${entry.height}, got ${dims ? `${dims.width}x${dims.height}` : 'invalid'}`);
        dimMismatch++;
      }
    }
  }
}
if (missingCount === 0 && dimMismatch === 0) {
  pass(`All ${entries.length} MANIFEST.json entries exist on disk with verified PNG dimensions`);
}

// ---------------------------------------------------------------------------
// 5. Validate Markdown & llms.txt Relative Links
// ---------------------------------------------------------------------------
console.log('\n5. Validating Relative Links in Docs & AI Index...');
const mdFiles = [
  path.join(ROOT, 'README.md'),
  path.join(ROOT, 'AGENTS.md'),
  path.join(ROOT, 'llms.txt'),
  path.join(ROOT, 'skills', 'sigaint-design', 'SKILL.md'),
  ...walkFiles(path.join(ROOT, 'docs'), '.md')
];
let brokenLinks = 0;
const linkRe = /!?\[[^\]]*\]\(([^)]+)\)/g;
for (const file of mdFiles) {
  const dir = path.dirname(file);
  const content = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = linkRe.exec(content)) !== null) {
    const rawHref = m[1].split('#')[0].trim();
    if (!rawHref || /^(https?:|mailto:|data:)/.test(rawHref)) continue;
    const target = path.resolve(dir, rawHref);
    if (!fs.existsSync(target)) {
      fail(`Broken link in ${path.relative(ROOT, file)} -> ${rawHref}`);
      brokenLinks++;
    }
  }
}
if (brokenLinks === 0) {
  pass(`Zero broken relative links across ${mdFiles.length} documentation & index files`);
}

// ---------------------------------------------------------------------------
// 6. Validate DaisyUI v5 Calibration Cascade, --root-bg, OS-Adaptive Helpers & Lucide Purity
// ---------------------------------------------------------------------------
console.log('\n6. Validating DaisyUI v5 Cascade & REM Compliance...');
const pluginCss = fs.readFileSync(path.join(ROOT, 'dist', 'css', 'sigaint-daisyui-plugin.css'), 'utf8');
const cdnCss = fs.readFileSync(path.join(ROOT, 'dist', 'css', 'sigaint-daisyui.css'), 'utf8');
const recipesMd = fs.readFileSync(path.join(ROOT, 'ai', 'component-recipes.md'), 'utf8');
const showcaseHtml = fs.readFileSync(path.join(ROOT, 'showcase', 'index.html'), 'utf8');

if (/@layer\s+components\b/.test(pluginCss) || /@layer\s+components\b/.test(cdnCss)) {
  fail('DaisyUI v5 calibration rules must not be wrapped in @layer components (loses to DaisyUI @layer utilities)');
} else {
  pass('DaisyUI v5 Primer calibration rules are unlayered (beat DaisyUI @layer utilities cleanly)');
}

if ((pluginCss.match(/--root-bg:\s*var\(--color-base-200\);/g) || []).length >= 5) {
  pass('--root-bg: var(--color-base-200) set across all 4 themes + :root, [data-theme]');
} else {
  fail('--root-bg: var(--color-base-200) missing in theme blocks');
}

if (pluginCss.includes(':root:not([data-theme]) .sg-grid-bg') && pluginCss.includes(':root:not([data-theme]) .sg-accent-top::before')) {
  pass('.sg-grid-bg and .sg-accent-top default to Light and adapt via @media (prefers-color-scheme: dark)');
} else {
  fail('OS-adaptive dark media query missing for .sg-grid-bg or .sg-accent-top');
}

if (recipesMd.includes('✕') || showcaseHtml.includes('✕')) {
  fail('Raw Unicode close glyph (✕) found in component-recipes.md or showcase/index.html; use Lucide x <svg>');
} else {
  pass('Zero raw Unicode close glyphs in component-recipes.md and showcase/index.html (Lucide x SVG enforced)');
}

const componentsCssFile = fs.readFileSync(path.join(ROOT, 'dist', 'css', 'sigaint-daisyui-components.css'), 'utf8');
if (
  componentsCssFile.includes('--sg-surface-header') &&
  componentsCssFile.includes('--sg-surface-subtle') &&
  componentsCssFile.includes('.sg-table-bar') &&
  componentsCssFile.includes('.sg-box-bar') &&
  componentsCssFile.includes('.table :where(thead)')
) {
  pass('3rd surface token (--sg-surface-header / --sg-surface-subtle), .table thead, and .sg-table-bar / .sg-box-bar calibrated');
} else {
  fail('Missing --sg-surface-header, .table thead, or .sg-table-bar / .sg-box-bar calibration in sigaint-daisyui-components.css');
}

if (
  componentsCssFile.includes('--menu-active-bg:') &&
  componentsCssFile.includes('--menu-active-fg:')
) {
  pass('.menu { --menu-active-bg; --menu-active-fg; } :active mousedown fix present in sigaint-daisyui-components.css');
} else {
  fail('Missing .menu --menu-active-bg / --menu-active-fg :active mousedown fix in sigaint-daisyui-components.css');
}

if (/<thead[^>]*bg-base-200/.test(recipesMd) || /<thead[^>]*bg-base-200/.test(showcaseHtml)) {
  fail('bg-base-200 found on <thead> in component-recipes.md or showcase/index.html; rely on calibrated --sg-surface-header');
} else {
  pass('Zero bg-base-200 overrides on <thead> in component-recipes.md and showcase/index.html');
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
console.log(`\nValidation Summary: ${checks - failures}/${checks} checks passed.`);
if (failures > 0) {
  process.exit(1);
}
