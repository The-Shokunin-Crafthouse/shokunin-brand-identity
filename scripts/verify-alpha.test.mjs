/**
 * The guard on see-through colour (verify-alpha.mjs).
 *
 *   node --test scripts/verify-alpha.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { checkAlpha, whiteOnVeiledWhite } from './verify-alpha.mjs';

const root = resolve(import.meta.dirname, '..');
const primitives = { opacity: { 10: { $type: 'number', $value: 0.1 }, 60: { $type: 'number', $value: 0.6 } } };
const color = (light, dark = light) => ({ $type: 'color', $value: light, $extensions: { modes: { light, dark } } });
const ink = (a) => `rgb(var(--sc-p-color-ink-rgb) / ${a})`;
const run = (semantic, extra = {}) => checkAlpha({ primitives, semantic, css: [], tuned: [], ...extra }).failures;

test('the shipped token files and component CSS pass', () => {
  const out = execFileSync('node', ['scripts/verify-alpha.mjs'], { cwd: root, encoding: 'utf8' });
  assert.match(out, /See-through colour: \d+ opacity values/);
});

test('a step on the scale passes, written 0.1 or 0.10', () => {
  assert.deepEqual(run({ color: { a: color(ink('0.10'), ink('0.1')) } }), []);
});

test('an opacity off the scale fails and names the token and mode', () => {
  const f = run({ color: { a: color(ink('0.10'), ink('0.11')) } });
  assert.equal(f.length, 1);
  assert.match(f[0], /color\.a \(dark\).*0\.11.*not a step/);
});

test('a tuned family keeps its off-scale value', () => {
  const tuned = [{ path: 'color.glass', reason: 'test' }];
  assert.deepEqual(run({ color: { glass: { thick: color(ink('0.46')) } } }, { tuned }), []);
});

test('a tuned family narrowed to one mode does not cover the other', () => {
  const tuned = [{ path: 'color.divider', mode: 'dark', reason: 'test' }];
  const f = run({ color: { divider: { a: color(ink('0.07'), ink('0.05')) } } }, { tuned });
  assert.equal(f.length, 1);
  assert.match(f[0], /\(light\).*0\.07/);
});

test('a tuned family with nothing off the scale left is reported', () => {
  const tuned = [{ path: 'color.glass', reason: 'test' }];
  const f = run({ color: { glass: { thick: color(ink('0.60')) } } }, { tuned });
  assert.match(f[0], /color\.glass: listed as tuned.*remove/);
});

test('raw channels and an 8-digit hex fail', () => {
  const f = run({ color: { a: color('rgb(100 91 79 / 0.10)'), b: color('#038E931A') } });
  assert.equal(f.filter((x) => /raw channels/.test(x)).length, 2);
  assert.equal(f.filter((x) => /8-digit hex/.test(x)).length, 2);
});

test('a shadow layer is read like a colour', () => {
  const shadow = { $type: 'shadow', $value: `2px 2px 6px 0 ${ink('0.33')}` };
  assert.match(run({ shadow: { key: shadow } })[0], /shadow\.key.*0\.33/);
});

test('component CSS may not type an opacity or a see-through colour', () => {
  const css = [
    { file: 'a.css', text: '.x { opacity: 0.6; }' },
    { file: 'b.css', text: '.x { background: rgba(0, 0, 0, 0.5); }' },
    { file: 'c.css', text: '.x { opacity: 0; } .y { opacity: 1; } .z { opacity: var(--sc-opacity-disabled); } /* opacity: 0.6 */' },
  ];
  const f = checkAlpha({ primitives, semantic: {}, css, tuned: [] }).failures;
  assert.equal(f.length, 2);
  assert.match(f[0], /a\.css.*0\.6/);
  assert.match(f[1], /b\.css/);
});

test('a missing scale is a failure, not a pass', () => {
  const f = checkAlpha({ primitives: {}, semantic: {}, css: [], tuned: [] }).failures;
  assert.match(f[0], /no opacity scale/);
});

test('the media scrim must keep white text at AA over white media', () => {
  const black = (a) => `rgb(var(--sc-p-color-black-rgb) / ${a})`;
  const p = { opacity: { 50: { $type: 'number', $value: 0.5 }, 60: { $type: 'number', $value: 0.6 } } };
  const at = (a) => checkAlpha({ primitives: p, semantic: { color: { scrim: { media: color(black(a)) } } }, css: [], tuned: [] }).failures;
  assert.deepEqual(at('0.60'), []);
  assert.match(at('0.50')[0], /scrim\.media.*under AA/);
  assert.equal(whiteOnVeiledWhite(0.6).toFixed(2), '5.74');
  assert.ok(whiteOnVeiledWhite(0.5) < 4.5);
});
