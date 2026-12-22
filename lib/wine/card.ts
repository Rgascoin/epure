import type { StaticImageData } from "next/image";
import type { DishProfile, FamilySlug, WineDish } from "./types";

/** A dish as the browser receives it: the wine data, and what the recipe says. */
export interface CardData extends Pick<
  WineDish,
  "slug" | "phrase" | "from" | "region" | "why" | "avoid" | "zero" | "tweaks"
> {
  title: string;
  profile: DishProfile;
  hero: StaticImageData;
  focus?: string;
  /** « À boire avec », as written in the recipe. */
  text: string;
  /** Wines of the first family the recipe names, to show beside it. */
  named: string[];
  /** Every family the recipe names. */
  told: FamilySlug[];
  pick: FamilySlug;
  /** False when the recipe names no wine. */
  fromRecipe: boolean;
  others: Array<{ family: FamilySlug; text: string }>;
}

/** The notice of the public health code. One wording for the whole site. */
export const HEALTH_NOTICE = "L’abus d’alcool est dangereux pour la santé, à consommer avec modération.";

export const familyPathOf = (slug: FamilySlug) => `/outils/vins/familles/${slug}` as const;
export const dishPathOf = (slug: string) => `/outils/vins/avec/${slug}` as const;
