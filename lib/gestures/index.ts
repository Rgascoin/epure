import type { FishGestureGuide } from "../fish/guide";
import { fishGuides, upcomingFishGuides } from "../fish/guides";
import type { PoultryGestureGuide } from "../poultry/guide";
import { poultryGuides, upcomingPoultryGuides } from "../poultry/guides";
import { CUT_PATH, type CutCategory } from "../tools";
import type { GestureGuide } from "./guide";

/** A gesture, whatever its category: `category` tells which. */
export type AnyGuide = FishGestureGuide | PoultryGestureGuide;

/** The gestures of each category of « Découpe », then what is not drawn yet (shown as text, never as a link). */
export const guidesOf: Record<CutCategory["slug"], AnyGuide[]> = { poisson: fishGuides, volaille: poultryGuides };
export const upcomingOf: Record<CutCategory["slug"], Array<{ gesture: string; detail: string }>> = {
  poisson: upcomingFishGuides,
  volaille: upcomingPoultryGuides,
};

export const allGuides: AnyGuide[] = Object.values(guidesOf).flat();

export const getGuide = (category: CutCategory["slug"], slug: string) =>
  guidesOf[category].find((g) => g.slug === slug);

export const guidePath = (guide: Pick<GestureGuide, "category" | "slug">) =>
  `${CUT_PATH}/${guide.category}/${guide.slug}`;

/** The guide, opened on one of its steps (1-based). */
export const gestureHref = (guide: Pick<GestureGuide, "category" | "slug">, step: number) =>
  `${guidePath(guide)}?etape=${step}#geste`;

/** The gestures a recipe calls for, with the step of the guide that shows each one. */
export function gesturesForRecipe(recipeSlug: string) {
  return allGuides.flatMap((guide) =>
    guide.recipes
      .filter((r) => r.slug === recipeSlug)
      .map((r) => ({ guide, step: r.step, gesture: r.gesture, at: r.at, href: gestureHref(guide, r.step) })),
  );
}
