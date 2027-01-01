// url=https://www.figma.com/design/0zVoxaLJQkjHENYJlQk1VT/SCDS?node-id=459-2172
// source=https://github.com/The-Shokunin-Crafthouse/shokunin-brand-identity/blob/main/src/components/SectionDivider/SectionDivider.jsx
// component=SectionDivider

import figma from "figma"

/**
 * Code Connect — SectionDivider · SCDS library mapping.
 *
 * Figma side built 2026-10-05 in the SCDS library file (`0zVoxaLJQkjHENYJlQk1VT`),
 * page `458:4` → component set `459:2172`. The marks are generated from plusField.engine.js by
 * scripts/plusfield-to-figma.mjs, so the variants draw what the code draws.
 *
 *   Weight  VARIANT   hairline | band | block
 *
 * Publishing remains plan-gated (see ../CODE-CONNECT.md). `npm run figma:parse`
 * validates the code side.
 */

const weight = figma.selectedInstance.getEnum("Weight", {
  hairline: "hairline",
  band: "band",
  block: "block",
})

export default {
  id: "SectionDivider",
  imports: ["import { SectionDivider } from './SectionDivider'"],
  example: figma.code`<SectionDivider${figma.helpers.react.renderProp(
    "weight",
    weight,
  )}/>`,
  metadata: { nestable: true },
}
