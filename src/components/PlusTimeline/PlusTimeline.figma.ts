// url=https://www.figma.com/design/0zVoxaLJQkjHENYJlQk1VT/SCDS?node-id=461-73
// source=https://github.com/The-Shokunin-Crafthouse/shokunin-brand-identity/blob/main/src/components/PlusTimeline/PlusTimeline.jsx
// component=PlusTimeline

import figma from "figma"

/**
 * Code Connect — PlusTimeline · SCDS library mapping.
 *
 * Figma side built 2026-10-05 in the SCDS library file (`0zVoxaLJQkjHENYJlQk1VT`),
 * page `458:10` → component set `461:73`. The marks are generated from plusField.engine.js by
 * scripts/plusfield-to-figma.mjs, so the variants draw what the code draws.
 *
 *   Steps         VARIANT   3 | 4 (sets how many labels are read)
 *   Current       VARIANT   0 … steps − 1
 *   Step 1 … 4    TEXT      the step labels
 *
 * Publishing remains plan-gated (see ../CODE-CONNECT.md). `npm run figma:parse`
 * validates the code side.
 */

// The step labels are text properties. Both step counts read the first three.
const steps = ["Step 1", "Step 2", "Step 3"]
if (figma.selectedInstance.getPropertyValue("Steps") === "4") {
  steps.push("Step 4")
}
const labels = steps.map((name) =>
  JSON.stringify(figma.selectedInstance.getString(name)),
)
const current = figma.selectedInstance.getEnum("Current", {
  "0": 0,
  "1": 1,
  "2": 2,
  "3": 3,
})

export default {
  id: "PlusTimeline",
  imports: ["import { PlusTimeline } from './PlusTimeline'"],
  example: figma.code`<PlusTimeline label="Steps" steps={[${labels.join(", ")}]}${figma.helpers.react.renderProp(
    "current",
    current,
  )}/>`,
  metadata: { nestable: true },
}
