import test from 'node:test';
import assert from 'node:assert/strict';
import { stepsOf, clickFor, rulerMarks } from '../src/components/Fader/faderScale.js';

const exposure = stepsOf({ min: -1, max: 1, step: 0.05, detent: 0.3 });

test('values are whole steps with no float dust', () => {
  assert.equal(exposure.count, 40);
  assert.equal(exposure.valueAt(26), 0.3);
  assert.equal(exposure.indexOf(0.3), 26);
  assert.equal(exposure.valueAt(exposure.clamp(99)), 1);
  assert.equal(exposure.valueAt(exposure.clamp(-3)), -1);
});

test('text carries a sign only when the range has two sides', () => {
  assert.equal(exposure.format(0.3), '+0.30');
  assert.equal(exposure.format(-0.3), '\u22120.30');
  assert.equal(exposure.format(0), '0.00');
  assert.equal(stepsOf({ min: 0, max: 100, step: 1 }).format(40), '40');
});

test('click: end, then notch, then every fifth, then step', () => {
  assert.equal(clickFor(exposure, 39, 40), 'end');
  assert.equal(clickFor(exposure, 25, 26), 'notch');
  assert.equal(clickFor(exposure, 21, 20), 'notch');
  assert.equal(clickFor(exposure, 24, 25), 'five');
  assert.equal(clickFor(exposure, 22, 23), 'step');
  assert.equal(clickFor(exposure, 23, 27), 'five', 'a fast drag that jumps a fifth still sounds it');
  assert.equal(clickFor(exposure, 16, 13), 'five', 'and below the origin');
});

test('the origin is always numbered and marks never crowd', () => {
  for (const [opts, width] of [
    [{ min: -1, max: 1, step: 0.05 }, 250],
    [{ min: -1, max: 1, step: 0.05 }, 900],
    [{ min: 0, max: 100, step: 1 }, 250],
    [{ min: 0, max: 5000, step: 1 }, 250],
    [{ min: 1, max: 7, step: 1 }, 250],
  ]) {
    const s = stepsOf(opts);
    const marks = rulerMarks(s, width);
    const pitch = width / s.count;
    assert.ok(marks.find((m) => m.index === s.originIndex).label, `origin numbered ${JSON.stringify(opts)}`);
    const numbered = marks.filter((m) => m.label);
    numbered.slice(1).forEach((m, i) => assert.ok((m.index - numbered[i].index) * pitch >= 40 - 1e-6, `numbers clear ${JSON.stringify(opts)} ${width}`));
    marks.slice(1, -1).forEach((m, i) => i && assert.ok((m.index - marks[i].index) * pitch >= 4.59, 'marks clear'));
  }
});
