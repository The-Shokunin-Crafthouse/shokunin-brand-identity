// url=https://www.figma.com/design/0zVoxaLJQkjHENYJlQk1VT/SCDS?node-id=460-8
// source=https://github.com/The-Shokunin-Crafthouse/shokunin-brand-identity/blob/main/src/components/HeadingRule/HeadingRule.jsx
// component=HeadingRule

import figma from "figma"

/**
 * Code Connect — HeadingRule · SCDS library mapping.
 *
 * Figma side built 2026-10-05 in the SCDS library file (`0zVoxaLJQkjHENYJlQk1VT`),
 * page `458:5` → component set `460:8`. The marks are generated from plusField.engine.js by
 * scripts/plusfield-to-figma.mjs, so the variants draw what the code draws.
 *
 *   Variant  VARIANT   title | eyebrow
 *   Label    TEXT      the heading text → children
 *
 * Publishing remains plan-gated (see ../CODE-CONNECT.md). `npm run figma:parse`
 * validates the code side.
 */

const variant = figma.selectedInstance.getEnum("Variant", {
  title: "title",
  eyebrow: "eyebrow",
})
const label = figma.selectedInstance.getString("Label")

export default {
  id: "HeadingRule",
  imports: ["import { HeadingRule } from './HeadingRule'"],
  example: figma.code`<HeadingRule${figma.helpers.react.renderProp(
    "variant",
    variant,
  )}>${figma.helpers.react.renderChildren(label)}</HeadingRule>`,
  metadata: { nestable: true },
}
