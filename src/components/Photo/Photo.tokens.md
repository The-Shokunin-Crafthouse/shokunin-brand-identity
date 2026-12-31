# Photo · token consumption

| Token | Use |
|---|---|
| `--sc-radius-photo` | how far the squircle corner runs along each edge (16) |
| `--sc-color-surface-sunk` | ground while the photo loads |

Photos take squircle corners, never circular ones (Levi, 2026-12-30). `squircle.module.css` holds the curve; compose it on any element that shows a photo and set `--squircle-radius` for small sizes. FileUpload's thumbnail does. Avatars stay circles.

The curve is a fourth-power superellipse, the shape `corner-shape: squircle` draws. A 16px squircle cuts the diagonal by about 3.6px and an 8px arc by about 3.3px, so photos keep the corner size they had. Native apps: `RoundedRectangle(cornerRadius:style: .continuous)`.
