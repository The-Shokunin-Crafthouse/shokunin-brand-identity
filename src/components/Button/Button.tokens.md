# Button · token consumption

Spec ref: §2 Tier 3 · 4.0 · Variants: primary, secondary, tertiary, destructive, disabled, loading.

Pill-radius control; a trailing arrow (Phosphor `ArrowRight`, scds-v2 default icon family, `currentColor`) shows only when `arrow` is set, and `arrow` defaults to false: set it on a Button that opens another page, leave it off on one that acts in place (ADR-211, 2026-12-07). **The accent is a hover state, never a resting one** — primary rests neutral (a Drams OP-1 key) and turns teal on hover; secondary is an ink outline on a transparent ground (the outline returned 2026-10-05, ADR studio-pm-shell-blocklist-exception, superseding the scds-v2 Phase 2 fill-only chip) that goes teal on hover/focus; tertiary is a persistent teal ghost.

## Shared (every variant)

| Token | Use |
|---|---|
| `--sc-space-component-padding-inline-button-lg` / `-sm` | base inline padding: 24 large, 16 small (Button roles, apart from the shared scale). The rendered side padding is derived from it; see Round-end balance |
| `--sc-space-component-padding-block-md` / `-button-sm` | block padding: 8 large, 4 small |
| `--sc-space-component-gap-md` | label ↔ arrow gap |
| `--sc-radius-pill` | pill corner |
| `--sc-border-width-default` | border weight |
| `--sc-font-text-label-button-lg-*` / `-sm-*` | Labels: 14 large, 12 small; medium, loose 2.0 leading, slight 0.02em tracking, no uppercase. The leading sets the height: 46px large, 34px small, with the 1px border |
| `--sc-color-border-focus` + `--sc-border-focus-offset` | styled focus ring |
| `--sc-motion-hover-duration` + `-easing` | bg/border/color transition (shadow changes snap: a Button repeats in toolbars and tables) |
| `--sc-motion-press-duration` + `-easing` + `-scale` (0.985) | press-in feedback (fast phase) |
| `--sc-motion-press-release-duration` + `-easing` | release feedback (spring-overshoot phase) |

## Round-end balance (2026-12-03)

Levi chose row B (exact) from the pill-balance board. The rules come from Ariakit's `slot-frame.css` (Diego Haz). Both read R, the pill's half height, which the CSS derives from the label leading, the block padding and the border: 23 large, 17 small.

| Side | Padding | Large | Small |
|---|---|---|---|
| Beside text | base + R · (1 − π/4): the area the two corners cut, spread over the height | 28.94 | 19.65 |
| Beside an icon or the loading mark | R − icon/2 − border: the icon sits as far from the side as from the top, centred in the cap | 15 | 10 |

Any child other than the label counts as an end icon, at either end. Tertiary draws no fill or edge, so it keeps the base padding on both sides. No token was added; the values are `calc()` from existing tokens and track any size change. Off the 8pt grid by design.

## Per variant

| Variant | Resting | Hover | Active |
|---|---|---|---|
| `primary` | fill = `surface-raised` (neutral), text = `text-primary`, **face = `linear-gradient(135deg, transparent, control-key-shade)` over the fill; shadow = `shadow-control-key`** | fill → `control-key-hover-fill` (teal.600), text → `control-key-hover-ink` (white, AA 5.2); shadow → `shadow-control-key-hover` (= key until tuned) | fill → `brand-accent-deep` (teal.700) + scale; shadow → `shadow-control-key-pressed` |
| `secondary` | border = `border-strong` (1px ink outline), transparent fill, text = `text-primary` (ink, AA) | fill → `surface-hover`, text → `interactive-hover` (teal, transient AA exception); focus matches | fill `surface-hover`, text → `interactive-active` + scale |
| `tertiary` | text = `brand-accent-deep` (teal.700, AA 5.78), no border/fill | text → `interactive-hover` (teal) | text → `interactive-active` + scale |
| `destructive` | fill + border = `status-error`, text = `text-on-accent`, same key face as primary | — | + scale; shadow → `shadow-control-key-pressed` |

## State-only

| State | Tokens |
|---|---|
| `disabled` | `--sc-color-text-disabled`, fill `--sc-color-surface-sunk`, transparent border (fill-only, no stroke frame), `box-shadow: none`, `cursor: not-allowed`. Cross-variant. |
| `loading` | label at `--sc-opacity-loading` (0.6); `WorkingMark` replaces the arrow at `--sc-size-button-icon-lg` / `-sm` (its 1600ms beat is a WorkingMark constant, see `WorkingMark.tokens.md`). The click handler is removed. |
| `focus` | `:focus-visible` styled ring · `--sc-color-border-focus` at `--sc-border-width-focus`, `--sc-border-focus-offset`. Secondary additionally shifts fill + turns its label teal. |

## The press-spring (Drams #6 · Pushin' Click Button)

The studio standard touch affordance is a spring scale to 0.985 on press. Rather than pull in a JS spring/animation library, the button approximates a k400/d25 spring with a **two-phase CSS transition**, split via a pair of custom properties rather than two competing selectors:

- `--sc-btn-transform-duration` / `--sc-btn-transform-easing` are declared once on `.button` and read by the single `transform` transition. Their *resting* value is the release pair (`--sc-motion-press-release-duration` 220ms + `--sc-motion-press-release-easing` springOut — `cubic-bezier(0.34, 1.56, 0.64, 1)`, y > 1 so it overshoots past 1 before settling).
- `.button:active:not(:disabled)` re-points those two custom properties at the existing press pair (`--sc-motion-press-duration` 160ms + `--sc-motion-press-easing` outStrong) — no new "press-in" token, reusing what Sprint 4 already shipped.

Net effect: pressing down snaps to `scale(0.985)` in 160ms (fast, decisive); releasing — the moment `:active` drops and the base rule's transform transition takes back over — eases back to `scale(1)` over 220ms with a spring overshoot. This is the accepted CSS approximation of a spring: no physics engine, no per-frame JS, just two durations/easings switched by state.

New tokens (added to `tokens/primitives.json` + `tokens/semantic.json`, regenerated via `tokens:build`):

| Token | Value | Note |
|---|---|---|
| `--sc-p-motion-duration-press-release` / `--sc-motion-press-release-duration` | 220ms | Release-phase duration. `--sc-motion-press-duration` (160ms) already existed and is reused for the press-in phase — no duplicate "fast" duration added. |
| `--sc-p-motion-easing-spring-out` / `--sc-motion-press-release-easing` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Release-phase easing — the only genuinely new easing curve; the y > 1 overshoot is what makes it read as a spring instead of a linear settle. |

## The key face (filled variants, 2026-10-07)

Primary is the Drams OP-1 Keys key (drams/036), horizontal, on the page surface; Levi's pick. Destructive shares the face so the filled variants are one object in two colours.

`--sc-color-control-key-shade` — `linear-gradient(135deg, transparent, key-shade)` laid over the fill: the Drams #EEE → #E3E3E3 face is ink at 5% over the base, so one value serves neutral, teal and error.

`--sc-shadow-control-key` — tuned by Levi (sc-tune record `output/tuning/Button/2026-10-07-1418`): a warm `2px 2px 6px` shade down-right (warm gray at 50%) and a tight `-1px -1px 1px 1px` lit rim up-left (warm white in light, cool white at 17% in dark). Lit from the top left. `--sc-shadow-control-key-hover` equals it, so hover changes colour only.

`--sc-shadow-control-key-pressed` — the rest geometry with the shade and rim softened by the Drams pressed ratios, plus an inner light (`inset 1px 1px 8px`), while the press-spring scales the key.

Disabled drops the face shade and the shadows: flat reads as unavailable.

Arrow and loading mark: the label's size, 14px large and 12px small, from per-size role tokens (`--sc-size-button-icon-lg`, `--sc-size-button-icon-sm`). Label-to-arrow gap is 8px (`gap-md`) at both sizes.

Sound: every click plays the `press` role sound (Drams 029). `sound={false}` opts one instance out. Loading shows the studio's `WorkingMark` in place of the arrow.

Retired from Button: `--sc-shadow-control-raised` and `--sc-shadow-control-bevel` (neumorphic). The tokens stay published until no consumer reads them.

## Reduced-motion

`@media (prefers-reduced-motion: reduce)` kills the transition and the press-scale. The loading `WorkingMark` holds still on its own reduced-motion rule. Functional path remains via color/shadow.
