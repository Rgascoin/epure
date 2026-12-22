/**
 * « L’accordeur de vins »: the data model. Everything here is safe to send to
 * the browser (no recipe is imported).
 */

export type FamilySlug =
  | "blanc-vif"
  | "blanc-ample"
  | "blanc-aromatique"
  | "rose"
  | "rouge-leger"
  | "rouge-souple"
  | "rouge-charpente"
  | "bulles"
  | "moelleux"
  | "doux-naturel";

/** From 0 (absent) to 4 (dominant). An editorial judgement, never a measure. */
export type Level = 0 | 1 | 2 | 3 | 4;

/** What a mouthful of the dish does. */
export type DishTrait = "gras" | "acide" | "sucre" | "sel" | "force" | "viande" | "iode" | "piquant";
export type DishProfile = Record<DishTrait, Level>;

/** What a mouthful of the wine does. */
export type WineTrait = "acidite" | "tanin" | "sucre" | "corps";
export interface WineProfile extends Record<WineTrait, Level> {
  bubbles?: boolean;
}

export interface Source {
  label: string;
  url: string;
}

export interface Appellation {
  name: string;
  region: string;
  /** Aromas the source names. */
  aromas: string[];
  /** One line: grape, mouth. */
  note: string;
  /** Serving temperature given by the source. */
  serve?: string;
  source: Source;
}

export interface WineFamily {
  slug: FamilySlug;
  name: string;
  /** With its article, inside a sentence: « un blanc vif ». */
  phrase: string;
  hook: string;
  text: string;
  profile: WineProfile;
  /** Colour of the wine in the glass, and of a text readable on it. */
  colour: string;
  onColour: string;
  glass: "tulipe" | "ballon" | "flute" | "petit";
  serve: string;
  /** Aromas shown around the glass, all found in the appellations below. */
  aromas: string[];
  examples: Appellation[];
  /** Same role on the table, without alcohol. */
  zero: { name: string; why: string };
  seoTitle: string;
  description: string;
}

/** A change made to the dish, and what it does to its profile. */
export interface Tweak {
  id: string;
  label: string;
  /** Steps up or down on the 0–4 scale. */
  set: Partial<Record<DishTrait, number>>;
}

export interface WineDish {
  /** Slug of the recipe. */
  slug: string;
  /** « une tartiflette »: completes « Quel vin avec … ? ». */
  phrase: string;
  profile: DishProfile;
  /** Only when the recipe names no wine (tea, beer): the family to suggest all the same. */
  fallback?: FamilySlug;
  /** Where each strong trait comes from in this recipe, lowercase. */
  from: Partial<Record<DishTrait, string>>;
  /** The wine region the dish shares, when it has one. */
  region?: string;
  /** Why the wine of the recipe page works: 1 to 3 sentences. */
  why: string;
  /** A family that does not work, and why. */
  avoid: { family: FamilySlug; why: string };
  zero: { name: string; why: string };
  tweaks: Tweak[];
}
