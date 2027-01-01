// url=https://www.figma.com/design/0zVoxaLJQkjHENYJlQk1VT/SCDS?node-id=459-4
// source=https://github.com/The-Shokunin-Crafthouse/shokunin-brand-identity/blob/main/src/components/PlusBullet/PlusBullet.jsx
// component=PlusBullet

import figma from "figma"

/**
 * Code Connect — PlusBullet · SCDS library mapping.
 *
 * Figma side built 2026-10-05 in the SCDS library file (`0zVoxaLJQkjHENYJlQk1VT`),
 * page `458:11` → component set `459:4`. The marks are generated from plusField.engine.js by
 * scripts/plusfield-to-figma.mjs, so the variants draw what the code draws.
 *
 *   Accent  VARIANT   false | true
 *
 * Publishing remains plan-gated (see ../CODE-CONNECT.md). `npm run figma:parse`
 * validates the code side.
 */

const accent = figma.selectedInstance.getEnum("Accent", {
  false: false,
  true: true,
})

export default {
  id: "PlusBullet",
  imports: ["import { PlusBullet } from './PlusBullet'"],
  example: figma.code`<PlusBullet${figma.helpers.react.renderProp(
    "accent",
    accent,
  )}/>`,
  metadata: { nestable: true },
}
