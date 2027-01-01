// url=https://www.figma.com/design/0zVoxaLJQkjHENYJlQk1VT/SCDS?node-id=9-438
// source=https://github.com/The-Shokunin-Crafthouse/shokunin-brand-identity/blob/main/src/components/Button/Button.jsx
// component=Button

import figma from "figma"

/**
 * Code Connect — Button · SCDS library mapping.
 *
 * Figma side confirmed 2026-09-11 by an authenticated MCP read of the SCDS
 * library file (`0zVoxaLJQkjHENYJlQk1VT`), page `24:3` → component set `9:438`.
 * This replaces the original placeholder (`node-id=0-1` on the *brand* file
 * `ufNlysCwWz7y2FBk61DxbN`, best-guess property names) — both the file and the
 * node were wrong, and the `Ghost` enum value named a variant that exists on
 * neither side.
 *
 * The component set's real properties:
 *
 *   Variant      VARIANT   Primary | Secondary | Tertiary
 *   Size         VARIANT   Large | Small (added 2026-10-05)
 *   Icon         VARIANT   Trailing | None (added 2026-12-07; replaced the
 *                          Show Icon boolean, so one property sets the arrow)
 *   State        VARIANT   Default | Hover | Focus | Active | Disabled
 *   Label        TEXT      default "Button"
 *   Glyph        INSTANCE_SWAP  the arrow glyph (was named Icon until 2026-12-07)
 *
 * Two code props have no Figma counterpart and are therefore unmapped:
 *
 *   • `variant="destructive"` — the Figma set has no Destructive variant.
 *   • `loading` — the Figma set has no Loading state.
 *
 * Both are tracked in ../CODE-CONNECT.md. `State` is a design-time axis: only
 * `Disabled` has a code prop (Hover/Focus/Active are CSS pseudo-classes, not
 * props), so the other four options intentionally map to nothing.
 *
 * Publishing remains plan-gated — `figma connect publish` needs the
 * `code_connect:write` scope, which Figma offers only on Organization /
 * Enterprise. This account is on Professional (confirmed again 2026-09-11 via
 * the MCP `whoami`: plan "Studio", tier `pro`). `npm run figma:parse` validates
 * the code side without touching Figma and passes today.
 */

const variant = figma.selectedInstance.getEnum("Variant", {
  Primary: "primary",
  Secondary: "secondary",
  Tertiary: "tertiary",
})
const size = figma.selectedInstance.getEnum("Size", {
  Large: "lg",
  Small: "sm",
})
const disabled = figma.selectedInstance.getEnum("State", {
  Disabled: true,
})
const arrow = figma.selectedInstance.getEnum("Icon", {
  Trailing: true,
  None: false,
})
const label = figma.selectedInstance.getString("Label")

export default {
  id: "Button",
  imports: ["import { Button } from './Button'"],
  example: figma.code`<Button${figma.helpers.react.renderProp(
    "variant",
    variant,
  )}${figma.helpers.react.renderProp(
    "size",
    size,
  )}${figma.helpers.react.renderProp(
    "disabled",
    disabled,
  )}${figma.helpers.react.renderProp("arrow", arrow)}>
        ${figma.helpers.react.renderChildren(label)}
      </Button>`,
  metadata: { nestable: true },
}
