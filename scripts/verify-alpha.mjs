#!/usr/bin/env node
/**
 * verify-alpha.mjs: the guard on see-through colour.
 *
 * Why this exists
 * ---------------
 * By 2026-12-07 the tokens carried 34 different hand-typed opacity values,
 * four colours typed as raw channels inside shadows 41 times, and one
 * 8-digit hex. Nothing said which strengths were allowed, so each new token
 * added another. The opacity scale (primitives `opacity.*`) is now the list
 * of allowed strengths, and this script holds the tokens and the component
 * CSS to it (decisions.md, 2026-12-07, "See-through colour gets a scale").
 *
 * Five checks:
 *
 *   1. SCALE   every opacity in a semantic colour or shadow is a step on the
 *              scale (or 0 or 1), unless the token sits in a family listed in
 *              TUNED. A tuned family holds values set by eye in sc-tune; they
 *              keep their exact numbers.
 *   2. BASE    no semantic value types a colour as raw channels
 *              (`rgb(100 91 79 / …)`) or as an 8-digit hex. A see-through
 *              colour names a `--sc-p-color-*-rgb` primitive.
 *   3. STALE   a TUNED family with no off-scale value left is reported, so
 *              the list cannot outlive its reason.
 *   4. CSS     component stylesheets type no see-through colour and no
 *              opacity other than 0 or 1; they read a token.
 *   5. SCRIM   color.scrim.media keeps white text at WCAG AA (4.5:1) over
 *              pure white media, the worst frame it can sit on. The claim
 *              is measured here, not quoted in prose.
 *
 * Exits non-zero on any failure. Part of `npm run tokens:verify`.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');

/* Families whose opacities were tuned by eye and keep their exact numbers.
 * `mode` narrows a family to one mode. Each needs its reason. */
export const TUNED = [
  { path: 'shadow', reason: 'every shadow layer is tuned in sc-tune and graded by verify-light' },
  { path: 'color.card.glass', reason: 'Card glass tints, three levels in two tones (2026-10-08 records)' },
  { path: 'color.input', reason: 'Input well fills, measured off Levi\'s reference (2026-10-07)' },
  { path: 'color.control.keyShade', reason: 'Button key face shade (record 2026-10-07-1418)' },
  { path: 'color.segmentedControl.indicatorShade', reason: 'SegmentedControl indicator shade (record 2026-10-07-1645)' },
  { path: 'color.divider', mode: 'dark', reason: 'white on dark reads stronger than ink on light, so the dark trio sits one point under the light one (2026-06-22)' },
];

const ALPHA = /\/\s*([\d.]+)\s*\)/g;
const RAW_CHANNELS = /rgba?\(\s*\d/;
const HEX8 = /#[0-9a-fA-F]{8}\b/;

function leaves(node, path, out) {
  if (!node || typeof node !== 'object') return out;
  if ('$value' in node) { out.push({ path: path.join('.'), node }); return out; }
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) leaves(v, [...path, k], out);
  return out;
}

export function scaleOf(primitives) {
  const steps = leaves(primitives.opacity ?? {}, ['opacity'], []).map((t) => Number(t.node.$value));
  return new Set(steps.map((n) => n.toFixed(4)));
}

const inFamily = (f, path, mode) =>
  (path === f.path || path.startsWith(`${f.path}.`)) && (!f.mode || f.mode === mode);

/* Contrast of white text on white media seen through a black veil at `a`. */
export function whiteOnVeiledWhite(a) {
  const c = 1 - a;
  const lum = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  return 1.05 / (lum + 0.05);
}

export function checkAlpha({ primitives, semantic, css, tuned = TUNED }) {
  const failures = [];
  const scale = scaleOf(primitives);
  if (scale.size === 0) failures.push('primitives carry no opacity scale (opacity.*)');
  const onScale = (a) => a === 0 || a === 1 || scale.has(a.toFixed(4));
  const used = new Map(tuned.map((f) => [f, 0]));
  let values = 0;

  for (const { path, node } of leaves(semantic, [], [])) {
    if (node.$type !== 'color' && node.$type !== 'shadow') continue;
    const modes = node.$extensions?.modes ?? { value: node.$value };
    for (const [mode, raw] of Object.entries(modes)) {
      if (typeof raw !== 'string' || /^\{.+\}$/.test(raw)) continue;
      const where = `${path} (${mode})`;
      if (RAW_CHANNELS.test(raw)) failures.push(`${where}: types a colour as raw channels; name a --sc-p-color-*-rgb primitive`);
      if (HEX8.test(raw)) failures.push(`${where}: 8-digit hex; write rgb(var(--sc-p-color-*-rgb) / A)`);
      for (const m of raw.matchAll(ALPHA)) {
        values += 1;
        const a = Number(m[1]);
        if (onScale(a)) continue;
        const family = tuned.find((f) => inFamily(f, path, mode));
        if (family) { used.set(family, used.get(family) + 1); continue; }
        failures.push(`${where}: opacity ${m[1]} is not a step on the scale and the token is in no tuned family`);
      }
    }
  }

  for (const [f, n] of used) {
    if (n === 0) failures.push(`${f.path}${f.mode ? ` (${f.mode})` : ''}: listed as tuned, but no off-scale opacity is left in it; remove it from TUNED`);
  }

  const scrim = leaves(semantic, [], []).find((t) => t.path === 'color.scrim.media');
  if (scrim) {
    const modes = scrim.node.$extensions?.modes ?? { value: scrim.node.$value };
    for (const [mode, raw] of Object.entries(modes)) {
      const m = /^rgb\(var\(--sc-p-color-black-rgb\) \/ ([\d.]+)\)$/.exec(String(raw));
      if (!m) { failures.push(`color.scrim.media (${mode}): expected black at an opacity, got ${raw}`); continue; }
      const ratio = whiteOnVeiledWhite(Number(m[1]));
      if (ratio < 4.5) failures.push(`color.scrim.media (${mode}): white text over white media reads ${ratio.toFixed(2)}:1, under AA 4.5:1`);
    }
  }

  for (const { file, text } of css) {
    const clean = text.replace(/\/\*[\s\S]*?\*\//g, '');
    if (RAW_CHANNELS.test(clean)) failures.push(`${file}: types a see-through colour; read a token`);
    if (HEX8.test(clean)) failures.push(`${file}: 8-digit hex; read a token`);
    for (const m of clean.matchAll(/(?:^|[;{\s])opacity\s*:\s*([^;}]+)/g)) {
      const v = m[1].trim();
      if (/^[\d.]+$/.test(v) && Number(v) !== 0 && Number(v) !== 1) {
        failures.push(`${file}: opacity ${v} is typed by hand; read an --sc-opacity-* token`);
      }
    }
  }

  return { failures, values, steps: scale.size };
}

function cssFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) cssFiles(p, out);
    else if (name.endsWith('.css')) out.push(p);
  }
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const primitives = JSON.parse(readFileSync(resolve(root, 'tokens/primitives.json'), 'utf8'));
  const semantic = JSON.parse(readFileSync(resolve(root, 'tokens/semantic.json'), 'utf8'));
  const css = cssFiles(resolve(root, 'src/components')).map((p) => ({ file: relative(root, p), text: readFileSync(p, 'utf8') }));
  const { failures, values, steps } = checkAlpha({ primitives, semantic, css });
  if (values === 0) failures.push('read zero opacity values from semantic.json; the check saw nothing');
  if (css.length === 0) failures.push('read zero component stylesheets; the check saw nothing');
  if (failures.length) {
    console.error(`See-through colour: ${failures.length} failure(s)`);
    for (const f of failures) console.error(`  ${f}`);
    process.exit(1);
  }
  console.log(`See-through colour: ${values} opacity values on a ${steps}-step scale or in ${TUNED.length} tuned families; ${css.length} component stylesheets type none.`);
}
