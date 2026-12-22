import type { GestureGuide } from "../gestures/guide";

export type PoultrySlug = "poulet" | "canard";
export type PoultryPlateName = "poulet-cru" | "volaille-rotie" | "magret";

/** A gesture of the « Volaille » category. */
export interface PoultryGestureGuide extends GestureGuide {
  category: "volaille";
  species: { slug: PoultrySlug; name: string; latin: string };
  plate: PoultryPlateName;
}
