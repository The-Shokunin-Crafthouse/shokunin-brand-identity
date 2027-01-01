// url=https://www.figma.com/design/0zVoxaLJQkjHENYJlQk1VT/SCDS?node-id=9-897
// source=https://github.com/The-Shokunin-Crafthouse/shokunin-brand-identity/blob/main/src/components/Toast/Toast.jsx
// component=Toast

import figma from "figma"

/**
 * Code Connect — Toast · SCDS library mapping.
 *
 * Figma side read 2026-10-08 (stages/03-build/physical-controls/output/
 * toast-spec-from-figma.md): library file `0zVoxaLJQkjHENYJlQk1VT`, page
 * `24:7` → component set `9:897` (32 variants since 2026-10-10).
 *
 *   Tone       VARIANT   Success | Error | Warning | Info
 *   Glyph      VARIANT   Outline | Fill (Phosphor bold or fill)
 *   Placement  VARIANT   Floating | Inline
 *   Surface    VARIANT   Flat | Glass
 *
 * Every code prop that shapes the design has a Figma axis (Levi, 2026-10-10).
 * Behaviour props stay unmapped: `autoDismiss`, `onDismiss`, `dismissDisabled`.
 *
 * The message is a text layer, not a component property, so the example
 * carries a placeholder. Publishing stays plan-gated (see ../CODE-CONNECT.md);
 * `npm run figma:parse` validates the code side.
 */

const tone = figma.selectedInstance.getEnum("Tone", {
  Success: "success",
  Error: "error",
  Warning: "warning",
  Info: "info",
})
const glyph = figma.selectedInstance.getEnum("Glyph", {
  Outline: "outline",
  Fill: "fill",
})
const placement = figma.selectedInstance.getEnum("Placement", {
  Floating: "floating",
  Inline: "inline",
})
const surface = figma.selectedInstance.getEnum("Surface", {
  Flat: "flat",
  Glass: "glass",
})

export default {
  id: "Toast",
  imports: ["import { Toast } from './Toast'"],
  example: figma.code`<Toast${figma.helpers.react.renderProp(
    "tone",
    tone,
  )}${figma.helpers.react.renderProp(
    "glyph",
    glyph,
  )}${figma.helpers.react.renderProp(
    "placement",
    placement,
  )}${figma.helpers.react.renderProp("surface", surface)} onDismiss={() => { }}>
        Changes saved.
      </Toast>`,
  metadata: { nestable: true },
}
