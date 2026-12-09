"use client";

/**
 * Where next/image finds a photo at a given width (next.config.ts, `loaderFile`).
 *
 * The photos are imported in the code, so Next gives each one an address with
 * a hash of its content. scripts/image-variants.mjs writes resized WebP copies
 * beside it at build time; this returns the copy of the width asked for:
 *
 *   /_next/static/media/hero.<hash>.jpg, 640  →  /_next/static/media/hero.<hash>-w640.webp
 *
 * Nothing is resized on the fly, so nothing depends on the host's image
 * service or its quota. In development there are no copies: the original is
 * served as it is.
 */
const PHOTO = /^(\/_next\/static\/(?:[^?#]*\/)?media\/[^/?#]+)\.(?:jpe?g|png)$/i;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const photo = PHOTO.exec(src);
  if (!photo || process.env.NODE_ENV !== "production") return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
  return `${photo[1]}-w${width}.webp`;
}
