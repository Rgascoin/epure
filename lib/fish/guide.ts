import type { GestureGuide } from "../gestures/guide";

export type SpeciesSlug = "bar" | "saumon" | "cabillaud";
export type PlateName = "filets" | "filet-de-saumon" | "gravlax" | "filet-de-cabillaud";

/** A gesture of the « Poisson » category: one species, one plate. */
export interface FishGestureGuide extends GestureGuide {
  category: "poisson";
  species: { slug: SpeciesSlug; name: string; latin: string };
  plate: PlateName;
}

export { fishGuides, upcomingFishGuides } from "./guides";
/** The recipe page reads the gestures of every category from here. */
export { gesturesForRecipe } from "../gestures";
