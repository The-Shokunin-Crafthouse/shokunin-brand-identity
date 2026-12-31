/**
 * Photo — an image with squircle corners, the one way SCDS shows a photo.
 *
 * Photos never take circular corners (Levi, 2026-12-30: "they must be
 * squircles, not normal rounded corners"). The curve comes from
 * squircle.module.css, which any other element that shows a photo can
 * compose. Avatars stay circles.
 *
 * API: src, alt (required; pass "" for a decorative photo), ratio (CSS
 * aspect-ratio, such as "3 / 2"; omit to keep the photo's own), radius (a
 * token reference that replaces --sc-radius-photo at small sizes), className,
 * and any <img> attribute.
 */

import styles from './Photo.module.css';

export function Photo({ src, alt, ratio, radius, className = '', style, ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      {...rest}
      className={`${styles.photo} ${className}`}
      style={{
        ...(ratio && { aspectRatio: ratio }),
        ...(radius && { '--squircle-radius': radius }),
        ...style,
      }}
    />
  );
}
