# FolderTabs · token consumption

Spec ref: Ariakit's folder-tab reel, instagram.com/reel/Dgncu2YCZOm (Levi, 2026-12-12: "these exact specs"). Four steps: the curve, the border, the pixels, the first tab. The code transcribes the reel's CSS; only the names change (`--r`, `--surface`, `--edge` read SCDS role tokens).

Role tokens: `color.folderTabs.{surface,edge}` and `radius.folderTabs` (2026-12-12).

## Tokens

| Token | Use |
|---|---|
| `--sc-radius-folder-tabs` | the reel's `--r`: selected tab top corners, panel corners, and the curve box (r × r). Role token, = `space.12` (12px, the reel's 12 × 12) |
| `--sc-color-folder-tabs-surface` | the reel's `--surface`: the selected tab, its two curves and the panel, one fill. Role token, = `surface.floating` |
| `--sc-color-folder-tabs-edge` | the reel's `--edge`: the one ring around tab, curves and panel. Role token, = `border.default`. Named blocklist exception, see below |
| `--sc-border-width-default` | ring width, 1px (the reel's `- 1px`) |
| `--sc-color-text-secondary` | unselected tab label |
| `--sc-color-text-primary` | selected and hovered tab label, panel text |
| `--sc-color-text-disabled` | disabled tab label |
| `--sc-color-border-focus` / `--sc-border-width-focus` / `--sc-border-focus-offset` | focus ring (inset on a tab, outset on the panel) |
| `--sc-font-text-label-tab-*` | tab label, 13 / medium |
| `--sc-space-component-padding-inline-md` / `-block-md` | tab padding, 12 / 8 |
| `--sc-space-component-gap-sm` | gap between tabs |
| `--sc-space-layout-inset-sm` | panel padding |
| `--sc-motion-hover-duration` / `-easing` | label colour |
| `--sc-motion-press-scale` / `-duration` / `-easing`, `--sc-motion-press-release-duration` / `-easing` | label press, the shared press |
| `--sc-size-touch-target` | hit slop on coarse pointers (48px), on the label's `::after`, grown upward from the tab's foot; the tab still draws 36.5px. The row opens that room above the tabs and pulls itself back up by the same amount, so layout does not move |
| `--sc-size-icon-sm` + 2 × `--sc-space-component-padding-sm` | scroll key, 32px (glyph + inset, as the Stepper key) |
| `--sc-space-component-gap-md` | key to the first whole tab. Fade = key + this = 40px; also the row's `scroll-padding-inline`. Touch: 2 × `--sc-space-component-padding-inline-md` = 24px |
| `--sc-color-surface-raised`, `--sc-color-control-key-shade`, `--sc-shadow-control-key` | scroll key at rest: the shared control key, 135deg face |
| `--sc-color-control-key-hover-fill` / `-hover-ink`, `--sc-shadow-control-key-hover` | scroll key hover |
| `--sc-color-brand-accent-deep`, `--sc-color-text-on-accent`, `--sc-shadow-control-key-pressed` | scroll key pressed; its glyph takes `--sc-motion-press-scale` |
| `--sc-radius-pill` | scroll key shape |

Component constants, not tokens: `--folder-aa: 0.2px`, the reel's step 3 (antialiasing, not a size); `--folder-key-from: 0.75`, the scroll key's scale at the row's edge (the post's slide 3).

## The four steps

1. **The curve.** CSS cannot curve a corner outward, so each foot of the selected tab gets a pseudo-element `r × r`, `bottom: 0`, beside the tab (`::before { right: 100% }`, `::after { left: 100% }`). One `radial-gradient(circle at var(--x) 0, …)` paints it: transparent inside the circle, `--surface` outside. `--x` is `0%` on `::before` and `100%` on `::after`, the box's outer top corner.
2. **The border.** A ring one edge wide right on the circle: `transparent` to `r − 1px`, `--edge` to `r`, then `--surface`. The tab's border is 1px, so `right: 100%` (from the padding box) puts the ring's inner column on the tab's side edge, and `margin-block-end: −1px` puts the ring's bottom row on the panel's top edge. Tab side, curve and panel read as one line.
3. **The pixels.** A gradient stop is a hard edge. Each stop moves by a fifth of a pixel either side:

   ```css
   transparent calc(var(--r) - 1.2px),
   var(--edge) calc(var(--r) - 0.8px) calc(var(--r) - 0.2px),
   var(--surface) calc(var(--r) + 0.2px)
   ```

   In the code, `1px` is `--edge-width` and `0.2px` is `--folder-aa`; the values are the reel's.
4. **The first tab.** `.tabs:has(.tab:first-child[aria-selected="true"])` squares the panel's top-left corner and drops that tab's `::before`, which would otherwise hang past the panel.

## States × tokens

| State | Selector | Token shift |
|---|---|---|
| Unselected (default) | resting | label: `--sc-color-text-secondary`; transparent fill and edge |
| Unselected · hover | `.tab:hover:not([aria-selected="true"])` | label → `--sc-color-text-primary` |
| Selected | `aria-selected="true"` | fill `--sc-color-folder-tabs-surface`, edge `--sc-color-folder-tabs-edge`, label `--sc-color-text-primary`, both curves |
| Focus | `.tab:focus-visible` | inset ring `--sc-color-border-focus`; the panel's ring sits outside it |
| Active (pressed) | `.tab:active` | the label (not the tab) takes `--sc-motion-press-scale`, so the curves stay joined |
| Disabled | `aria-disabled="true"` | label `--sc-color-text-disabled`, `cursor: not-allowed`; skipped by the arrow keys, never selected |
| Scroll key · rest | `.key` | opacity and scale follow the scroll: 0 / 0.75 at that end, 1 / 1 a fade's width in |
| Scroll key · hover | `.key:hover` | `--sc-color-control-key-hover-fill`, ink `-hover-ink`, `--sc-shadow-control-key-hover` |
| Scroll key · active | `.key:active` | `--sc-color-brand-accent-deep`, `--sc-shadow-control-key-pressed`, glyph `--sc-motion-press-scale` |
| Scroll key · spent | `aria-disabled="true"` + `data-present` | flat (no fill, no shadow), `--sc-color-text-disabled`, `cursor: not-allowed`; holds the pointer until it leaves |
| Scroll key · focus | none | never takes focus (`tabIndex -1`, pointerdown prevented); keyboard moves by the tabs |

## Blocklist exception: the edge

The slop blocklist bans outline / stroke borders, and SCDS boxes are fills (2026-10-09). The reel's step 2 is this ring, and Levi asked for the exact spec, so the edge ships as a named exception for FolderTabs only, like the Secondary Button outline. It is not a precedent. To make the sheet fill-only, set `color.folderTabs.edge` to `color.folderTabs.surface`; the gradient then paints the curves in the surface colour and nothing else changes.

## Semantics

WAI-ARIA tabs with automatic activation: `tablist`, `tab` (`aria-selected`, `aria-controls`), `tabpanel` (`aria-labelledby`, `tabIndex 0`). Roving tabindex; Left / Right move and select, Home / End jump, disabled tabs are skipped. Unselected panels are `hidden`.

## Forced colors

The curves drop (the gradient would paint token colours on a forced ground). The selected tab keeps a `Highlight` edge, the panel edge is forced to `CanvasText`, disabled labels take `GrayText`.

## Reduced motion

No label colour fade, no press scale, no key scale (the key still fades in with the scroll), and the keys and selection scroll the row without smoothing. Selection still reads by the tab's sheet and the label ink.

## Overflow: Ariakit's scrollable-tabs post

Source: instagram.com/p/DgX5GxIFg6V (Levi 2026-12-12, "add more to it from this reel"). Five slides, one detail each:

1. **Fade the edges.** A row wider than its box scrolls sideways with no scrollbar. A mask fades each end, so a row cut mid-tab says it goes on.
2. **Keys for the mouse.** A mouse wheel does not scroll sideways, so a fine pointer gets a key on each side that has more tabs. A key pages by the row's width less both fades. Touch (`hover: none` or `pointer: coarse`) swipes and gets no keys.
3. **The fade grows with the scroll.** `--folder-start` and `--folder-end` (registered numbers) run 0 to 1 over the first and last fade's width of scroll, on a named scroll timeline (`--folder-row`, `timeline-scope` on the bar so the keys can read it). Fade width and key opacity and scale all read those two numbers. A row that fits has an inactive timeline: both stay 0, no fade, no keys.
4. **The key waits for the pointer.** At the end of the row the key has no use, but it stays under a pointer that is still on it, flat and disabled, so a fast extra click lands on nothing instead of on the tab that slid under it. It lets go on `pointerleave`; at rest it never blocks the tab beneath (`pointer-events: none` unless `data-present`).
5. **Focus stays clear of the fade.** `scroll-padding-inline` is the fade width. Every tab that takes focus or selection is scrolled inside it, sideways only (no `scrollIntoView`, which would also scroll the page).

When the row has scrolled the first tab away, the panel's top-left corner is round again even if the first tab is selected: no tab stands on it (`:not([data-scroll-start])`).

Browsers without scroll-driven animations (Firefox today) take a fallback: each end's fade and key are fully on or off by the position the component measures. Not yet verified in Firefox or Safari.

## Limits

Tabs never wrap. The fade mask runs left to right; a right-to-left row is not handled. The keys are aria-hidden: keyboard and screen-reader users move by the tabs, which is the tabs pattern.
