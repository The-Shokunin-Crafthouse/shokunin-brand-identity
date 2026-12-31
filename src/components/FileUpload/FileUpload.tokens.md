# FileUpload · token consumption

Spec ref: designmotionhq's file-upload reel, instagram.com/reel/Df2asmwDvzX (Levi, 2026-12-14: "add this component to SCDS"). Four signals: it answers back before the drop, honest progress, inline retry that never starts over, and a preview instead of a filename.

Role tokens: `color.fileUpload.{well,wellDrag,wellReject,thumb}`, `shadow.fileUpload.{well,drag}`, `radius.fileUpload`, `size.fileUpload.thumb` (2026-12-14).

## Tokens

| Token | Use |
|---|---|
| `--sc-color-file-upload-well` | zone fill at rest, hover-free states. = `color.input.well`: a dropzone is a field that takes files |
| `--sc-shadow-file-upload-well` | zone recess, lit from the top left (physical UI). Dropped when disabled |
| `--sc-color-surface-hover` | zone hover fill; remove key hover |
| `--sc-color-file-upload-well-drag` | zone fill while an accepted file is over it. Teal 8% light, 14% dark |
| `--sc-shadow-file-upload-drag` | accepted drag: inset 2px teal ring, 4px halo, 24px glow. The reel's border and glow |
| `--sc-color-brand-accent-ink` | zone glyph, title and hint on an accepted drag |
| `--sc-color-file-upload-well-reject` | zone fill while a refused file is over it. `status.error` at 10% light, 22% dark |
| `--sc-color-status-error-ink` | zone ink on a refused drag; a row's reason; a refused row's glyph |
| `--sc-radius-file-upload` | zone and row corner, = `radius.card` (8px). The thumbnail takes the same length as a squircle (`Photo/squircle.module.css`), which cuts about as deep as the 4px arc it replaced |
| `--sc-size-file-upload-thumb` | thumbnail, 48 square (= `space.48`) |
| `--sc-color-file-upload-thumb` | thumbnail ground, = `surface.sunk` |
| `--sc-color-brand-accent` / `--sc-color-status-warning` | progress fill while running / once stopped (through `Progress`, tone accent / warning) |
| `--sc-color-status-success-ink` | done tick |
| `--sc-color-text-primary` / `-secondary` / `-disabled` | title and name / hint and meta / disabled zone |
| `--sc-font-text-label-ui-medium-*` | zone title, file name |
| `--sc-font-text-caption-*` | zone hint, row meta, row reason (tabular figures) |
| `--sc-font-text-mono-chrome-*` | row percent (tabular figures), thumbnail extension |
| `--sc-color-border-focus` / `--sc-border-width-focus` / `--sc-border-focus-offset` | focus ring on the zone and the remove key |
| `--sc-space-layout-inset-md` | zone padding |
| `--sc-space-component-gap-sm` / `-md` | gaps; the glyph's rise on drag |
| `--sc-space-component-padding-sm` | row padding |
| `--sc-size-touch-target` | zone min height (3×), remove-key hit slop, text basis before the keys wrap (4×) |
| `--sc-size-icon-md` / `-sm` | zone glyph / row glyphs and remove key |
| `--sc-motion-hover-duration` / `-easing` | fill, ink, glyph rise (the ring and recess snap: no box-shadow transition, verify-light rule 6) |
| `--sc-motion-press-scale` / `-duration` / `-easing`, `--sc-motion-press-release-*` | zone and remove-key press |
| `--sc-motion-entrance-duration` / `-easing` | a row arriving |

## Zone states × tokens

| State | Selector | Token shift |
|---|---|---|
| Default | `[data-state='idle']` | `file-upload-well` fill, `file-upload-well` recess |
| Hover | `:hover` | fill → `surface-hover`, title → `text-primary` |
| Focus | `:focus-visible` | outset ring `border-focus` |
| Active | `:active` | `motion-press-scale` |
| Disabled | `[aria-disabled='true']` | recess dropped, all ink `text-disabled`, `cursor: not-allowed`; stays focusable and announced |
| Drag, accepted | `[data-state='drag']` | fill `well-drag`, shadow `file-upload-drag`, ink `brand-accent-ink`, glyph rises one `gap-sm`, copy "Release to upload" |
| Drag, refused | `[data-state='reject']` | fill `well-reject`, ink `status-error-ink`, warning glyph, copy "Can't take this" + the reason |

## Row states

| Status | Shows |
|---|---|
| `uploading` | percent (mono), bar (accent), "30 MB of 48 MB · 10 s left · 1.9 MB/s"; Cancel key |
| `failed` | bar held at its percent (warning), the reason, "Stopped at 90% · Retry picks up from here. The file is kept." (or "Retry sends it again" without `resumable`); Retry + Remove |
| `refused` | warning glyph and extension, the reason in a sentence, the size; Remove |
| `done` | the image's own pixels or the extension, "2.4 MB · Uploaded just now", success tick; Remove |

## Drag checks

During a drag the browser exposes each file's MIME type, not its name. The zone checks the type against `accept`, mapping common extensions (`.pdf`, `.png`, `.docx`, …) to their types; an extension it cannot map passes the drag and is checked by name on drop. Count is checked against `multiple` and `maxFiles`. A file that still slips through is refused on drop with its reason, never silently dropped.

## Semantics

The zone is a `<button>` described by the hint; Enter and Space open the picker. The file input is hidden, `tabIndex -1`, `aria-hidden`. Rows are a list labelled "Files"; each bar is a `progressbar` labelled by the file name. One polite live region announces start, each quarter, done, stopped, removed and refused, so a screen reader hears the story without every byte. Retry hands focus to the row's Cancel key; Remove hands focus back to the zone (both after a frame, since the pressed key unmounts).

## Physical UI and the blocklist

The zone is a fill-only recessed well with no resting frame. The teal ring exists only while a file is over the zone: an inset box-shadow state signal, the scds-v2 rule for hover, focus and drag. No dashed outline.

## Forced colors

The zone takes a `CanvasText` outline (its fill is lost), a 2px `Highlight` outline on an accepted drag and a dashed `CanvasText` outline on a refused one.

## Reduced motion

No fill or ring fade, no press scale, no glyph rise, no row entrance. Every state still reads by fill, ring and copy.

## Coarse pointers

A touch screen has nothing to drop, so the title reads "Upload files" with no "drop here". The remove key's hit area is grown to `size.touch-target`.
