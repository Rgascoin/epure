import type { Side } from "../fish/body";
import type { CutCategory } from "../tools";

/**
 * What a « geste » page declares, whatever is being cut: its steps, and for
 * each one the handwritten notes pinned on the plate. Plain data, safe to
 * import from a Server Component (the 3D stage is loaded separately, in the
 * browser). Each category narrows it: lib/fish/guide.ts, lib/poultry/guide.ts.
 */

/** Where a note points to. */
export type Anchor =
  /** On the skin of a flank (by default the one facing up), at a height `y`. */
  | { on: "skin"; u: number; y: number; side?: Side }
  /** In the median plane of the fish: bones, fins, the flesh left on the carcass. */
  | { on: "median"; u: number; y: number }
  /**
   * On a fillet (the first one, or the `second`), on its flesh side. `part` follows what has been
   * taken off it: the trimmed ventral edge, the skinned flesh, or the inner side of the skin left behind.
   */
  | { on: "fillet"; u: number; y: number; second?: boolean; part?: "strip" | "meat" | "skin" }
  /**
   * On a fillet laid flesh up on the board: `b` runs from the back (0) to the belly (1), `h` from the
   * skin (0) to the flesh side (1). `piece` follows one of the pieces the plate has cut.
   */
  | { on: "filet"; u: number; b: number; h?: number; piece?: string }
  /**
   * On a bird, in its own space (lib/poultry/bird.ts), brought to the surface of the piece it is on.
   * `piece` follows one of the pieces the plate has cut; `inside` leaves the point where it is (a bone, a joint).
   */
  | { on: "bird"; at: [number, number, number]; piece?: string; inside?: boolean }
  /** A fixed point of the scene. */
  | { on: "board"; x: number; y: number; z: number }
  /** Along the tool in hand (knife or pliers): 0 at the tip, 1 at the heel. */
  | { on: "knife"; t: number };

export interface Note {
  id: string;
  text: string;
  anchor: Anchor;
  /** Offset of the note from its anchor, in pixels on a 720 px wide stage. */
  dx: number;
  dy: number;
  /** Describes the result: shown once the gesture has been played, not while it is. */
  after?: boolean;
}

export interface GestureStep {
  title: string;
  text: string;
  tip?: string;
  notes: Note[];
}

export interface GestureGuide {
  /** The category it belongs to (`cutCategories` in lib/tools.ts). */
  category: CutCategory["slug"];
  /** Last segment of the address: /outils/decoupe/<category>/<slug>. */
  slug: string;
  title: string;
  /** Short name of the gesture inside a list, e.g. « Lever les filets ». */
  gesture: string;
  tagline: string;
  /** <title>, primary keyword first (≤ 60 characters). */
  seoTitle: string;
  /** Meta description, answer-first (120–160 characters). */
  description: string;
  /** « En bref »: the whole gesture in 2–3 sentences, quoted by search and AI engines. */
  summary: string;
  keywords: string[];
  species: { slug: string; name: string; latin: string };
  /** The 3D plate that plays the steps, one pose each (see lib/gestures/load.ts). */
  plate: string;
  /** « Voir les arêtes » (or « les os ») is left out when there is no bone left to see. */
  boneless?: boolean;
  /** What the gesture is done on, e.g. « 1 bar de 400 à 600 g, habillé ». */
  supply: string;
  level: "Facile" | "Intermédiaire" | "Exigeant";
  /** Time for a first attempt, in minutes. */
  minutes: number;
  tools: string[];
  steps: GestureStep[];
  faq: { q: string; a: string }[];
  /**
   * Recipes of the site that call for one of these gestures: the recipe page
   * links to the guide (at that step), and the guide lists the recipes.
   * `at` is the title of the recipe step where the gesture is made: the link
   * then sits in that step (and in cooking mode). Without it, the recipe gets
   * a card under its method.
   */
  recipes: Array<{ slug: string; step: number; gesture: string; at?: string }>;
  /** One sentence above those recipes, on the guide's page. */
  recipesNote: string;
  datePublished: string;
  dateModified: string;
}
