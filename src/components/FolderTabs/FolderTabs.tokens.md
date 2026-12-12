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
| `--sc-size-touch-target` | hit slop on coarse pointers (48px), on the label's `::after`, grown upward from the tab's foot; the tab still draws 36.5px |

Component constant: `--folder-aa: 0.2px`, the reel's step 3. Not a size, so not a token.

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

## Blocklist exception: the edge

The slop blocklist bans outline / stroke borders, and SCDS boxes are fills (2026-10-09). The reel's step 2 is this ring, and Levi asked for the exact spec, so the edge ships as a named exception for FolderTabs only, like the Secondary Button outline. It is not a precedent. To make the sheet fill-only, set `color.folderTabs.edge` to `color.folderTabs.surface`; the gradient then paints the curves in the surface colour and nothing else changes.

## Semantics

WAI-ARIA tabs with automatic activation: `tablist`, `tab` (`aria-selected`, `aria-controls`), `tabpanel` (`aria-labelledby`, `tabIndex 0`). Roving tabindex; Left / Right move and select, Home / End jump, disabled tabs are skipped. Unselected panels are `hidden`.

## Forced colors

The curves drop (the gradient would paint token colours on a forced ground). The selected tab keeps a `Highlight` edge, the panel edge is forced to `CanvasText`, disabled labels take `GrayText`.

## Reduced motion

No label colour fade, no press scale. Selection still reads by the tab's sheet and the label ink.

## Limits

Tabs do not scroll or wrap. Three to five short labels fit at 390; past that, use a SegmentedControl or a select. A scroll container would clip the curves.
