#!/usr/bin/env node
/**
 * Sigaint Design System v3.0 — Master Vector & Asset Builder
 *
 * 1. Emits optically refined, clean-coordinate SVGs in:
 *    - assets/logos/svg/
 *    - assets/patterns/svg/
 *    - assets/social/
 * 2. Exports multi-resolution PNGs via ImageMagick (`magick`) in:
 *    - assets/logos/png/
 *    - assets/patterns/png/
 *    - assets/social/
 * 3. Generates machine-readable assets/MANIFEST.json for AI & human lookup.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const DIRS = {
  logoSvg: path.join(ROOT, 'assets', 'logos', 'svg'),
  logoPng: path.join(ROOT, 'assets', 'logos', 'png'),
  patSvg: path.join(ROOT, 'assets', 'patterns', 'svg'),
  patPng: path.join(ROOT, 'assets', 'patterns', 'png'),
  social: path.join(ROOT, 'assets', 'social')
};
for (const d of Object.values(DIRS)) fs.mkdirSync(d, { recursive: true });

// ---------------------------------------------------------------------------
// 1. Canonical Normalized Geometry (Optically Refined S-Eye & Geometric Wordmark)
// ---------------------------------------------------------------------------
// Original S-Eye normalized to clean 1000 x 636 coordinate space (exact symmetry):
// Outer almond + S-arms path (full monochrome mark, viewBox 0 0 1000 636)
const EYE_FULL_PATH =
  'M978.38,277.21H697.56C678.72,185.41,597.29,116.15,500,116.15S321.29,185.41,302.45,277.21H117.94' +
  'C205.52,154.86,346.48,81.21,500,81.21c123.62,0,239.08,47.79,325.10,130.28h109.14' +
  'C830.90,79.07,672.20,0,500,0C292.56,0,104.63,114.66,9.57,299.22L0,317.81l21.62,40.61h280.83' +
  'C321.29,450.22,402.71,519.48,500,519.48s178.72-69.25,197.56-161.06h184.50' +
  'C794.48,480.77,653.52,554.42,500,554.42c-123.62,0-239.08-47.79-325.10-130.28H65.76' +
  'C169.10,556.56,327.80,635.63,500,635.63c207.45,0,395.37-114.66,490.43-299.22l9.57-18.59L978.38,277.21Z' +
  ' M500,438.27c-66.42,0-120.45-54.03-120.45-120.45S433.58,197.36,500,197.36s120.46,54.04,120.46,120.45' +
  'S566.42,438.27,500,438.27Z';

// Split geometry for Dual-Tone Accent-Iris variant:
// Outer almond + S-arms terminate flush at the outer iris radius (R = 201.66, center 500,317.81)
// Top S-arm + upper almond arc (left tip to top-right aperture, joins iris at left x=302.45, y=277.21..358.42)
const EYE_OUTER_S_PATH =
  'M302.45,277.21H117.94C205.52,154.86,346.48,81.21,500,81.21c123.62,0,239.08,47.79,325.10,130.28h109.14' +
  'C830.90,79.07,672.20,0,500,0C292.56,0,104.63,114.66,9.57,299.22L0,317.81l21.62,40.61h280.83' +
  'A201.66,201.66,0,0,1,302.45,277.21Z' +
  ' M978.38,277.21H697.56A201.66,201.66,0,0,1,697.56,358.42h184.50' +
  'C794.48,480.77,653.52,554.42,500,554.42c-123.62,0-239.08-47.79-325.10-130.28H65.76' +
  'C169.10,556.56,327.80,635.63,500,635.63c207.45,0,395.37-114.66,490.43-299.22l9.57-18.59L978.38,277.21Z';

// Concentric inner iris donut ring (exact center 500, 317.81, outer R = 201.66, inner R = 120.45)
const EYE_IRIS_RING_PATH =
  'M500,116.15A201.66,201.66,0,1,0,701.66,317.81A201.66,201.66,0,0,0,500,116.15Z' +
  ' M500,438.27A120.45,120.45,0,1,1,620.45,317.81A120.45,120.45,0,0,1,500,438.27Z';

// Geometric Sigaint wordmark paths (preserved Arboria letterforms, normalized to origin x=0, y=0..217)
// Original bounding box: x in [963.637, 1759.78] (w=796.14), y in [-1221.057, -1004.281] (h=216.78)
const WORDMARK_PATHS = [
  // S
  'M963.637-1063.008l11.49-22.469c13.533,10.979,30.129,19.405,54.896,19.405c17.873,0,35.746-8.426,35.746-23.49s-17.107-19.661-33.959-23.746c-30.384-7.149-61.79-16.852-61.79-49.79c0-30.895,29.363-46.726,60.003-46.726c23.746,0,42.13,6.639,58.726,17.873l-11.49,22.724c-14.809-9.447-30.129-13.788-47.236-13.788c-10.979,0-29.874,4.596-29.874,19.661c0,13.277,14.809,17.618,34.725,22.469c31.406,7.405,61.79,19.15,61.79,51.322c0,34.725-34.214,50.3-66.897,50.3C993.766-1039.262,974.617-1052.794,963.637-1063.008z',
  // i
  'M1119.641-1203.695c0-9.447,7.66-17.362,17.107-17.362s17.363,7.915,17.363,17.362s-7.915,17.107-17.363,17.107S1119.641-1194.248,1119.641-1203.695z M1122.705-1168.204h28.342v126.389h-28.342V-1168.204z',
  // g
  'M1185.77-1021.133l10.979-17.873c9.958,8.681,24.767,13.022,37.789,13.022c27.065,0,40.342-17.363,40.342-43.151v-1.021c-5.107,10.213-18.639,21.703-41.619,21.703c-34.98,0-57.96-27.065-57.96-61.024c0-33.959,22.98-61.28,57.96-61.28c19.15,0,36.257,8.937,42.896,21.448v-18.895h27.065v97.537c0,44.172-29.619,66.386-65.876,66.386C1215.643-1004.281,1197.515-1010.665,1185.77-1021.133z M1274.88-1110.499c0-20.171-15.575-35.491-35.491-35.491c-19.916,0-35.236,15.575-35.236,36.512c0,20.937,15.32,36.257,35.236,36.257C1259.816-1073.221,1274.88-1088.541,1274.88-1110.499z',
  // a
  'M1327.477-1104.882c0-36.512,23.746-65.876,58.471-65.876c17.107,0,32.172,6.894,42.13,18.639v-16.086h28.342v126.389h-28.342v-15.831c-9.958,11.745-25.022,18.384-42.13,18.384C1351.222-1039.262,1327.477-1068.625,1327.477-1104.882z M1428.077-1104.882c0-22.214-14.809-38.555-34.98-38.555c-21.448,0-36.768,16.341-36.768,38.555c0,22.214,15.32,38.3,36.768,38.3C1413.013-1066.582,1428.077-1082.413,1428.077-1104.882z',
  // i
  'M1481.95-1203.695c0-9.447,7.66-17.362,17.107-17.362s17.363,7.915,17.363,17.362s-7.915,17.107-17.363,17.107S1481.95-1194.248,1481.95-1203.695z M1485.014-1168.204h28.342v126.389h-28.342V-1168.204z',
  // n
  'M1541.951-1168.204h28.342v18.129c9.447-14.043,24.001-20.682,40.853-20.682c34.214,0,45.449,22.724,45.449,56.428v72.514h-28.342v-68.939c0-20.682-4.596-32.682-25.789-32.682c-18.639,0-32.172,14.554-32.172,35.491v66.131h-28.342V-1168.204z',
  // t
  'M1691.316-1082.413v-62.556h-18.639v-23.235h18.639v-24.767l28.342-5.873v30.64h38.044v23.235h-38.044v63.322c0,13.533,6.383,17.873,13.533,17.873c9.958,0,18.384-6.128,18.384-6.128l8.426,21.193c-5.873,3.83-16.086,9.447-30.384,9.447C1703.827-1039.262,1691.316-1053.305,1691.316-1082.413z'
];

// Clean wordmark group translated to positive local origin (0, 0), width=796.14, height=216.78
function wordmarkGroup(fill, x, y, scale) {
  const paths = WORDMARK_PATHS.map((d) => `      <path d="${d}"/>`).join('\n');
  return `  <g transform="translate(${x} ${y}) scale(${scale}) translate(-963.637 1221.057)" fill="${fill}">\n${paths}\n  </g>`;
}

// ---------------------------------------------------------------------------
// 2. Logo Builders
// ---------------------------------------------------------------------------

function makeMarkSvg({ fill = 'currentColor', irisFill = null, title = 'Sigaint Mark' }) {
  const body = irisFill
    ? `  <g transform="scale(0.12 0.11956)">\n    <path id="outer-eye" fill="${fill}" d="${EYE_OUTER_S_PATH}"/>\n    <path id="iris-ring" fill="${irisFill}" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>\n  </g>`
    : `  <g transform="scale(0.12 0.11956)">\n    <path id="sigaint-eye" fill="${fill}" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>\n  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 76" width="120" height="76" role="img" aria-label="${title}">
  <title>${title}</title>
${body}
</svg>\n`;
}

function makeHorizontalSvg({ fill = 'currentColor', irisFill = null, title = 'Sigaint Logo' }) {
  // Mark occupies x: 0..120, y: 0..76 (inner iris diameter = 28.9 -> gap = 26)
  // Wordmark placed at x: 146, optical vertical center aligned to eye center (y = 38)
  // Wordmark scale 0.305 -> width 242.8, cap-height ~51.8, total height 66.1 -> total width 392 -> viewBox 0 0 400 76
  const mark = irisFill
    ? `  <g transform="scale(0.12 0.11956)">\n    <path id="outer-eye" fill="${fill}" d="${EYE_OUTER_S_PATH}"/>\n    <path id="iris-ring" fill="${irisFill}" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>\n  </g>`
    : `  <g transform="scale(0.12 0.11956)">\n    <path id="sigaint-eye" fill="${fill}" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>\n  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 76" width="400" height="76" role="img" aria-label="${title}">
  <title>${title}</title>
${mark}
${wordmarkGroup(fill, 146, 10.5, 0.305)}
</svg>\n`;
}

function makeStackedSvg({ fill = 'currentColor', irisFill = null, title = 'Sigaint Stacked Logo' }) {
  // viewBox 0 0 240 164
  // Mark centered: width 128, height 81.4 -> x = 56, y = 4
  // Wordmark centered: scale 0.27 -> width 215, height 58.5 -> x = 12.5, y = 102
  const mark = irisFill
    ? `  <g transform="translate(56 4) scale(0.128 0.128)">\n    <path id="outer-eye" fill="${fill}" d="${EYE_OUTER_S_PATH}"/>\n    <path id="iris-ring" fill="${irisFill}" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>\n  </g>`
    : `  <g transform="translate(56 4) scale(0.128 0.128)">\n    <path id="sigaint-eye" fill="${fill}" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>\n  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 164" width="240" height="164" role="img" aria-label="${title}">
  <title>${title}</title>
${mark}
${wordmarkGroup(fill, 12.5, 102, 0.27)}
</svg>\n`;
}

// Micro-tuned 32x32 Favicon (heavier relative stroke & wider apertures for 16px crispness + adaptive theme)
function makeFaviconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="Sigaint Favicon">
  <title>Sigaint Favicon</title>
  <style>
    .bg { fill: #0B0F14; }
    .rim { stroke: #27313E; }
    .arms { fill: #FFFFFF; }
    .iris { fill: #3B9EFF; }
    @media (prefers-color-scheme: light) {
      .bg { fill: #0D131A; }
      .rim { stroke: #0D131A; }
      .arms { fill: #FFFFFF; }
      .iris { fill: #3B9EFF; }
    }
  </style>
  <rect class="bg rim" x="1" y="1" width="30" height="30" rx="7" stroke-width="1"/>
  <!-- Optically bolder micro-tuned S-Eye for 16px-32px legibility -->
  <g transform="translate(3.5 8.2) scale(0.025 0.0246)">
    <path class="arms" d="${EYE_OUTER_S_PATH}"/>
    <path class="iris" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>
  </g>
</svg>\n`;
}

function makeAppIconSvg({ bg, border, topAccent = null, armFill, irisFill = null, title }) {
  const accentLine = topAccent
    ? `  <rect x="156" y="34" width="200" height="8" rx="4" fill="${topAccent}"/>\n`
    : '';
  const mark = irisFill
    ? `  <g transform="translate(64 134) scale(0.384 0.384)">\n    <path fill="${armFill}" d="${EYE_OUTER_S_PATH}"/>\n    <path fill="${irisFill}" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>\n  </g>`
    : `  <g transform="translate(64 134) scale(0.384 0.384)">\n    <path fill="${armFill}" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>\n  </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="${title}">
  <title>${title}</title>
  <rect x="8" y="8" width="496" height="496" rx="104" fill="${bg}" stroke="${border}" stroke-width="8"/>
${accentLine}${mark}
</svg>\n`;
}

function makeSubbrandSvg({ productName, versionBadge = null, dark = true, title }) {
  const fg = dark ? '#E6EDF3' : '#0D131A';
  const markFill = dark ? '#FFFFFF' : '#0D131A';
  const divider = dark ? '#364252' : '#A8B5C4';
  const badgeBg = dark ? 'rgba(34,211,238,0.14)' : '#ECFEFF';
  const badgeStroke = dark ? 'rgba(34,211,238,0.40)' : 'rgba(14,116,144,0.35)';
  const badgeFg = dark ? '#22D3EE' : '#0E7490';
  const width = versionBadge ? 340 : 260;
  const badgeEl = versionBadge
    ? `  <rect x="236" y="16" width="84" height="28" rx="14" fill="${badgeBg}" stroke="${badgeStroke}" stroke-width="1"/>
  <text x="278" y="34.5" text-anchor="middle" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" font-weight="600" fill="${badgeFg}">${versionBadge}</text>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 60" width="${width}" height="60" role="img" aria-label="${title}">
  <title>${title}</title>
  <g transform="translate(4 10) scale(0.064 0.063)">
    <path fill="${markFill}" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>
  </g>
  <line x1="84" y1="14" x2="84" y2="46" stroke="${divider}" stroke-width="1.5"/>
  <text x="102" y="38" font-family="'Plus Jakarta Sans', 'Montserrat', 'Inter', sans-serif" font-size="24" font-weight="700" letter-spacing="-0.4" fill="${fg}">${productName}</text>
${badgeEl}
</svg>\n`;
}

// ---------------------------------------------------------------------------
// 3. Three-Pattern Engineering Suite Builders (Strictly Logo-Free Grids & Arcs)
// ---------------------------------------------------------------------------

// Pattern 1: Clean Precision Engineering Grid (96 x 96 seamless tile — hairlines + subtle micro-dots)
function makeGridPatternSvg({ dark = true }) {
  const line = dark ? '#27313E' : '#D0D9E2';
  const dot = dark ? '#58A6FF' : '#0B63CE';
  const sub = dark ? '#1B232D' : '#E5ECF2';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" fill="none">
  <title>Sigaint Engineering Grid Pattern (${dark ? 'Dark' : 'Light'})</title>
  <!-- 24px minor hairlines -->
  <path d="M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96" stroke="${sub}" stroke-width="1" opacity="${dark ? '0.65' : '0.85'}"/>
  <!-- 96px major border hairline -->
  <path d="M96 0V96M0 96H96" stroke="${line}" stroke-width="1" opacity="${dark ? '0.8' : '0.9'}"/>
  <!-- Subtle intersection dots -->
  <circle cx="48" cy="48" r="1.25" fill="${dot}" opacity="${dark ? '0.35' : '0.28'}"/>
  <circle cx="96" cy="96" r="1.5" fill="${line}" opacity="0.9"/>
</svg>\n`;
}

// Pattern 2: Architectural 32px Blueprint Grid with Crosshair Calibration Ticks (128 x 128)
function makeBlueprintPatternSvg({ dark = true }) {
  const line = dark ? '#27313E' : '#D0D9E2';
  const dot = dark ? '#58A6FF' : '#0B63CE';
  const cross = dark ? '#22D3EE' : '#0E7490';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128" fill="none">
  <title>Sigaint Blueprint Engineering Grid (${dark ? 'Dark' : 'Light'})</title>
  <!-- 32px hairline grid -->
  <path d="M32 0V128M64 0V128M96 0V128M128 0V128M0 32H128M0 64H128M0 96H128M0 128H128" stroke="${line}" stroke-width="1" opacity="${dark ? '0.55' : '0.7'}"/>
  <!-- Precision intersection dots -->
  <circle cx="32" cy="32" r="1.5" fill="${dot}" opacity="${dark ? '0.45' : '0.35'}"/>
  <circle cx="96" cy="96" r="1.5" fill="${dot}" opacity="${dark ? '0.45' : '0.35'}"/>
  <circle cx="96" cy="32" r="1" fill="${line}" opacity="0.9"/>
  <circle cx="32" cy="96" r="1" fill="${line}" opacity="0.9"/>
  <!-- Architectural crosshair calibration tick at (64, 64) -->
  <path d="M58 64H70M64 58V70" stroke="${cross}" stroke-width="1.2" opacity="${dark ? '0.45' : '0.35'}"/>
</svg>\n`;
}

// Pattern 3: Concentric Signal Arcs Backdrop (480 x 480 seamless-friendly hero motif)
function makeSignalArcsSvg({ dark = true }) {
  const c1 = dark ? '#3B9EFF' : '#0B63CE';
  const c2 = dark ? '#22D3EE' : '#0E7490';
  const ring = dark ? '#27313E' : '#D0D9E2';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480" fill="none">
  <title>Sigaint Signal Arcs Backdrop (${dark ? 'Dark' : 'Light'})</title>
  <g opacity="${dark ? '0.42' : '0.35'}">
    <circle cx="240" cy="240" r="64" stroke="${c2}" stroke-width="1" stroke-dasharray="4 6"/>
    <circle cx="240" cy="240" r="116" stroke="${ring}" stroke-width="1"/>
    <circle cx="240" cy="240" r="168" stroke="${c1}" stroke-width="1" stroke-dasharray="2 8"/>
    <circle cx="240" cy="240" r="220" stroke="${ring}" stroke-width="1"/>
    <path d="M240 12V468M12 240H468" stroke="${ring}" stroke-width="1" opacity="0.5"/>
    <path d="M90 240A150 150 0 0 1 390 240" stroke="${c1}" stroke-width="1.25" opacity="0.55"/>
    <path d="M390 240A150 150 0 0 1 90 240" stroke="${c2}" stroke-width="1.25" opacity="0.45"/>
  </g>
</svg>\n`;
}

// ---------------------------------------------------------------------------
// 4. Social / Hero / Brand Specimen Visuals
// ---------------------------------------------------------------------------

function makeOgCardSvg({ dark = true, width = 1200, height = 630, subtitle = 'Linux Consulting  ·  Software Development  ·  Managed Services' }) {
  const bg = dark ? '#0B0F14' : '#FFFFFF';
  const surface = dark ? '#131920' : '#F6F8FA';
  const border = dark ? '#27313E' : '#D0D9E2';
  const fg = dark ? '#E6EDF3' : '#0D131A';
  const muted = dark ? '#8B9BB0' : '#526071';
  const accent = dark ? '#3B9EFF' : '#0B63CE';
  const signal = dark ? '#22D3EE' : '#0E7490';
  const markFill = dark ? '#FFFFFF' : '#0D131A';
  const gridColor = dark ? '#27313E' : '#E1E7EE';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Sigaint Open Graph Banner">
  <title>Sigaint Open Graph Card (${dark ? 'Dark' : 'Light'})</title>
  <defs>
    <linearGradient id="topBar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accent}"/>
      <stop offset="100%" stop-color="${signal}"/>
    </linearGradient>
    <pattern id="bp" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="${gridColor}" stroke-width="1" opacity="${dark ? '0.4' : '0.65'}"/>
      <circle cx="40" cy="40" r="1.2" fill="${accent}" opacity="0.35"/>
    </pattern>
  </defs>

  <rect width="${width}" height="${height}" fill="${bg}"/>
  <rect width="${width}" height="${height}" fill="url(#bp)"/>
  <rect width="${width}" height="6" fill="url(#topBar)"/>

  <!-- Subtle concentric geometric arcs & axis ticks on right (logo-free) -->
  <g transform="translate(${width - 220} ${height / 2})" opacity="${dark ? '0.30' : '0.22'}">
    <circle r="110" fill="none" stroke="${signal}" stroke-width="1.2" stroke-dasharray="4 8"/>
    <circle r="185" fill="none" stroke="${accent}" stroke-width="1.2"/>
    <circle r="260" fill="none" stroke="${border}" stroke-width="1.2" stroke-dasharray="2 10"/>
    <path d="M-280 0H280M0 -280V280" stroke="${border}" stroke-width="1" opacity="0.5"/>
    <circle r="4" fill="${signal}"/>
  </g>

  <!-- Brand Lockup -->
  <g transform="translate(88 168)">
    <g transform="scale(0.165 0.165)">
      <path fill="${markFill}" d="${EYE_OUTER_S_PATH}"/>
      <path fill="${accent}" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>
    </g>
    ${wordmarkGroup(markFill, 198, 14, 0.42)}
  </g>

  <!-- Kicker & Headline -->
  <text x="88" y="346" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="16" font-weight="600" letter-spacing="1.8" fill="${signal}">ARCTIC BLUE &amp; OBSIDIAN  //  PRIMER DESIGN SYSTEM</text>
  <text x="88" y="398" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="30" font-weight="600" fill="${fg}">${subtitle}</text>
  <text x="88" y="444" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="21" fill="${muted}">Deterministic Linux engineering, custom software, and resilient managed infrastructure.</text>

  <!-- Bottom metadata pill bar -->
  <g transform="translate(88 ${height - 102})">
    <rect x="0" y="0" width="212" height="38" rx="8" fill="${surface}" stroke="${border}" stroke-width="1"/>
    <circle cx="20" cy="19" r="5" fill="${dark ? '#3FB950' : '#157347'}"/>
    <text x="36" y="24" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="${fg}">systems: operational</text>

    <rect x="228" y="0" width="188" height="38" rx="8" fill="${surface}" stroke="${border}" stroke-width="1"/>
    <text x="248" y="24" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="${muted}">sigaint.com.au</text>
  </g>
</svg>\n`;
}

function makeHeroBgDarkSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" role="img" aria-label="Sigaint Obsidian Hero Backdrop">
  <title>Sigaint Obsidian Hero Backdrop</title>
  <defs>
    <radialGradient id="glowBlue" cx="76%" cy="32%" r="48%">
      <stop offset="0%" stop-color="#3B9EFF" stop-opacity="0.16"/>
      <stop offset="60%" stop-color="#22D3EE" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#0B0F14" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid48" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#27313E" stroke-width="1" opacity="0.38"/>
      <circle cx="48" cy="48" r="1.2" fill="#58A6FF" opacity="0.32"/>
    </pattern>
    <linearGradient id="accentTop" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3B9EFF"/>
      <stop offset="100%" stop-color="#22D3EE"/>
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="#0B0F14"/>
  <rect width="1920" height="1080" fill="url(#grid48)"/>
  <rect width="1920" height="1080" fill="url(#glowBlue)"/>
  <rect width="1920" height="4" fill="url(#accentTop)"/>
  <g transform="translate(1480 540)" opacity="0.28">
    <circle r="180" fill="none" stroke="#22D3EE" stroke-width="1.5" stroke-dasharray="4 10"/>
    <circle r="310" fill="none" stroke="#3B9EFF" stroke-width="1.2"/>
    <circle r="440" fill="none" stroke="#27313E" stroke-width="1.2"/>
    <circle r="570" fill="none" stroke="#27313E" stroke-width="1" stroke-dasharray="2 12"/>
    <path d="M-600 0H600M0 -600V600" stroke="#27313E" stroke-width="1" opacity="0.5"/>
    <circle r="5" fill="#22D3EE" opacity="0.7"/>
  </g>
</svg>\n`;
}

// Single-glance visual Brand Reference Sheet (1920x1080) for Humans & Multimodal AI Vision
function makeBrandSheetSvg() {
  const swatches = [
    { name: 'Obsidian Canvas', hex: '#0B0F14', role: '--bgColor-default (Dark)', border: '#27313E', ink: '#E6EDF3' },
    { name: 'Obsidian Surface', hex: '#131920', role: '--bgColor-muted (Dark)', border: '#27313E', ink: '#E6EDF3' },
    { name: 'Crisp White', hex: '#FFFFFF', role: '--bgColor-default (Light)', border: '#D0D9E2', ink: '#0D131A' },
    { name: 'Arctic Blue Dark', hex: '#58A6FF', role: '--fgColor-accent (Dark)', border: '#58A6FF', ink: '#040911' },
    { name: 'Arctic CTA Fill', hex: '#1765D8', role: '--bgColor-accent-emphasis', border: '#3B9EFF', ink: '#FFFFFF' },
    { name: 'Arctic Blue Light', hex: '#0B63CE', role: '--fgColor-accent (Light)', border: '#0B63CE', ink: '#FFFFFF' },
    { name: 'Ice Cyan Signal', hex: '#22D3EE', role: '--sigaint-fgColor-signal', border: '#22D3EE', ink: '#04151A' },
    { name: 'Emerald Success', hex: '#3FB950', role: '--fgColor-success', border: '#3FB950', ink: '#041509' },
    { name: 'Amber Attention', hex: '#E3B341', role: '--fgColor-attention', border: '#E3B341', ink: '#1A1100' },
    { name: 'Crimson Danger', hex: '#F85149', role: '--fgColor-danger', border: '#F85149', ink: '#FFFFFF' }
  ];

  const swatchCards = swatches
    .map((s, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      const x = 80 + col * 356;
      const y = 516 + row * 124;
      return `  <g transform="translate(${x} ${y})">
    <rect width="336" height="106" rx="10" fill="#131920" stroke="#27313E" stroke-width="1.2"/>
    <rect x="14" y="14" width="78" height="78" rx="8" fill="${s.hex}" stroke="${s.border}" stroke-width="1"/>
    <text x="108" y="38" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="17" font-weight="700" fill="#E6EDF3">${s.name}</text>
    <text x="108" y="63" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="15" font-weight="600" fill="#58A6FF">${s.hex}</text>
    <text x="108" y="86" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="12" fill="#8B9BB0">${s.role}</text>
  </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" role="img" aria-label="Sigaint Design System v3.0 Brand Reference Sheet">
  <title>Sigaint Design System v3.0 — Brand Reference Sheet</title>
  <defs>
    <linearGradient id="sheetAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3B9EFF"/>
      <stop offset="100%" stop-color="#22D3EE"/>
    </linearGradient>
    <pattern id="sheetGrid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#27313E" stroke-width="1" opacity="0.32"/>
    </pattern>
  </defs>

  <rect width="1920" height="1080" fill="#0B0F14"/>
  <rect width="1920" height="1080" fill="url(#sheetGrid)"/>
  <rect width="1920" height="6" fill="url(#sheetAccent)"/>

  <!-- Header -->
  <text x="80" y="72" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="15" font-weight="600" letter-spacing="2" fill="#22D3EE">SIGAINT DESIGN SYSTEM v3.0  //  PRIMER PRINCIPLES · DAISYUI v5 COMPONENTS</text>
  <text x="80" y="122" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="42" font-weight="700" fill="#E6EDF3">Arctic Blue &amp; Obsidian — Brand Reference Sheet</text>
  <text x="80" y="156" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="18" fill="#8B9BB0">Linux Consulting · Software Development · Managed Services   |   Lucide 1.5px Icons · Dual Density · WCAG AA/AAA Verified</text>

  <!-- Row 1: Logo Variants -->
  <!-- Panel A: Dark Primary Monochrome -->
  <rect x="80" y="196" width="564" height="252" rx="12" fill="#070A0E" stroke="#27313E" stroke-width="1.2"/>
  <text x="108" y="230" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#8B9BB0">PRIMARY DARK LOCKUP (MONOCHROME)</text>
  <g transform="translate(132 276)">
    <g transform="scale(0.135 0.135)">
      <path fill="#FFFFFF" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>
    </g>
    ${wordmarkGroup('#FFFFFF', 162, 12, 0.34)}
  </g>
  <text x="108" y="424" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="12" fill="#6B7E96">sigaint-horizontal-dark.svg  ·  Navbars, Docs, Print</text>

  <!-- Panel B: Light Primary Monochrome -->
  <rect x="678" y="196" width="564" height="252" rx="12" fill="#FFFFFF" stroke="#D0D9E2" stroke-width="1.2"/>
  <text x="706" y="230" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#526071">PRIMARY LIGHT LOCKUP (MONOCHROME)</text>
  <g transform="translate(730 276)">
    <g transform="scale(0.135 0.135)">
      <path fill="#0D131A" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>
    </g>
    ${wordmarkGroup('#0D131A', 162, 12, 0.34)}
  </g>
  <text x="706" y="424" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="12" fill="#526071">sigaint-horizontal-light.svg  ·  Light UI, Proposals</text>

  <!-- Panel C: Approved Accent-Iris & Sub-Brand -->
  <rect x="1276" y="196" width="564" height="252" rx="12" fill="#131920" stroke="#27313E" stroke-width="1.2"/>
  <rect x="1286" y="196" width="544" height="3" rx="1.5" fill="url(#sheetAccent)"/>
  <text x="1304" y="230" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#58A6FF">ACCENT-IRIS HERO MARK &amp; SUB-BRAND LOCKUP</text>
  <g transform="translate(1312 262) scale(0.115 0.115)">
    <path fill="#FFFFFF" d="${EYE_OUTER_S_PATH}"/>
    <path fill="#3B9EFF" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>
  </g>
  <g transform="translate(1470 262) scale(0.115 0.115)">
    <path fill="#FFFFFF" d="${EYE_OUTER_S_PATH}"/>
    <path fill="#22D3EE" fill-rule="evenodd" d="${EYE_IRIS_RING_PATH}"/>
  </g>
  <!-- Subbrand preview -->
  <rect x="1304" y="356" width="496" height="58" rx="8" fill="#0B0F14" stroke="#27313E" stroke-width="1"/>
  <g transform="translate(1324 371) scale(0.045 0.045)">
    <path fill="#FFFFFF" fill-rule="evenodd" d="${EYE_FULL_PATH}"/>
  </g>
  <line x1="1384" y1="371" x2="1384" y2="399" stroke="#364252" stroke-width="1.5"/>
  <text x="1400" y="392" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="20" font-weight="700" fill="#E6EDF3">Sarissa</text>
  <rect x="1486" y="372" width="74" height="26" rx="13" fill="rgba(34,211,238,0.14)" stroke="rgba(34,211,238,0.4)" stroke-width="1"/>
  <text x="1523" y="390" text-anchor="middle" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="12" fill="#22D3EE">v3.0.0</text>
  <text x="1584" y="390" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="12" fill="#8B9BB0">[Mark] | Product</text>

  <!-- Row 2: Color Palette Swatches -->
  <text x="80" y="494" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" font-weight="600" letter-spacing="1.5" fill="#8B9BB0">SEMANTIC COLOR SYSTEM (ARCTIC BLUE &amp; OBSIDIAN)</text>
${swatchCards}

  <!-- Row 3: Typography, Patterns & CLI Summary -->
  <rect x="80" y="786" width="580" height="232" rx="12" fill="#131920" stroke="#27313E" stroke-width="1.2"/>
  <text x="108" y="820" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#22D3EE">HYBRID ENGINEERING TYPOGRAPHY</text>
  <text x="108" y="866" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="28" font-weight="700" fill="#E6EDF3">Display: Arboria / Plus Jakarta Sans</text>
  <text x="108" y="904" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="18" fill="#8B9BB0">UI Body: Inter / system-ui (4px Primer grid)</text>
  <rect x="108" y="928" width="524" height="62" rx="8" fill="#070A0E" stroke="#27313E" stroke-width="1"/>
  <text x="128" y="955" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="#22D3EE">$ systemctl status sigaint-edge.service</text>
  <text x="128" y="977" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#3FB950">● active (running)  ·  198.51.100.42  ·  99.998% uptime</text>

  <rect x="688" y="786" width="544" height="232" rx="12" fill="#131920" stroke="#27313E" stroke-width="1.2"/>
  <text x="716" y="820" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#58A6FF">3-PATTERN SUITE &amp; GUARDRAILS</text>
  <text x="716" y="858" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="16" font-weight="600" fill="#E6EDF3">01 · Precision Engineering Grid (24px/96px logo-free hairlines)</text>
  <text x="716" y="892" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="16" font-weight="600" fill="#E6EDF3">02 · 32px Blueprint Grid (crosshair ticks for architecture &amp; docs)</text>
  <text x="716" y="926" font-family="'Inter', 'DejaVu Sans', sans-serif" font-size="16" font-weight="600" fill="#E6EDF3">03 · Concentric Signal Arcs (editorial &amp; status backdrops)</text>
  <text x="716" y="974" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#8B9BB0">Clearspace: 1x = inner iris diameter  ·  Min lockup: 96px</text>
  <text x="716" y="996" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#8B9BB0">Never place patterns behind tables, logs, or dense copy</text>

  <rect x="1260" y="786" width="580" height="232" rx="12" fill="#131920" stroke="#27313E" stroke-width="1.2"/>
  <text x="1288" y="820" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" fill="#3FB950">MULTI-STACK &amp; AI CONSUMPTION</text>
  <text x="1288" y="858" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="#E6EDF3">dist/css/sigaint-daisyui-plugin.css (DaisyUI v5 @plugin)</text>
  <text x="1288" y="886" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="#E6EDF3">dist/css/sigaint-daisyui.css        (DaisyUI v5 CDN)</text>
  <text x="1288" y="914" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="#E6EDF3">dist/css/sigaint-primer.css         (Primer CSS Tokens)</text>
  <text x="1288" y="942" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="#E6EDF3">cli/themes/* + diagrams/*           (Linux CLI + Mermaid)</text>
  <text x="1288" y="978" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="14" fill="#58A6FF">llms.txt · AGENTS.md · skills/sigaint-design/SKILL.md</text>
</svg>\n`;
}

// ---------------------------------------------------------------------------
// 5. Write All Master SVGs
// ---------------------------------------------------------------------------

const svgWrites = [
  // Marks
  [DIRS.logoSvg, 'sigaint-mark.svg', makeMarkSvg({ fill: 'currentColor', title: 'Sigaint Mark (currentColor)' })],
  [DIRS.logoSvg, 'sigaint-mark-dark.svg', makeMarkSvg({ fill: '#FFFFFF', title: 'Sigaint Mark (Dark Background)' })],
  [DIRS.logoSvg, 'sigaint-mark-light.svg', makeMarkSvg({ fill: '#0D131A', title: 'Sigaint Mark (Light Background)' })],
  [DIRS.logoSvg, 'sigaint-mark-accent-dark.svg', makeMarkSvg({ fill: '#FFFFFF', irisFill: '#3B9EFF', title: 'Sigaint Mark Accent-Iris Arctic Blue (Dark)' })],
  [DIRS.logoSvg, 'sigaint-mark-accent-light.svg', makeMarkSvg({ fill: '#0D131A', irisFill: '#0B63CE', title: 'Sigaint Mark Accent-Iris Arctic Blue (Light)' })],
  [DIRS.logoSvg, 'sigaint-mark-signal-dark.svg', makeMarkSvg({ fill: '#FFFFFF', irisFill: '#22D3EE', title: 'Sigaint Mark Accent-Iris Ice Cyan (Dark)' })],

  // Horizontal Lockups
  [DIRS.logoSvg, 'sigaint-horizontal.svg', makeHorizontalSvg({ fill: 'currentColor', title: 'Sigaint Horizontal Logo (currentColor)' })],
  [DIRS.logoSvg, 'sigaint-horizontal-dark.svg', makeHorizontalSvg({ fill: '#FFFFFF', title: 'Sigaint Horizontal Logo (Dark Background)' })],
  [DIRS.logoSvg, 'sigaint-horizontal-light.svg', makeHorizontalSvg({ fill: '#0D131A', title: 'Sigaint Horizontal Logo (Light Background)' })],
  [DIRS.logoSvg, 'sigaint-horizontal-accent-dark.svg', makeHorizontalSvg({ fill: '#FFFFFF', irisFill: '#3B9EFF', title: 'Sigaint Horizontal Logo Accent-Iris (Dark)' })],
  [DIRS.logoSvg, 'sigaint-horizontal-accent-light.svg', makeHorizontalSvg({ fill: '#0D131A', irisFill: '#0B63CE', title: 'Sigaint Horizontal Logo Accent-Iris (Light)' })],

  // Stacked Lockups
  [DIRS.logoSvg, 'sigaint-stacked.svg', makeStackedSvg({ fill: 'currentColor', title: 'Sigaint Stacked Logo (currentColor)' })],
  [DIRS.logoSvg, 'sigaint-stacked-dark.svg', makeStackedSvg({ fill: '#FFFFFF', title: 'Sigaint Stacked Logo (Dark Background)' })],
  [DIRS.logoSvg, 'sigaint-stacked-light.svg', makeStackedSvg({ fill: '#0D131A', title: 'Sigaint Stacked Logo (Light Background)' })],

  // Favicons & App Icons
  [DIRS.logoSvg, 'sigaint-favicon.svg', makeFaviconSvg()],
  [DIRS.logoSvg, 'sigaint-app-icon-dark.svg', makeAppIconSvg({ bg: '#0B0F14', border: '#27313E', armFill: '#FFFFFF', title: 'Sigaint App Icon Monochrome Dark' })],
  [DIRS.logoSvg, 'sigaint-app-icon-light.svg', makeAppIconSvg({ bg: '#FFFFFF', border: '#D0D9E2', armFill: '#0D131A', title: 'Sigaint App Icon Monochrome Light' })],
  [DIRS.logoSvg, 'sigaint-app-icon-obsidian.svg', makeAppIconSvg({ bg: '#0B0F14', border: '#27313E', topAccent: '#3B9EFF', armFill: '#FFFFFF', irisFill: '#3B9EFF', title: 'Sigaint App Icon Obsidian Accent' })],

  // Sub-Brand Lockups
  [DIRS.logoSvg, 'sigaint-subbrand-sarissa-dark.svg', makeSubbrandSvg({ productName: 'Sarissa', versionBadge: 'v3.0', dark: true, title: 'Sigaint Sarissa Sub-Brand Lockup (Dark)' })],
  [DIRS.logoSvg, 'sigaint-subbrand-sarissa-light.svg', makeSubbrandSvg({ productName: 'Sarissa', versionBadge: 'v3.0', dark: false, title: 'Sigaint Sarissa Sub-Brand Lockup (Light)' })],
  [DIRS.logoSvg, 'sigaint-subbrand-template.svg', makeSubbrandSvg({ productName: 'Product', versionBadge: 'beta', dark: true, title: 'Sigaint Sub-Brand Lockup Template' })],

  // 3-Pattern Engineering Suite (Strictly Logo-Free)
  [DIRS.patSvg, 'sigaint-pattern-grid-dark.svg', makeGridPatternSvg({ dark: true })],
  [DIRS.patSvg, 'sigaint-pattern-grid-light.svg', makeGridPatternSvg({ dark: false })],
  [DIRS.patSvg, 'sigaint-pattern-blueprint-dark.svg', makeBlueprintPatternSvg({ dark: true })],
  [DIRS.patSvg, 'sigaint-pattern-blueprint-light.svg', makeBlueprintPatternSvg({ dark: false })],
  [DIRS.patSvg, 'sigaint-pattern-signal-arcs-dark.svg', makeSignalArcsSvg({ dark: true })],
  [DIRS.patSvg, 'sigaint-pattern-signal-arcs-light.svg', makeSignalArcsSvg({ dark: false })],

  // Social / Hero / Brand Sheet
  [DIRS.social, 'sigaint-og-dark.svg', makeOgCardSvg({ dark: true, width: 1200, height: 630 })],
  [DIRS.social, 'sigaint-og-light.svg', makeOgCardSvg({ dark: false, width: 1200, height: 630 })],
  [DIRS.social, 'sigaint-github-banner.svg', makeOgCardSvg({ dark: true, width: 1280, height: 640, subtitle: 'Open-Source Linux Tooling  ·  Engineering  ·  Managed Cloud' })],
  [DIRS.social, 'sigaint-hero-bg-dark.svg', makeHeroBgDarkSvg()],
  [DIRS.social, 'sigaint-brand-sheet.svg', makeBrandSheetSvg()]
];

for (const [dir, file, content] of svgWrites) {
  fs.writeFileSync(path.join(dir, file), content, 'utf8');
}
console.log(`Generated ${svgWrites.length} master SVG assets.`);

// ---------------------------------------------------------------------------
// 6. Export Multi-Resolution PNGs via ImageMagick (`magick`)
// ---------------------------------------------------------------------------

function renderPng(svgAbs, pngAbs, width, height, bg = 'none') {
  const args = [
    '-background', bg,
    '-density', '300',
    svgAbs,
    '-resize', `${width}x${height}!`,
    '-strip',
    `PNG32:${pngAbs}`
  ];
  execFileSync('magick', args, { stdio: 'pipe' });
}

const pngJobs = [
  // Favicons & App Icons
  [path.join(DIRS.logoSvg, 'sigaint-favicon.svg'), path.join(DIRS.logoPng, 'favicon-16.png'), 16, 16],
  [path.join(DIRS.logoSvg, 'sigaint-favicon.svg'), path.join(DIRS.logoPng, 'favicon-32.png'), 32, 32],
  [path.join(DIRS.logoSvg, 'sigaint-app-icon-obsidian.svg'), path.join(DIRS.logoPng, 'apple-touch-icon-180.png'), 180, 180],
  [path.join(DIRS.logoSvg, 'sigaint-app-icon-obsidian.svg'), path.join(DIRS.logoPng, 'icon-192.png'), 192, 192],
  [path.join(DIRS.logoSvg, 'sigaint-app-icon-obsidian.svg'), path.join(DIRS.logoPng, 'icon-512.png'), 512, 512],
  [path.join(DIRS.logoSvg, 'sigaint-app-icon-dark.svg'), path.join(DIRS.logoPng, 'app-icon-dark-512.png'), 512, 512],
  [path.join(DIRS.logoSvg, 'sigaint-app-icon-light.svg'), path.join(DIRS.logoPng, 'app-icon-light-512.png'), 512, 512],

  // Marks
  [path.join(DIRS.logoSvg, 'sigaint-mark-dark.svg'), path.join(DIRS.logoPng, 'sigaint-mark-dark-480.png'), 480, 304],
  [path.join(DIRS.logoSvg, 'sigaint-mark-light.svg'), path.join(DIRS.logoPng, 'sigaint-mark-light-480.png'), 480, 304],
  [path.join(DIRS.logoSvg, 'sigaint-mark-accent-dark.svg'), path.join(DIRS.logoPng, 'sigaint-mark-accent-dark-480.png'), 480, 304],
  [path.join(DIRS.logoSvg, 'sigaint-mark-signal-dark.svg'), path.join(DIRS.logoPng, 'sigaint-mark-signal-dark-480.png'), 480, 304],

  // Horizontal Lockups
  [path.join(DIRS.logoSvg, 'sigaint-horizontal-dark.svg'), path.join(DIRS.logoPng, 'sigaint-horizontal-dark-800.png'), 800, 152],
  [path.join(DIRS.logoSvg, 'sigaint-horizontal-light.svg'), path.join(DIRS.logoPng, 'sigaint-horizontal-light-800.png'), 800, 152],
  [path.join(DIRS.logoSvg, 'sigaint-horizontal-accent-dark.svg'), path.join(DIRS.logoPng, 'sigaint-horizontal-accent-dark-800.png'), 800, 152],
  [path.join(DIRS.logoSvg, 'sigaint-horizontal-accent-light.svg'), path.join(DIRS.logoPng, 'sigaint-horizontal-accent-light-800.png'), 800, 152],

  // Stacked Lockups
  [path.join(DIRS.logoSvg, 'sigaint-stacked-dark.svg'), path.join(DIRS.logoPng, 'sigaint-stacked-dark-480.png'), 480, 328],
  [path.join(DIRS.logoSvg, 'sigaint-stacked-light.svg'), path.join(DIRS.logoPng, 'sigaint-stacked-light-480.png'), 480, 328],

  // Patterns (2x seamless tiles)
  [path.join(DIRS.patSvg, 'sigaint-pattern-grid-dark.svg'), path.join(DIRS.patPng, 'sigaint-pattern-grid-dark.png'), 192, 192],
  [path.join(DIRS.patSvg, 'sigaint-pattern-grid-light.svg'), path.join(DIRS.patPng, 'sigaint-pattern-grid-light.png'), 192, 192],
  [path.join(DIRS.patSvg, 'sigaint-pattern-blueprint-dark.svg'), path.join(DIRS.patPng, 'sigaint-pattern-blueprint-dark.png'), 256, 256],
  [path.join(DIRS.patSvg, 'sigaint-pattern-blueprint-light.svg'), path.join(DIRS.patPng, 'sigaint-pattern-blueprint-light.png'), 256, 256],
  [path.join(DIRS.patSvg, 'sigaint-pattern-signal-arcs-dark.svg'), path.join(DIRS.patPng, 'sigaint-pattern-signal-arcs-dark.png'), 960, 960],
  [path.join(DIRS.patSvg, 'sigaint-pattern-signal-arcs-light.svg'), path.join(DIRS.patPng, 'sigaint-pattern-signal-arcs-light.png'), 960, 960],

  // Social, Hero & Brand Sheet
  [path.join(DIRS.social, 'sigaint-og-dark.svg'), path.join(DIRS.social, 'sigaint-og-dark.png'), 1200, 630, '#0B0F14'],
  [path.join(DIRS.social, 'sigaint-og-light.svg'), path.join(DIRS.social, 'sigaint-og-light.png'), 1200, 630, '#FFFFFF'],
  [path.join(DIRS.social, 'sigaint-github-banner.svg'), path.join(DIRS.social, 'sigaint-github-banner.png'), 1280, 640, '#0B0F14'],
  [path.join(DIRS.social, 'sigaint-hero-bg-dark.svg'), path.join(DIRS.social, 'sigaint-hero-bg-dark.png'), 1920, 1080, '#0B0F14'],
  [path.join(DIRS.social, 'sigaint-brand-sheet.svg'), path.join(DIRS.social, 'sigaint-brand-sheet.png'), 1920, 1080, '#0B0F14']
];

for (const [src, dest, w, h, bg] of pngJobs) {
  renderPng(src, dest, w, h, bg || 'none');
}
console.log(`Rendered ${pngJobs.length} raster PNG assets via ImageMagick.`);

// ---------------------------------------------------------------------------
// 7. Generate Machine-Readable assets/MANIFEST.json
// ---------------------------------------------------------------------------

const manifest = {
  $meta: {
    name: 'Sigaint Brand Asset Manifest',
    version: '3.0.0',
    palette: 'Arctic Blue & Obsidian',
    clearspaceRule: '1x = inner iris ring diameter (28.9 units on 120x76 mark viewBox)',
    minimumDigitalWidthsPx: {
      favicon: 16,
      standaloneMark: 24,
      horizontalLockup: 96,
      stackedLockup: 80
    }
  },
  logos: {
    marks: [
      { id: 'mark-adaptive', path: 'assets/logos/svg/sigaint-mark.svg', format: 'svg', theme: 'currentColor', usage: 'Inline SVG in CSS/React/HTML UI inheriting --fgColor-default', approvedFor: ['navbar', 'inline-ui', 'docs'] },
      { id: 'mark-dark', path: 'assets/logos/svg/sigaint-mark-dark.svg', png: 'assets/logos/png/sigaint-mark-dark-480.png', format: 'svg', theme: 'dark', usage: 'Monochrome white S-Eye mark for Obsidian dark surfaces', approvedFor: ['navbar', 'console', 'footer'] },
      { id: 'mark-light', path: 'assets/logos/svg/sigaint-mark-light.svg', png: 'assets/logos/png/sigaint-mark-light-480.png', format: 'svg', theme: 'light', usage: 'Monochrome dark ink S-Eye mark for light surfaces and print', approvedFor: ['navbar', 'docs', 'print'] },
      { id: 'mark-accent-dark', path: 'assets/logos/svg/sigaint-mark-accent-dark.svg', png: 'assets/logos/png/sigaint-mark-accent-dark-480.png', format: 'svg', theme: 'dark', usage: 'Dual-tone white S-arms + Arctic Blue iris for hero banners, splash screens, social avatars', approvedFor: ['hero', 'splash', 'social-avatar'], avoid: ['dense-navbar', 'print'] },
      { id: 'mark-accent-light', path: 'assets/logos/svg/sigaint-mark-accent-light.svg', format: 'svg', theme: 'light', usage: 'Dual-tone dark ink S-arms + Arctic Blue iris for light hero/marketing visuals', approvedFor: ['hero', 'splash'], avoid: ['dense-navbar', 'print'] },
      { id: 'mark-signal-dark', path: 'assets/logos/svg/sigaint-mark-signal-dark.svg', png: 'assets/logos/png/sigaint-mark-signal-dark-480.png', format: 'svg', theme: 'dark', usage: 'Dual-tone white S-arms + Ice Cyan iris for telemetry & security hero contexts', approvedFor: ['hero', 'telemetry-splash'] }
    ],
    horizontal: [
      { id: 'horizontal-adaptive', path: 'assets/logos/svg/sigaint-horizontal.svg', format: 'svg', theme: 'currentColor', minWidthPx: 96, usage: 'Primary inline SVG horizontal lockup inheriting text color' },
      { id: 'horizontal-dark', path: 'assets/logos/svg/sigaint-horizontal-dark.svg', png: 'assets/logos/png/sigaint-horizontal-dark-800.png', format: 'svg', theme: 'dark', minWidthPx: 96, usage: 'Primary monochrome horizontal lockup for dark headers and apps' },
      { id: 'horizontal-light', path: 'assets/logos/svg/sigaint-horizontal-light.svg', png: 'assets/logos/png/sigaint-horizontal-light-800.png', format: 'svg', theme: 'light', minWidthPx: 96, usage: 'Primary monochrome horizontal lockup for light headers, docs, and proposals' },
      { id: 'horizontal-accent-dark', path: 'assets/logos/svg/sigaint-horizontal-accent-dark.svg', png: 'assets/logos/png/sigaint-horizontal-accent-dark-800.png', format: 'svg', theme: 'dark', minWidthPx: 140, usage: 'Approved Accent-Iris horizontal lockup for hero sections and covers' },
      { id: 'horizontal-accent-light', path: 'assets/logos/svg/sigaint-horizontal-accent-light.svg', png: 'assets/logos/png/sigaint-horizontal-accent-light-800.png', format: 'svg', theme: 'light', minWidthPx: 140, usage: 'Approved Accent-Iris horizontal lockup for light hero banners' }
    ],
    stacked: [
      { id: 'stacked-adaptive', path: 'assets/logos/svg/sigaint-stacked.svg', format: 'svg', theme: 'currentColor', minWidthPx: 80, usage: 'Vertical stacked lockup for square cards, splash screens, and print covers' },
      { id: 'stacked-dark', path: 'assets/logos/svg/sigaint-stacked-dark.svg', png: 'assets/logos/png/sigaint-stacked-dark-480.png', format: 'svg', theme: 'dark', minWidthPx: 80, usage: 'Stacked white lockup for dark square placements' },
      { id: 'stacked-light', path: 'assets/logos/svg/sigaint-stacked-light.svg', png: 'assets/logos/png/sigaint-stacked-light-480.png', format: 'svg', theme: 'light', minWidthPx: 80, usage: 'Stacked dark ink lockup for light square placements' }
    ],
    faviconsAndAppIcons: [
      { id: 'favicon-svg', path: 'assets/logos/svg/sigaint-favicon.svg', format: 'svg', usage: 'Primary adaptive SVG favicon with micro-tuned stroke geometry' },
      { id: 'favicon-16', path: 'assets/logos/png/favicon-16.png', format: 'png', width: 16, height: 16 },
      { id: 'favicon-32', path: 'assets/logos/png/favicon-32.png', format: 'png', width: 32, height: 32 },
      { id: 'apple-touch-180', path: 'assets/logos/png/apple-touch-icon-180.png', format: 'png', width: 180, height: 180 },
      { id: 'pwa-192', path: 'assets/logos/png/icon-192.png', format: 'png', width: 192, height: 192 },
      { id: 'pwa-512', path: 'assets/logos/png/icon-512.png', format: 'png', width: 512, height: 512 },
      { id: 'app-icon-obsidian', path: 'assets/logos/svg/sigaint-app-icon-obsidian.svg', format: 'svg', theme: 'dark', usage: 'Flagship rounded app icon with Arctic Blue iris & top accent bar' },
      { id: 'app-icon-dark', path: 'assets/logos/svg/sigaint-app-icon-dark.svg', png: 'assets/logos/png/app-icon-dark-512.png', format: 'svg', theme: 'dark', usage: 'Monochrome dark app icon' },
      { id: 'app-icon-light', path: 'assets/logos/svg/sigaint-app-icon-light.svg', png: 'assets/logos/png/app-icon-light-512.png', format: 'svg', theme: 'light', usage: 'Monochrome light app icon' }
    ],
    subbrands: [
      { id: 'subbrand-sarissa-dark', path: 'assets/logos/svg/sigaint-subbrand-sarissa-dark.svg', format: 'svg', theme: 'dark', usage: 'Reference sub-brand lockup ([Mark] | Product + version pill)' },
      { id: 'subbrand-sarissa-light', path: 'assets/logos/svg/sigaint-subbrand-sarissa-light.svg', format: 'svg', theme: 'light', usage: 'Light reference sub-brand lockup' },
      { id: 'subbrand-template', path: 'assets/logos/svg/sigaint-subbrand-template.svg', format: 'svg', theme: 'dark', usage: 'Template SVG for creating new Sigaint product sub-brand lockups' }
    ]
  },
  patterns: [
    { id: 'pattern-grid-dark', path: 'assets/patterns/svg/sigaint-pattern-grid-dark.svg', png: 'assets/patterns/png/sigaint-pattern-grid-dark.png', tilePx: [96, 96], theme: 'dark', recommendedOpacity: 'pre-calibrated inside SVG (logo-free architectural grid)', usage: 'Dark hero banners, empty states, perimeter block pages', avoid: ['data-tables', 'logs', 'body-copy'] },
    { id: 'pattern-grid-light', path: 'assets/patterns/svg/sigaint-pattern-grid-light.svg', png: 'assets/patterns/png/sigaint-pattern-grid-light.png', tilePx: [96, 96], theme: 'light', usage: 'Light hero headers, consulting cards, and empty states', avoid: ['data-tables', 'body-copy'] },
    { id: 'pattern-blueprint-dark', path: 'assets/patterns/svg/sigaint-pattern-blueprint-dark.svg', png: 'assets/patterns/png/sigaint-pattern-blueprint-dark.png', tilePx: [128, 128], theme: 'dark', usage: 'Engineering hero sections, architecture docs, technical cards (crosshair calibration grid)' },
    { id: 'pattern-blueprint-light', path: 'assets/patterns/svg/sigaint-pattern-blueprint-light.svg', png: 'assets/patterns/png/sigaint-pattern-blueprint-light.png', tilePx: [128, 128], theme: 'light', usage: 'Light engineering documentation headers and consulting diagrams (crosshair calibration grid)' },
    { id: 'pattern-signal-arcs-dark', path: 'assets/patterns/svg/sigaint-pattern-signal-arcs-dark.svg', png: 'assets/patterns/png/sigaint-pattern-signal-arcs-dark.png', tilePx: [480, 480], theme: 'dark', usage: 'Focal editorial hero backdrop and security/status banners' },
    { id: 'pattern-signal-arcs-light', path: 'assets/patterns/svg/sigaint-pattern-signal-arcs-light.svg', png: 'assets/patterns/png/sigaint-pattern-signal-arcs-light.png', tilePx: [480, 480], theme: 'light', usage: 'Light editorial hero focal backdrop' }
  ],
  socialAndReference: [
    { id: 'og-dark', path: 'assets/social/sigaint-og-dark.svg', png: 'assets/social/sigaint-og-dark.png', width: 1200, height: 630, theme: 'dark', usage: 'Default Open Graph / link preview card (dark flagship)' },
    { id: 'og-light', path: 'assets/social/sigaint-og-light.svg', png: 'assets/social/sigaint-og-light.png', width: 1200, height: 630, theme: 'light', usage: 'Light Open Graph / consulting article share card' },
    { id: 'github-banner', path: 'assets/social/sigaint-github-banner.svg', png: 'assets/social/sigaint-github-banner.png', width: 1280, height: 640, theme: 'dark', usage: 'GitHub organization & repository social preview image' },
    { id: 'hero-bg-dark', path: 'assets/social/sigaint-hero-bg-dark.svg', png: 'assets/social/sigaint-hero-bg-dark.png', width: 1920, height: 1080, theme: 'dark', usage: '16:9 Obsidian hero & slide-deck cover backdrop' },
    { id: 'brand-sheet', path: 'assets/social/sigaint-brand-sheet.svg', png: 'assets/social/sigaint-brand-sheet.png', width: 1920, height: 1080, theme: 'dark', usage: 'Single-frame brand overview sheet for humans and multimodal AI vision prompts' }
  ]
};

fs.writeFileSync(
  path.join(ROOT, 'assets', 'MANIFEST.json'),
  JSON.stringify(manifest, null, 2) + '\n',
  'utf8'
);
console.log('Generated assets/MANIFEST.json.');
