"use client";

/**
 * Where next/image finds a photo at a given width (next.config.ts, `loaderFile`).
 *
 * Recipe photos are imported in the code, so Next gives each one an address
 * with a hash of its content, and lib/define-recipe.ts adds the recipe to it
 * (`photoSrc`, a plain function: this file is client code, the recipes are not):
 *
 *   /_next/static/media/hero.<hash>.jpg?photo=riz-pilaf
 *
 * scripts/image-variants.mjs writes resized WebP copies to public/photos
 * before the build; this returns the copy of the width asked for, with the
 * hash as its version (the copies are cached for a year, see next.config.ts):
 *
 *   /photos/riz-pilaf/hero-w640.webp?v=<hash>
 *
 * Nothing is resized on the fly, so nothing depends on the host's image
 * service or its quota. In development there are no copies: the original is
 * served as it is.
 */
const PHOTO = /\/media\/([^/.?#]+)\.([^/.?#]+)\.(?:jpe?g|png)\?photo=([a-z0-9-]+)$/i;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const photo = PHOTO.exec(src);
  if (!photo || process.env.NODE_ENV !== "production") return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
  const [, name, hash, slug] = photo;
  return `/photos/${slug}/${name}-w${width}.webp?v=${hash}`;
}
