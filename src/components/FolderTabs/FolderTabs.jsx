/**
 * FolderTabs — NEW · tabs drawn as folder tabs, from Ariakit's folder-tab reel
 * (instagram.com/reel/Dgncu2YCZOm, Levi 2026-12-12: "these exact specs").
 *
 * The selected tab and its panel are one sheet: one fill, one 1px edge, and
 * an outward curve at each foot of the tab where it meets the panel. CSS
 * cannot curve a corner outward, so each foot is a pseudo-element the size of
 * the radius painted by one radial gradient (FolderTabs.module.css). The four
 * steps of the reel, in order: the curve, the border ring on the circle, each
 * stop softened by a fifth of a pixel, and one :has() selector that squares
 * the panel's corner when the first tab is selected.
 *
 * API: items: [{ value, label, content, disabled? }], value, defaultValue,
 * onChange, label (aria-label for the tablist). Controlled when `value` is
 * set; otherwise it keeps its own selection from `defaultValue` (or the first
 * enabled item).
 *
 * Semantics: the WAI-ARIA tabs pattern with automatic activation. `tablist`
 * holds `tab` buttons with `aria-selected` and `aria-controls`; each panel is
 * a `tabpanel` labelled by its tab. Roving tabindex: only the selected tab is
 * in the tab order; Left/Right move and select, Home/End jump, a disabled
 * tab is skipped. The panel takes focus (tabIndex 0) so Tab reaches content
 * that has no control of its own.
 *
 * A change of tab plays the `select` role sound, as SegmentedControl does.
 * `sound` (default true) opts one instance out; SoundProvider silences app-wide.
 *
 * Overflow, from Ariakit's scrollable-tabs post (instagram.com/p/DgX5GxIFg6V,
 * Levi 2026-12-12: "add more to it from this reel"). A row wider than its box
 * scrolls sideways with no scrollbar, and five details make that readable:
 *   1. The edges fade (a mask), so a row cut mid-tab says it goes on.
 *   2. A fine pointer gets a key on each side that has more tabs; a mouse
 *      wheel does not scroll sideways. Touch swipes, so it gets no keys.
 *   3. The fade and the key grow with the scroll: both are nothing at the
 *      row's start and full once the first tab has scrolled a fade's width
 *      away (a scroll-driven animation; CSS only).
 *   4. The key waits for the pointer. At the row's end it has no use, but it
 *      stays under a pointer that is still on it, disabled, so a fast second
 *      click lands on nothing instead of on the tab that slid under it. It
 *      lets go when the pointer leaves.
 *   5. Focus stays clear of the fade: the row's scroll-padding is the fade's
 *      width, and every tab that takes focus or selection is scrolled inside
 *      it, so a focused tab never sits under the fade or the key.
 * The keys are a mouse convenience: aria-hidden, out of the tab order, and
 * they never take focus. Keyboard and screen-reader users move by the tabs.
 */

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import { Icon } from '../Icon/Icon.jsx';
import { useUISound } from '../../sound/SoundProvider.jsx';
import styles from './FolderTabs.module.css';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* One side's scroll key. `can` says the row has more tabs that way. The key
   is present while it can scroll, and stays present (disabled) while the
   pointer that reached the end is still on it. */
function ScrollKey({ side, can, onPress }) {
  const [held, setHeld] = useState(false);
  const present = can || held;
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      aria-disabled={!can || undefined}
      data-side={side}
      data-present={present || undefined}
      className={styles.key}
      onPointerDown={(e) => e.preventDefault()}
      onPointerEnter={() => { if (can) setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onClick={() => { if (can) onPress(); }}
    >
      <Icon glyph={side === 'start' ? CaretLeft : CaretRight} weight="bold" size="sm" className={styles.keyGlyph} />
    </button>
  );
}

export function FolderTabs({
  items = [],
  value,
  defaultValue,
  onChange,
  label,
  sound = true,
  className = '',
}) {
  const baseId = useId();
  const firstEnabled = items.find((item) => !item.disabled)?.value;
  const [own, setOwn] = useState(defaultValue ?? firstEnabled);
  const selected = value !== undefined ? value : own;
  const tabRefs = useRef({});
  const listRef = useRef(null);
  const [edge, setEdge] = useState({ start: false, end: false });
  const playSelect = useUISound('select', sound);

  // Which sides have more tabs. One px of slack absorbs subpixel widths.
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const start = list.scrollLeft > 1;
    const end = list.scrollLeft < max - 1;
    setEdge((was) => (was.start === start && was.end === end ? was : { start, end }));
  }, []);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    measure();
    list.addEventListener('scroll', measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    for (const tab of list.children) ro.observe(tab);
    return () => {
      list.removeEventListener('scroll', measure);
      ro.disconnect();
    };
  }, [measure, items.length]);

  // Detail 5: scroll a tab inside the row's scroll-padding, sideways only
  // (scrollIntoView would also scroll the page to the row).
  const reveal = useCallback((tab, smooth) => {
    const list = listRef.current;
    if (!list || !tab) return;
    const cs = getComputedStyle(list);
    const padStart = parseFloat(cs.scrollPaddingInlineStart) || 0;
    const padEnd = parseFloat(cs.scrollPaddingInlineEnd) || 0;
    const from = tab.offsetLeft - padStart;
    const to = tab.offsetLeft + tab.offsetWidth + padEnd - list.clientWidth;
    let left = list.scrollLeft;
    if (from < left) left = from;
    else if (to > left) left = to;
    if (left === list.scrollLeft) return;
    list.scrollTo({ left, behavior: smooth && !reducedMotion() ? 'smooth' : 'auto' });
  }, []);

  const mounted = useRef(false);
  useEffect(() => {
    reveal(tabRefs.current[selected], mounted.current);
    mounted.current = true;
  }, [selected, reveal]);

  // Detail 2: a key scrolls by the row's width less both fades, so the tab
  // that was cut at the edge is whole after the scroll.
  const page = (dir) => {
    const list = listRef.current;
    if (!list) return;
    const cs = getComputedStyle(list);
    const fades = (parseFloat(cs.scrollPaddingInlineStart) || 0) + (parseFloat(cs.scrollPaddingInlineEnd) || 0);
    list.scrollBy({ left: dir * (list.clientWidth - fades), behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  const choose = (next) => {
    if (next === selected) return;
    playSelect();
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };

  const enabled = items.filter((item) => !item.disabled);

  const moveTo = (item) => {
    if (!item) return;
    choose(item.value);
    tabRefs.current[item.value]?.focus({ preventScroll: true });
  };

  const handleKeyDown = (e, item) => {
    const at = enabled.findIndex((t) => t.value === item.value);
    const n = enabled.length;
    if (n === 0) return;
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        moveTo(enabled[(at + 1) % n]);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        moveTo(enabled[(at - 1 + n) % n]);
        break;
      case 'Home':
        e.preventDefault();
        moveTo(enabled[0]);
        break;
      case 'End':
        e.preventDefault();
        moveTo(enabled[n - 1]);
        break;
      default:
        break;
    }
  };

  const tabId = (v) => `${baseId}-tab-${v}`;
  const panelId = (v) => `${baseId}-panel-${v}`;

  return (
    <div
      className={`${styles.tabs} ${className}`}
      data-scroll-start={edge.start || undefined}
      data-scroll-end={edge.end || undefined}
    >
      <div className={styles.bar}>
        <ScrollKey side="start" can={edge.start} onPress={() => page(-1)} />
        <div ref={listRef} className={styles.list} role="tablist" aria-label={label}>
          {items.map((item) => {
            const isSelected = item.value === selected;
            return (
              <button
                key={item.value}
                ref={(node) => { tabRefs.current[item.value] = node; }}
                type="button"
                role="tab"
                id={tabId(item.value)}
                aria-selected={isSelected}
                aria-controls={panelId(item.value)}
                aria-disabled={item.disabled || undefined}
                tabIndex={isSelected ? 0 : -1}
                className={styles.tab}
                onClick={() => { if (!item.disabled) choose(item.value); }}
                onKeyDown={(e) => handleKeyDown(e, item)}
                onFocus={(e) => reveal(e.currentTarget, true)}
              >
                <span className={styles.label}>{item.label}</span>
              </button>
            );
          })}
        </div>
        <ScrollKey side="end" can={edge.end} onPress={() => page(1)} />
      </div>
      {items.map((item) => (
        <div
          key={item.value}
          role="tabpanel"
          id={panelId(item.value)}
          aria-labelledby={tabId(item.value)}
          tabIndex={0}
          hidden={item.value !== selected}
          className={styles.panel}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
