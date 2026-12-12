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
 */

import { useId, useRef, useState } from 'react';
import { useUISound } from '../../sound/SoundProvider.jsx';
import styles from './FolderTabs.module.css';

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
  const playSelect = useUISound('select', sound);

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
    tabRefs.current[item.value]?.focus();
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
    <div className={`${styles.tabs} ${className}`}>
      <div className={styles.list} role="tablist" aria-label={label}>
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
            >
              <span className={styles.label}>{item.label}</span>
            </button>
          );
        })}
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
