/**
 * One light for the whole system (physical-controls directive 2, Gate 1
 * pick 1: top left). Until 2026-10-07 the rule lived only as a sentence in
 * decisions.md ("shade toward 135°, highlight toward 315°, faces at 135deg")
 * and nothing graded it, while four light directions shipped in tokens.
 *
 *   node --test scripts/verify-light.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { checkLight, EXEMPT } from './verify-light.mjs';

const root = resolve(import.meta.dirname, '..');
const INK = 'rgb(var(--sc-p-color-ink-rgb) / 0.40)';
const WHITE = 'rgb(var(--sc-p-color-white-rgb) / 1)';
const shadow = (light, dark = light) => ({ $type: 'shadow', $value: light, $extensions: { modes: { light, dark } } });
const tree = (tokens) => ({ shadow: { test: tokens } });

test('the shipped token files and component CSS pass', () => {
  const out = execFileSync('node', ['scripts/verify-light.mjs'], { cwd: root, encoding: 'utf8' });
  assert.match(out, /one light/i);
});

test('a key lit from the top left passes', () => {
  const f = checkLight({ semantic: tree({ key: shadow(`2px 2px 6px 0 ${INK}, -1px -1px 1px 1px ${WHITE}`) }), css: [], exempt: [] });
  assert.deepEqual(f, []);
});

test('a shade cast toward the top left fails', () => {
  const f = checkLight({ semantic: tree({ key: shadow(`-2px -2px 6px 0 ${INK}`) }), css: [], exempt: [] });
  assert.equal(f.length, 2); // light and dark mode
  assert.match(f[0], /shadow\.test\.key.*shade.*135/);
});

test('a highlight cast toward the bottom right fails', () => {
  const f = checkLight({ semantic: tree({ key: shadow(`2px 2px 1px 0 ${WHITE}`) }), css: [], exempt: [] });
  assert.match(f[0], /highlight.*315/);
});

test('an offset off the 135/315 diagonal fails, inset included', () => {
  const f = checkLight({ semantic: tree({ well: shadow(`inset 0 1px 3px ${INK}`) }), css: [], exempt: [] });
  assert.match(f[0], /diagonal/);
});

test('a zero-alpha layer is inert and not graded', () => {
  const f = checkLight({ semantic: tree({ inert: shadow('0 4px 3px 0 rgb(var(--sc-p-color-ink-rgb) / 0)') }), css: [], exempt: [] });
  assert.deepEqual(f, []);
});

test('a face gradient that is not 135deg fails; the Switch is exempt', () => {
  const css = [
    { file: 'src/components/Card/Card.module.css', text: '.plate { background-image: linear-gradient(180deg, transparent, red); }' },
    { file: 'src/components/Switch/Switch.module.css', text: '.thumb { background-image: linear-gradient(\n  var(--a),\n  var(--b)\n); }' },
  ];
  const f = checkLight({ semantic: {}, css, exempt: [] });
  assert.equal(f.length, 1);
  assert.match(f[0], /Card\.module\.css.*135deg/);
});

test('a mask gradient is alpha, not a face: it is not graded, a face beside it still is', () => {
  const css = [{
    file: 'src/components/FolderTabs/FolderTabs.module.css',
    text: '.list { mask-image: linear-gradient(\n  to right,\n  transparent,\n  var(--s) 0px\n); -webkit-mask: linear-gradient(90deg, transparent, var(--s)); }\n.key { background-image: linear-gradient(180deg, transparent, var(--shade)); }',
  }];
  const f = checkLight({ semantic: {}, css, exempt: [] });
  assert.equal(f.length, 1);
  assert.match(f[0], /180deg/);
});

test('every exemption names a token that still exists', () => {
  const f = checkLight({ semantic: {}, css: [], exempt: [{ path: 'shadow.gone', why: 'test' }] });
  assert.match(f[0], /shadow\.gone.*no longer exists/);
  for (const e of EXEMPT) assert.ok(e.why.length > 0, `${e.path} carries its reason`);
});

test('a component that transitions box-shadow fails', () => {
  const css = [{ file: 'src/components/Card/Card.module.css', text: '.card {\n  transition:\n    background-color 1s ease,\n    box-shadow 1s ease;\n}' }];
  const f = checkLight({ semantic: {}, css, exempt: [] });
  assert.equal(f.length, 1);
  assert.match(f[0], /Card\.module\.css.*box-shadow/);
});

/*
 * A role token that aliases an exempt token inherits the exemption: the
 * light is graded once, at the target. Card's role tokens ship equal to
 * today by aliasing shadow.control.inset (decisions 2026-10-07, Card tokens);
 * once a record replaces the alias with values, those values are graded.
 */
const TOP = `inset 0 1px 3px ${INK}`;
const withInset = (tokens) => ({ shadow: { control: { inset: shadow(TOP) }, card: tokens } });
const EX = [{ path: 'shadow.control.inset', why: 'test' }];

test('a role token aliasing an exempt token inherits its exemption', () => {
  const f = checkLight({ semantic: withInset({ hover: shadow('{shadow.control.inset}') }), css: [], exempt: EX });
  assert.deepEqual(f, []);
});

test('a role token copying an exempt token by value is graded', () => {
  const f = checkLight({ semantic: withInset({ hover: shadow(TOP) }), css: [], exempt: EX });
  assert.equal(f.length, 2); // light and dark mode
  assert.match(f[0], /shadow\.card\.hover.*diagonal/);
});

test('only the mode that aliases the exempt token is excused', () => {
  const f = checkLight({ semantic: withInset({ hover: shadow('{shadow.control.inset}', TOP) }), css: [], exempt: EX });
  assert.equal(f.length, 1);
  assert.match(f[0], /shadow\.card\.hover \(dark\).*diagonal/);
});

test('a named shade or highlight base colour is graded like ink and white', () => {
  const SHADE = 'rgb(var(--sc-p-color-shade-warm-rgb) / 0.50)';
  const LIT = 'rgb(var(--sc-p-color-highlight-cool-rgb) / 0.17)';
  const ok = checkLight({ semantic: tree({ key: shadow(`2px 2px 6px 0 ${SHADE}, -1px -1px 1px 1px ${LIT}`) }), css: [], exempt: [] });
  assert.deepEqual(ok, []);
  const bad = checkLight({ semantic: tree({ key: shadow(`-2px -2px 6px 0 ${SHADE}`) }), css: [], exempt: [] });
  assert.match(bad[0], /shade.*135/);
  const wrong = checkLight({ semantic: tree({ key: shadow(`2px 2px 1px 0 ${LIT}`) }), css: [], exempt: [] });
  assert.match(wrong[0], /highlight.*315/);
});
