# FaderBank · token consumption

Five to seven small faders that show a set of values at once. From Kata, approved by Levi in the Kata design review (2026-12-30).

| Token | Use |
|---|---|
| `--sc-size-fader-bank-height` / `-slot` / `-travel` / `-cap-width` / `-cap-height` | one small fader |
| `--sc-color-fader-slot`, `--sc-shadow-fader-slot` | slot |
| `--sc-color-fader-bank-cap` / `-bank-line`, `--sc-color-control-key-shade`, `--sc-shadow-fader-bank-cap` | resting cap (the Slider knob's face), its line and its drop |
| `--sc-color-fader-cap`, `--sc-color-text-on-accent` | selected cap and its line |
| `--sc-color-fader-needle` | underline on the selected name |
| `--sc-radius-fader-bank-cap` | cap corner |

Each item is a toggle button in a named group. It selects and never drags; pair it with one Fader. The selected item carries three cues: cap colour, ink and underline. Sound: `select`.
