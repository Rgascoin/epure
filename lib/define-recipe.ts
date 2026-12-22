import type { StaticImageData } from "next/image";
import { plainDoses } from "./doses";
import type { IngredientGroup, MethodSection, Recipe, RecipeSource } from "./types";

/** The address of a photo, tagged with its recipe: that is how lib/image-loader.ts finds its resized copies. */
export const photoSrc = (src: string, slug: string) => `${src}?photo=${slug}`;

const photo = (image: StaticImageData, slug: string): StaticImageData =>
  typeof image?.src === "string" ? { ...image, src: photoSrc(image.src, slug) } : image;

const marked = (text?: string) => (text?.includes("{") ? text : undefined);

/** Takes the braces out of the notes, and keeps the marked version beside each of them (lib/doses.ts). */
const readGroups = (groups: IngredientGroup[]): IngredientGroup[] =>
  groups.map((g) => ({
    ...g,
    items: g.items.map((i) => (marked(i.note) ? { ...i, note: plainDoses(i.note!), noteDoses: i.note } : i)),
  }));

/** Same for the text and the tip of each step. */
const readMethod = (method: MethodSection[]): MethodSection[] =>
  method.map((section) => ({
    ...section,
    steps: section.steps.map((s) => ({
      ...s,
      text: plainDoses(s.text),
      ...(marked(s.text) && { textDoses: s.text }),
      ...(marked(s.tip) && { tip: plainDoses(s.tip!), tipDoses: s.tip }),
    })),
  }));

/**
 * Declares a recipe. Used by every content/recipes/<slug>/index.ts file:
 * typed authoring + derived fields computed in one place.
 */
export function defineRecipe(source: RecipeSource): Recipe {
  return {
    ...source,
    ingredients: readGroups(source.ingredients),
    method: readMethod(source.method),
    ...(source.easy && {
      easy: {
        ...source.easy,
        ingredients: readGroups(source.easy.ingredients),
        method: readMethod(source.easy.method),
      },
    }),
    hero: photo(source.hero, source.slug),
    detail: photo(source.detail, source.slug),
    seoImages: ["1x1", "4x3", "16x9"].map((ratio) => `/images/recipes/${source.slug}/${ratio}.jpg`),
    totalMinutes: source.times.prep + source.times.cook + (source.times.rest ?? 0),
  };
}
