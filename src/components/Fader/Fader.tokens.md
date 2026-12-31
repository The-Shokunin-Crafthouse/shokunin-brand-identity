# Fader · token consumption

A value set against a printed scale: a ribbed cap in a recessed slot, a needle, a ruler and a lens. From Kata's instrument panel, approved by Levi in the Kata design review (2026-12-30). The Slider is unchanged and stays for small spaces.

## Tokens

| Token | Use |
|---|---|
| `--sc-size-fader-height` / `-inset` / `-axis` | the part, the end margin, the slot's centre line |
| `--sc-size-fader-slot` / `-fill` / `-needle` / `-needle-top` / `-needle-height` | slot, the line from the origin, needle |
| `--sc-size-fader-cap-width` / `-cap-height`, `--sc-radius-fader-cap` | cap |
| `--sc-size-fader-ruler-foot` / `-tick-minor` / `-tick-middle` / `-tick-major` | ruler marks for 1, 5 and 10 steps |
| `--sc-size-fader-mark-width` / `-mark-height` | the triangle at the set value |
| `--sc-size-fader-lens` | lens |
| `--sc-color-fader-*` | slot, tick, tick-strong, needle, cap, cap-hover, cap-disabled, lens |
| `--sc-shadow-fader-*` | slot, cap, cap-pressed, lens |

Shared: `label.uiMedium` (name, value, ruler), `body.default` (lens number), hover and press-release motion, the focus ring, the touch target (the cap's hit height).

## The cap

The ribs are one grey picture (`assets/fader-cap.webp`, rendered for Kata, lit from the top left). CSS tints it: the cap colour under the picture with `hard-light`, cut out by the same picture. A new colour needs no new picture.

## Scale

`faderScale.js` holds the arithmetic and `scripts/fader-scale.test.mjs` tests it. Marks count out from the origin, thin out below 4.6px apart, and numbers stay at least 40px apart.

## States

| State | What changes |
|---|---|
| Default | cap tint, lift |
| Hover | `cap-hover` |
| Focus | ring on the cap |
| Held | lens rises, `cap-pressed` lift; the lens also shows for 0.9 s after a key |
| Disabled | flat: no recess, lift or ribs; not focusable |

Forced colors: system colours, plain cap. Reduced motion: the lens appears without growing.

## Interaction

- Pointer: grabbing the cap keeps the grab point; a press elsewhere moves the cap there. `touch-action: pan-y`, and a swipe that becomes a scroll restores the value.
- Keys: arrows one step, Shift or Page Up and Page Down five (`bigStep`), Home and End.
- `aria-valuenow` is the real value and `aria-valuetext` the formatted one.

## Sound

`faderStep`, `faderFive`, `faderNotch` (origin or set value), `faderEnd`. Steps are limited to one per 14 ms. `sound={false}` opts one out; `SoundProvider` sets it app-wide.
