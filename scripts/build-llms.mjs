#!/usr/bin/env node
/**
 * Sigaint Design System v3.0 — AI Pack & Portable Skill Sync Builder
 * 1. Syncs canonical reference files into skills/sigaint-design/references/ so the
 *    portable Agent Skill works self-contained inside any external project (e.g. fairway).
 * 2. Concatenates canonical AI instructions, token cheatsheet, recipes, voice guide,
 *    asset manifest, and resolved tokens into llms-full.txt.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8').trim();
}

// 1. Sync self-contained reference files into skills/sigaint-design/references/
const SKILL_REFS_DIR = path.join(ROOT, 'skills', 'sigaint-design', 'references');
fs.mkdirSync(SKILL_REFS_DIR, { recursive: true });

const skillCopies = [
  ['ai/system-prompt.md', 'system-prompt.md'],
  ['ai/primer-patterns.md', 'primer-patterns.md'],
  ['ai/token-cheatsheet.md', 'token-cheatsheet.md'],
  ['ai/component-recipes.md', 'component-recipes.md'],
  ['ai/brand-voice-and-ux.md', 'brand-voice-and-ux.md'],
  ['dist/json/tokens.flat.json', 'tokens.flat.json'],
  ['assets/MANIFEST.json', 'MANIFEST.json'],
  ['cli/ansi-palette.json', 'ansi-palette.json']
];

for (const [srcRel, destName] of skillCopies) {
  fs.copyFileSync(path.join(ROOT, srcRel), path.join(SKILL_REFS_DIR, destName));
}
console.log(`Synced ${skillCopies.length} self-contained reference files to skills/sigaint-design/references/.`);

const sections = [
  ['INDEX (llms.txt)', read('llms.txt')],
  ['AI SYSTEM PROMPT & HARD INVARIANTS (ai/system-prompt.md)', read('ai/system-prompt.md')],
  ['PRIMER UI PATTERNS & PLACEMENT (ai/primer-patterns.md)', read('ai/primer-patterns.md')],
  ['TOKEN CHEATSHEET (ai/token-cheatsheet.md)', read('ai/token-cheatsheet.md')],
  ['MULTI-STACK COMPONENT RECIPES (ai/component-recipes.md)', read('ai/component-recipes.md')],
  ['BRAND VOICE & UX WRITING (ai/brand-voice-and-ux.md)', read('ai/brand-voice-and-ux.md')],
  ['PORTABLE AGENT SKILL (skills/sigaint-design/SKILL.md)', read('skills/sigaint-design/SKILL.md')],
  ['BRAND ASSET MANIFEST (assets/MANIFEST.json)', '```json\n' + read('assets/MANIFEST.json') + '\n```'],
  ['RESOLVED TOKENS (dist/json/tokens.flat.json)', '```json\n' + read('dist/json/tokens.flat.json') + '\n```'],
  ['ANSI CLI PALETTE (cli/ansi-palette.json)', '```json\n' + read('cli/ansi-palette.json') + '\n```']
];

const out =
  `# Sigaint Design System v3.0 — Complete AI Context (llms-full.txt)\n` +
  `> Generated automatically via \`npm run build:llms\`. Do not edit directly.\n\n` +
  sections
    .map(([title, body]) => `================================================================================\n## ${title}\n================================================================================\n\n${body}`)
    .join('\n\n') +
  '\n';

fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), out, 'utf8');
console.log(`Built llms-full.txt (${(Buffer.byteLength(out, 'utf8') / 1024).toFixed(1)} KB).`);
