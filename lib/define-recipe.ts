import type { StaticImageData } from "next/image";
import type { Recipe, RecipeSource } from "./types";

/** The address of a photo, tagged with its recipe: that is how lib/image-loader.ts finds its resized copies. */
export const photoSrc = (src: string, slug: string) => `${src}?photo=${slug}`;

const photo = (image: StaticImageData, slug: string): StaticImageData =>
  typeof image?.src === "string" ? { ...image, src: photoSrc(image.src, slug) } : image;

/**
 * Declares a recipe. Used by every content/recipes/<slug>/index.ts file:
 * typed authoring + derived fields computed in one place.
 */
export function defineRecipe(source: RecipeSource): Recipe {
  return {
    ...source,
    hero: photo(source.hero, source.slug),
    detail: photo(source.detail, source.slug),
    seoImages: ["1x1", "4x3", "16x9"].map((ratio) => `/images/recipes/${source.slug}/${ratio}.jpg`),
    totalMinutes: source.times.prep + source.times.cook + (source.times.rest ?? 0),
  };
}
