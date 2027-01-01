// url=https://www.figma.com/design/0zVoxaLJQkjHENYJlQk1VT/SCDS?node-id=459-2400
// source=https://github.com/The-Shokunin-Crafthouse/shokunin-brand-identity/blob/main/src/components/PlusThumbnail/PlusThumbnail.jsx
// component=PlusThumbnail

import figma from "figma"

/**
 * Code Connect — PlusThumbnail · SCDS library mapping.
 *
 * Figma side built 2026-10-05 in the SCDS library file (`0zVoxaLJQkjHENYJlQk1VT`),
 * page `458:13` → component set `459:2400`. The marks are generated from plusField.engine.js by
 * scripts/plusfield-to-figma.mjs, so the variants draw what the code draws.
 *
 *   Seed     VARIANT   atlas | kiln | ledger | harbor | orbit | field
 *   Surface  VARIANT   inverse | sunk
 *
 * Publishing remains plan-gated (see ../CODE-CONNECT.md). `npm run figma:parse`
 * validates the code side.
 */

const seed = figma.selectedInstance.getEnum("Seed", {
  atlas: "atlas",
  kiln: "kiln",
  ledger: "ledger",
  harbor: "harbor",
  orbit: "orbit",
  field: "field",
})
const surface = figma.selectedInstance.getEnum("Surface", {
  inverse: "inverse",
  sunk: "sunk",
})

export default {
  id: "PlusThumbnail",
  imports: ["import { PlusThumbnail } from './PlusThumbnail'"],
  example: figma.code`<PlusThumbnail${figma.helpers.react.renderProp(
    "seed",
    seed,
  )}${figma.helpers.react.renderProp("surface", surface)}/>`,
  metadata: { nestable: true },
}
