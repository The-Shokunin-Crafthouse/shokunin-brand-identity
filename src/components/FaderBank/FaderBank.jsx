/**
 * FaderBank — a row of small faders that shows several settings at once, so
 * you read their shape and pick the one to change.
 *
 * From Kata's instrument panel (Levi, 2026-12-30). Each small fader is a
 * button: it shows its value and selects itself. It is not dragged. Pair the
 * bank with one Fader that edits the selected setting. Built for five to
 * seven items.
 *
 * API: items [{ id, label, value, min (-1), max (1), valueText, disabled }],
 * selected (id), onSelect(id), label (names the group), disabled, sound
 * (true, the `select` role sound), className.
 */

import { useUISound } from '../../sound/SoundProvider.jsx';
import styles from './FaderBank.module.css';

export function FaderBank({
  items = [],
  selected,
  onSelect,
  label,
  disabled = false,
  sound = true,
  className = '',
}) {
  const playSelect = useUISound('select', sound);

  const choose = (id) => {
    if (id === selected) return;
    playSelect();
    onSelect?.(id);
  };

  return (
    <div className={`${styles.bank} ${className}`} role="group" aria-label={label}>
      {items.map(({ id, label: name, value = 0, min = -1, max = 1, valueText, disabled: off }) => {
        const ratio = Math.min(1, Math.max(0, (value - min) / (max - min || 1)));
        return (
          <button
            key={id}
            type="button"
            className={styles.item}
            aria-pressed={id === selected}
            aria-label={`${name}, ${valueText ?? value}`}
            disabled={disabled || off}
            onClick={() => choose(id)}
          >
            <span className={styles.slot} style={{ '--value': ratio }} aria-hidden="true">
              <span className={styles.cap} />
            </span>
            <span className={styles.name} aria-hidden="true">{name}</span>
          </button>
        );
      })}
    </div>
  );
}
