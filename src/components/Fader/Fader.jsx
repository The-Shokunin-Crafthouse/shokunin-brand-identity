/**
 * Fader — a value set against a printed scale, with a ribbed cap, a needle
 * and a lens that shows the number above your finger.
 *
 * From Kata's instrument panel (Levi, 2026-12-30). Use it where the number
 * matters; the slim Slider stays for small spaces such as volume.
 *
 * API: value, onChange, min (-1), max (1), step (0.05), bigStep (5 steps),
 * origin (where the fill starts: 0 when it is in range, else min), detent
 * (the set value, marked by a triangle), format(value), label, showValue
 * (true), disabled, sound (true; SoundProvider can silence it app-wide),
 * className.
 *
 * Values are always whole steps from min, so a drag, a click and a key
 * reach the same numbers. Grabbing the cap keeps it under the finger where
 * it was grabbed; a press elsewhere moves the cap there. Vertical swipes
 * still scroll the page, and a swipe the page takes over puts the value back.
 *
 * Sound: Kata's four clicks. A step ticks, every fifth step is firmer, the
 * origin and the set value knock, either end thuds.
 *
 * The lens rises above the part. Do not put a Fader at the top edge of a box
 * that clips its overflow.
 */

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useUISound } from '../../sound/SoundProvider.jsx';
import { stepsOf, clickFor, rulerMarks } from './faderScale.js';
import styles from './Fader.module.css';

const STEP_CLICK_GAP_MS = 14; // a fast drag must not blur the ticks into a buzz
const KEY_LENS_MS = 900; // how long the lens stays after the last key
const FALLBACK_WIDTH = 280; // ruler density before the first measure

// The lens draws in its own 124 x 124 viewBox.
const LENS = { size: 124, mid: 62, pitch: 6.5, each: 9, foot: 78, short: 66, tall: 60, number: 40 };

export function Fader({
  value = 0,
  onChange,
  min = -1,
  max = 1,
  step = 0.05,
  bigStep,
  origin,
  detent,
  format,
  label,
  showValue = true,
  disabled = false,
  sound = true,
  className = '',
}) {
  const railRef = useRef(null);
  const grab = useRef(null);
  const lastClick = useRef(0);
  const keyTimer = useRef(0);
  const [railWidth, setRailWidth] = useState(FALLBACK_WIDTH);
  const [held, setHeld] = useState(false);
  const [keyed, setKeyed] = useState(false);

  const clicks = {
    step: useUISound('faderStep', sound),
    five: useUISound('faderFive', sound),
    notch: useUISound('faderNotch', sound),
    end: useUISound('faderEnd', sound),
  };

  const s = stepsOf({ min, max, step, origin, detent, format });
  const index = s.indexOf(value);
  const live = useRef(index);
  live.current = index;
  const ratio = (i) => (s.count ? i / s.count : 0);
  const marks = rulerMarks(s, railWidth);

  useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => setRailWidth(rail.clientWidth || FALLBACK_WIDTH);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rail);
    return () => ro.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(keyTimer.current), []);

  const moveTo = (raw) => {
    const next = s.clamp(raw);
    const was = live.current;
    if (next === was) return;
    live.current = next;
    const kind = clickFor(s, was, next);
    const now = performance.now();
    if (kind !== 'step' || now - lastClick.current >= STEP_CLICK_GAP_MS) {
      lastClick.current = now;
      clicks[kind]();
    }
    onChange?.(s.valueAt(next));
  };

  // Pointer x as a fractional step, in the rail's own CSS pixels.
  const stepAt = (clientX) => {
    const rail = railRef.current;
    const rect = rail.getBoundingClientRect();
    return rect.width ? ((clientX - rect.left) / rect.width) * s.count : 0;
  };

  const onPointerDown = (e) => {
    if (disabled || e.button > 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const at = stepAt(e.clientX);
    const cap = e.target.closest?.('[data-fader-cap]');
    grab.current = { offset: cap ? live.current - at : 0, from: live.current };
    setHeld(true);
    setKeyed(false);
    moveTo(at + grab.current.offset);
  };
  const onPointerMove = (e) => {
    if (grab.current) moveTo(stepAt(e.clientX) + grab.current.offset);
  };
  const release = () => {
    grab.current = null;
    setHeld(false);
  };
  // The browser took the gesture over for scrolling: it was not a choice.
  const onPointerCancel = () => {
    const from = grab.current?.from;
    release();
    if (from !== undefined && from !== live.current) {
      live.current = from;
      onChange?.(s.valueAt(from));
    }
  };

  const onKeyDown = (e) => {
    if (disabled) return;
    const big = bigStep ? Math.max(1, Math.round(bigStep / step)) : 5;
    const by = e.shiftKey ? big : 1;
    const to = {
      ArrowRight: live.current + by,
      ArrowUp: live.current + by,
      ArrowLeft: live.current - by,
      ArrowDown: live.current - by,
      PageUp: live.current + big,
      PageDown: live.current - big,
      Home: 0,
      End: s.count,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setKeyed(true);
    clearTimeout(keyTimer.current);
    keyTimer.current = setTimeout(() => setKeyed(false), KEY_LENS_MS);
    moveTo(to);
  };

  const text = s.format(s.valueAt(index));
  const from = ratio(s.originIndex);
  const at = ratio(index);

  return (
    <div className={`${styles.root} ${className}`} data-disabled={disabled || undefined}>
      {(label || showValue) && (
        <div className={styles.head} aria-hidden="true">
          <span>{label}</span>
          {showValue && <span className={styles.value}>{text}</span>}
        </div>
      )}
      <div
        className={styles.fader}
        style={{ '--value': at, '--from': Math.min(from, at), '--to': Math.max(from, at) }}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={s.valueAt(0)}
        aria-valuemax={s.valueAt(s.count)}
        aria-valuenow={s.valueAt(index)}
        aria-valuetext={text}
        aria-disabled={disabled || undefined}
        data-held={held || undefined}
        data-lens={held || keyed || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={onPointerCancel}
        onKeyDown={onKeyDown}
        onBlur={() => setKeyed(false)}
      >
        <span ref={railRef} className={styles.rail} aria-hidden="true">
          {marks.map((m) => (
            <span key={m.index} className={styles.tick} data-size={m.size} style={{ '--at': ratio(m.index) }}>
              {m.label && <span className={styles.tickLabel}>{m.label}</span>}
            </span>
          ))}
          {s.detentIndex !== null && (
            <span className={styles.mark} data-on={index === s.detentIndex || undefined} style={{ '--at': ratio(s.detentIndex) }} />
          )}
        </span>
        <span className={styles.slot} aria-hidden="true" />
        <span className={styles.fill} aria-hidden="true" />
        <span className={styles.needle} aria-hidden="true" />
        <span className={styles.cap} data-fader-cap="" aria-hidden="true">
          <span className={styles.capFace} />
        </span>
        <span className={styles.lens} aria-hidden="true">
          <Lens scale={s} index={index} text={text} />
        </span>
      </div>
    </div>
  );
}

function Lens({ scale, index, text }) {
  const ticks = [];
  for (let i = Math.max(0, index - LENS.each); i <= Math.min(scale.count, index + LENS.each); i += 1) {
    const strong = scale.fromOrigin(i) % 5 === 0;
    const x = LENS.mid + (i - index) * LENS.pitch;
    ticks.push(
      <line key={i} className={strong ? styles.lensStrong : styles.lensTick} x1={x} x2={x} y1={strong ? LENS.tall : LENS.short} y2={LENS.foot} />,
    );
  }
  return (
    <svg viewBox={`0 0 ${LENS.size} ${LENS.size}`}>
      <text className={styles.lensNumber} x={LENS.mid} y={LENS.number}>{text}</text>
      {ticks}
      <line className={styles.lensNeedle} x1={LENS.mid} x2={LENS.mid} y1={56} y2={84} />
      {index === scale.detentIndex && <path className={styles.lensMark} d="M57 96h10l-5-8z" />}
    </svg>
  );
}
