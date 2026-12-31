/**
 * The Fader's arithmetic, with no DOM: whole steps, number text, which click
 * a move makes, and which ruler marks fit. Tested by
 * scripts/fader-scale.test.mjs.
 */

const MIN_PITCH = 4.6; // closest two ruler marks may sit, px
const LABEL_GAP = 40; // closest two ruler numbers may sit, px
const EPS = 1e-9;

const decimalsOf = (n) => {
  const t = String(n);
  if (t.includes('e-')) return Number(t.split('e-')[1]);
  return (t.split('.')[1] || '').length;
};

const signed = (n, digits, showPlus) => {
  const t = Math.abs(n).toFixed(digits);
  if (Number(t) === 0) return t;
  return n < 0 ? `\u2212${t}` : showPlus ? `+${t}` : t;
};

export function stepsOf({ min, max, step, origin, detent, format }) {
  const count = Math.max(0, Math.floor((max - min) / step + EPS));
  const digits = Math.min(10, Math.max(decimalsOf(step), decimalsOf(min)));
  const clamp = (i) => Math.min(count, Math.max(0, Math.round(i)));
  const indexOf = (v) => clamp((v - min) / step);
  const valueAt = (i) => Number((min + i * step).toFixed(digits));
  const start = origin ?? (min <= 0 && max >= 0 ? 0 : min);
  const originIndex = indexOf(start);
  const markDigits = Math.max(decimalsOf(valueAt(originIndex)), decimalsOf(Number((step * 10).toFixed(10))));
  return {
    count,
    step,
    clamp,
    indexOf,
    valueAt,
    originIndex,
    detentIndex: detent === undefined || detent === null ? null : indexOf(detent),
    fromOrigin: (i) => Math.abs(i - originIndex),
    format: format || ((v) => signed(v, digits, min < 0)),
    // Ruler numbers sit whole tens of steps from the origin, so they drop the
    // zeros every one of them would share and keep the origin's own decimals.
    formatMark: format || ((v) => signed(v, markDigits, min < 0)),
  };
}

/** The click for a move: end, notch (origin or set value), five, or step. */
export function clickFor(s, was, next) {
  if (next === 0 || next === s.count) return 'end';
  if (next === s.detentIndex || next === s.originIndex) return 'notch';
  const five = (i) => Math.floor((i - s.originIndex) / 5);
  const jumped = Math.abs(next - was) > 1 && five(next) !== five(was);
  return jumped || s.fromOrigin(next) % 5 === 0 ? 'five' : 'step';
}

/** The ruler marks that fit in `width` px, counted out from the origin. */
export function rulerMarks(s, width) {
  if (!s.count) return [];
  const pitch = width / s.count;
  let decade = 1;
  while (pitch * decade * 5 < MIN_PITCH) decade *= 10;
  const every = pitch * decade < MIN_PITCH ? decade * 5 : decade;
  const major = decade * 10;
  let labelEvery = major;
  for (const k of [1, 2, 5, 10, 20, 50]) {
    labelEvery = major * k;
    if (labelEvery * pitch >= LABEL_GAP) break;
  }
  const marks = [];
  for (let i = 0; i <= s.count; i += 1) {
    const d = s.fromOrigin(i);
    const isEnd = i === 0 || i === s.count;
    if (d % every !== 0 && !isEnd) continue;
    marks.push({
      index: i,
      size: d % major === 0 || isEnd ? 'major' : d % (decade * 5) === 0 ? 'middle' : 'minor',
      label: d % labelEvery === 0 ? s.formatMark(s.valueAt(i)) : null,
    });
  }
  // An end that falls between marks can land on its neighbour: the numbered one
  // stays, otherwise the end does.
  const tidy = (end, near) => {
    if (marks.length < 3 || Math.abs(marks.at(end).index - marks.at(near).index) * pitch >= MIN_PITCH) return;
    marks.splice(marks.at(near).label ? end : near, 1);
  };
  tidy(0, 1);
  tidy(-1, -2);
  // A short range may reach no numbered mark: number an end that has room.
  for (const end of [marks[0], marks[marks.length - 1]]) {
    const clear = marks.every((m) => m === end || !m.label || Math.abs(m.index - end.index) * pitch >= LABEL_GAP);
    if (!end.label && clear) end.label = s.format(s.valueAt(end.index));
  }
  return marks;
}
