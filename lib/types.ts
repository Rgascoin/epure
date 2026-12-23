import type { Tag } from "./tags";
import type { StaticImageData } from "next/image";

/**
 * Units are keys, not display strings: it keeps quantities scalable,
 * lets us pluralise properly in French and generate clean structured data.
 */
export type UnitKey =
  | "g"
  | "kg"
  | "ml"
  | "cl"
  | "l"
  | "cas" // cuillère à soupe
  | "cac" // cuillère à café
  | "pincee"
  | "gousse"
  | "brin"
  | "feuille"
  | "tranche"
  | "botte"
  | "branche"
  | "bouteille"
  | "rouleau"
  | "sachet"
  | "noix"
  | "tour"; // tour de moulin

export interface Ingredient {
  /** Base quantity for `recipe.servings`. Omit for "to taste" items. */
  qty?: number;
  unit?: UnitKey;
  /** Singular / base name, lowercase unless proper noun. e.g. "jaune d’œuf". */
  name: string;
  /** Plural name when it differs, used for counted items. e.g. "jaunes d’œufs". */
  plural?: string;
  /** Secondary info: cut, variety, temperature… e.g. "coupé en lardons de 5 mm". */
  note?: string;
  /** Rounding granularity once scaled (1 = whole items, 0.5 = halves, 5 = 5 g). */
  step?: number;
  /** Don’t scale with servings (e.g. salt for pasta water). */
  fixed?: boolean;
  optional?: boolean;
  /** `note` with its doses still marked. Derived (lib/doses.ts): never written by hand. */
  noteDoses?: string;
}

export interface IngredientGroup {
  title?: string;
  items: Ingredient[];
}

export interface Step {
  /** Short imperative title, e.g. "Saisir la viande". */
  title: string;
  /** Full instruction, 1–4 sentences. Doses go between braces: « Ajoutez {80 g} de sucre » (lib/doses.ts). */
  text: string;
  /** Optional timer surfaced in the UI and cooking mode. */
  timer?: { minutes: number; label: string };
  /** Optional pro tip shown under the step. */
  tip?: string;
  /** `text` and `tip` with their doses still marked. Derived (lib/doses.ts): never written by hand. */
  textDoses?: string;
  tipDoses?: string;
}

export interface MethodSection {
  title: string;
  steps: Step[];
}

export interface Nutrition {
  /** Per serving, estimated. */
  calories: number;
  protein: number;
  fat: number;
  saturatedFat: number;
  carbs: number;
  sugar: number;
  fiber: number;
  /** milligrams */
  sodium: number;
}

export interface Credit {
  photographer: string;
  /** Page of the photo on its source site. */
  url: string;
  /** Where the photo comes from (default « Pexels »). */
  source?: "Pexels" | "Unsplash" | "Pixabay" | "Wikimedia Commons" | "Flickr";
  /** Licence to cite when the source requires it, e.g. « CC BY 4.0 ». */
  license?: string;
}

export interface RecipeTheme {
  /** Vivid brand colour of the dish (backgrounds, large shapes). */
  accent: string;
  /** Text colour that sits on `accent`. */
  onAccent: string;
  /** Accent readable as text on the light background. */
  ink: string;
  /** Very light tint for surfaces. */
  tint: string;
  /** Very dark shade for immersive sections. */
  deep: string;
  /** CSS object-position of the hero photo (focal point). */
  focus?: string;
}

/** Editorial categories. Each one has its own page: /categories/<slug>. */
export type Category = "Entrée" | "Plat" | "Accompagnement" | "Dessert" | "Goûter" | "Sauce" | "Base";

export interface RecipeContent {
  slug: string;
  /** Display title, e.g. "Spaghetti alla carbonara". */
  title: string;
  /** <title> optimised for search (≤ 60 chars, primary keyword first). */
  seoTitle: string;
  /** Short human one-liner, ≤ 7 words, e.g. "Sans crème, et c’est tant mieux." */
  tagline: string;
  /** Meta description, 140–160 chars, answer-first. */
  description: string;
  /** "En bref": 2–3 sentence answer-first summary with the key numbers (quoted by AI engines). */
  summary: string;
  /** Editorial intro, 2–3 short paragraphs. */
  intro: string[];
  category: Category;
  cuisine: string;
  keywords: string[];
  diet?: Array<"vegetarian" | "vegan" | "glutenFree" | "lowLactose">;
  servings: number;
  servingsLabel: { one: string; other: string };
  times: { prep: number; cook: number; rest?: number };
  difficulty: "Facile" | "Intermédiaire" | "Exigeant";
  cost: "€" | "€€" | "€€€";
  season: string[];
  /**
   * Occasions and seasons the dish is a natural choice for (lib/tags.ts).
   * They drive the seasonal collections; leave empty for an all-year dish.
   */
  tags?: Tag[];
  equipment: string[];
  ingredients: IngredientGroup[];
  method: MethodSection[];
  /** "Pourquoi ça marche" — the food science behind the recipe. */
  science: { title: string; text: string }[];
  tips: string[];
  mistakes: string[];
  variations: { title: string; text: string }[];
  storage: string;
  pairing?: string;
  /** Optional shortcut version (docs/guide-redaction-recettes.md, « Version facile »). */
  easy?: EasyVersion;
  /**
   * Sauces only: the dishes of the site this sauce goes with. Each dish then
   * shows the sauce under its method, and the sauce lists the dishes.
   */
  pairings?: SaucePairing[];
  /** Sauces only: what the « labo des sauces » (/outils/sauces) can do with this one. */
  lab?: SauceLab;
  faq: { q: string; a: string }[];
  nutrition: Nutrition;
  /**
   * Short handwritten margin notes (≤ 6 words each), shown in a script font
   * next to the photos, e.g. "le guanciale, pas des lardons".
   */
  annotations: { hero: string; detail: string };
  images: {
    heroAlt: string;
    detailAlt: string;
    credits: { hero: Credit; detail: Credit };
  };
  datePublished: string;
  dateModified: string;
}

/**
 * The « version facile »: the same dish with a ready-made shortcut (bought
 * pizza dough, pastry, stock…). Shown with a switch above the ingredients.
 */
export interface EasyVersion {
  /** What you buy ready-made, lowercase, e.g. « pâte à pizza du commerce » (≤ 60 characters). */
  shortcut: string;
  /** What changes, honestly: time saved, what you lose, what to buy (60–320 characters). */
  note: string;
  times: { prep: number; cook: number; rest?: number };
  ingredients: IngredientGroup[];
  method: MethodSection[];
}

/** A dish a sauce goes with. Declared on the sauce, never on the dish. */
export interface SaucePairing {
  /** Slug of the dish (a recipe of another category). */
  slug: string;
  /**
   * « base »: the dish is built on this sauce (the béchamel of a gratin);
   * « with »: the sauce is served with the dish.
   */
  role: "base" | "with";
  /**
   * Why, said after the sauce's name on the dish page: lowercase start, no
   * final full stop (15–90 characters), e.g. « pour y tremper les frites, encore tiède ».
   */
  why: string;
}

/**
 * What the lab can do with a sauce: one dial (thickness, sharpness, colour…)
 * and a few additions. Every combination gives the quantities and what
 * changes in the method; some have a name of their own (« Sauce Mornay »).
 */
export interface SauceLab {
  /** What the recipe as written makes: « environ 50 cl, de quoi napper un gratin pour 4 » (≤ 80 characters). */
  makes: string;
  dial: {
    /** What the dial sets, one or two words: « Épaisseur », « Acidité ». */
    label: string;
    /** 2 to 4 positions, in order. Exactly one is the recipe as written (`base`). */
    steps: LabDialStep[];
  };
  /** 3 to 7 things one can add (or swap in). */
  additions: LabAddition[];
  /** Combinations of two additions or more that have a name. */
  blends: LabBlend[];
}

export interface LabDialStep {
  /** Address-safe id: « nappante ». */
  id: string;
  /** Lowercase label (≤ 24 characters). */
  label: string;
  /** The position that is the recipe as written. It has no `set`. */
  base?: boolean;
  /** Quantities that change, by ingredient name, for the recipe's servings. */
  set?: Record<string, number>;
  /** What it gives, and what to do differently if anything (30–200 characters). */
  effect: string;
  /** What this position is for (10–110 characters). */
  use: string;
}

export interface LabAddition {
  /** Address-safe id: « fromage ». */
  id: string;
  /** Lowercase label of the switch (≤ 32 characters): « fromage râpé ». */
  label: string;
  /** Name of the sauce with this addition alone (≤ 48 characters): « Béchamel au fromage ». */
  name: string;
  /** What to add, for the recipe's servings. */
  items: Ingredient[];
  /** Names of ingredients of the recipe this addition takes the place of. */
  replaces?: string[];
  /** When and how to add it, in the imperative (20–200 characters). */
  how: string;
  /** What it brings (20–160 characters). */
  effect: string;
  /** A caution worth showing: uncooked alcohol, an allergen, a shorter storage (≤ 160 characters). */
  caution?: string;
  /** Ids of additions it cannot be combined with. */
  excludes?: string[];
}

export interface LabBlend {
  /** Ids of the additions that make it (two or more). */
  with: string[];
  /** Its name (≤ 48 characters): « Sauce Mornay ». */
  name: string;
  /** What it is and what it goes with (40–240 characters). No history that cannot be checked. */
  text: string;
}

/** What a recipe file declares (content/recipes/<slug>/index.ts). */
export interface RecipeSource extends RecipeContent {
  theme: RecipeTheme;
  hero: StaticImageData;
  detail: StaticImageData;
  /** Shown in the home page "carnet". Keep it to a handful. */
  featured?: boolean;
}

/** A recipe as used by the site, with derived fields. */
export interface Recipe extends RecipeSource {
  /** Absolute-path images in 1:1, 4:3, 16:9 for structured data. */
  seoImages: string[];
  totalMinutes: number;
}
