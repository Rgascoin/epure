import { FISH_PATH } from "../tools";
import type { Side } from "./body";
import { preparerUnFiletDeCabillaud } from "./guides/cabillaud";
import { trancherUnGravlax } from "./guides/gravlax";
import { preparerUnFiletDeSaumon } from "./guides/saumon";

/**
 * What a « geste » page declares: its steps, and for each one the handwritten
 * notes pinned on the fish. Plain data, safe to import from a Server Component
 * (the 3D stage is loaded separately, in the browser).
 */

export type SpeciesSlug = "bar" | "saumon" | "cabillaud";
export type PlateName = "filets" | "filet-de-saumon" | "gravlax" | "filet-de-cabillaud";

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
  /** Last segment of the address: /outils/decoupe/poisson/<slug>. */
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
  species: { slug: SpeciesSlug; name: string; latin: string };
  /** The 3D plate that plays the steps, one pose each (see lib/fish/load.ts). */
  plate: PlateName;
  /** « Voir les arêtes » is left out when there is no bone left to see. */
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

export const leverLesFiletsDuBar: GestureGuide = {
  slug: "lever-les-filets-de-bar",
  title: "Lever les filets d’un bar",
  gesture: "Lever les filets",
  tagline: "Deux incisions, la lame à plat, puis la pince.",
  seoTitle: "Lever les filets d’un bar : le geste en 3D, pas à pas",
  description:
    "Comment lever les filets d’un bar en 8 étapes : inciser derrière la tête, longer l’arête, parer, désarêter, lever la peau. Chaque geste est montré sur un bar en 3D.",
  summary:
    "Pour lever les filets d’un bar, incisez en biais derrière l’opercule jusqu’à l’arête centrale, puis longez le dos de la tête à la queue, la lame à plat sur les arêtes, et dégagez le filet par-dessus les côtes. Retournez le poisson pour le second filet. Parez la bordure ventrale, retirez les arêtes à la pince et, si la recette le demande, levez la peau.",
  keywords: [
    "lever les filets d’un bar",
    "lever des filets de bar",
    "découper un bar",
    "fileter un bar",
    "désarêter un filet de bar",
    "retirer la peau d’un filet",
    "filets de loup",
  ],
  species: { slug: "bar", name: "Bar", latin: "Dicentrarchus labrax" },
  plate: "filets",
  supply: "1 bar de 400 à 600 g, habillé",
  level: "Intermédiaire",
  minutes: 15,
  tools: ["Couteau filet de sole", "Pince à désarêter", "Planche à découper"],
  steps: [
    {
      title: "Prendre ses repères",
      text: "Le bar est habillé : écaillé, ébarbé, vidé, rincé, puis épongé. Avant de couper, repérez trois choses : le bord de l’opercule, derrière lequel passe la première incision ; la nageoire dorsale, qui trace la ligne du dos ; le pédoncule caudal, où le filet s’arrête. Activez « Voir les arêtes » : l’arête centrale file de la tête à la queue, les arêtes dorsales montent vers le dos, les côtes enveloppent la cavité abdominale.",
      tip: "Un poisson sec ne glisse pas. Épongez la peau et la planche avant de commencer.",
      notes: [
        {
          id: "opercule",
          text: "l’opercule : l’ouïe est dessous",
          anchor: { on: "skin", u: 0.225, y: 0.03 },
          dx: -70,
          dy: -120,
        },
        { id: "dorsale", text: "1re dorsale, épineuse", anchor: { on: "median", u: 0.44, y: 0.185 }, dx: 50, dy: -44 },
        { id: "pectorale", text: "nageoire pectorale", anchor: { on: "skin", u: 0.318, y: -0.052 }, dx: -90, dy: 104 },
        { id: "laterale", text: "ligne latérale", anchor: { on: "skin", u: 0.66, y: 0.01 }, dx: 60, dy: 104 },
        { id: "pedoncule", text: "pédoncule caudal", anchor: { on: "skin", u: 0.95, y: 0.02 }, dx: 10, dy: -110 },
        {
          id: "couteau",
          text: "couteau filet de sole, lame souple",
          anchor: { on: "knife", t: 0.55 },
          dx: -120,
          dy: 34,
        },
      ],
    },
    {
      title: "Inciser derrière la tête",
      text: "Retournez le poisson, dos vers vous, tête à gauche (à droite si vous êtes gaucher). Soulevez la nageoire pectorale et incisez en biais juste derrière l’opercule, de la nuque jusqu’au ventre. Enfoncez la lame jusqu’à buter sur l’arête centrale, sans la trancher.",
      tip: "Inclinez la lame vers la tête : vous récupérez la chair de la nuque au lieu de la laisser sur la carcasse.",
      notes: [
        {
          id: "biais",
          text: "en biais, derrière l’opercule",
          anchor: { on: "skin", u: 0.262, y: 0.03 },
          dx: -150,
          dy: -86,
        },
        {
          id: "butee",
          text: "on s’arrête sur l’arête centrale",
          anchor: { on: "skin", u: 0.318, y: -0.085 },
          dx: 70,
          dy: -92,
        },
      ],
    },
    {
      title: "Longer l’arête dorsale",
      text: "Tournez la lame vers la queue et couchez-la. Incisez le dos de la nuque au pédoncule caudal, au ras de la nageoire dorsale, d’abord sur 1 cm de profondeur. Repassez dans la même entaille par longs gestes, la lame glissant à plat sur les arêtes dorsales, jusqu’à sentir l’arête centrale sous la pointe.",
      tip: "La lame doit frotter sur les arêtes : ce bruit sec indique qu’il ne reste pas de chair dessus.",
      notes: [
        { id: "ras", text: "au ras de la dorsale", anchor: { on: "skin", u: 0.5, y: 0.112 }, dx: -60, dy: 96 },
        { id: "plat", text: "lame à plat, longs gestes", anchor: { on: "knife", t: 0.5 }, dx: 40, dy: 122 },
      ],
    },
    {
      title: "Dégager le filet",
      text: "Soulevez le filet de la main libre. Franchissez l’arête centrale, puis faites passer la lame par-dessus les côtes, toujours à plat, jusqu’au ventre. Détachez le filet au pédoncule caudal et retournez-le, côté chair vers vous.",
      tip: "Les arêtes intramusculaires restent dans le filet : une rangée de pointes sur sa première moitié, à retirer à la pince à désarêter.",
      notes: [
        {
          id: "arete",
          text: "l’arête centrale",
          anchor: { on: "median", u: 0.74, y: 0.01 },
          dx: 80,
          dy: 88,
          after: true,
        },
        {
          id: "cotes",
          text: "les côtes, restées sur la carcasse",
          anchor: { on: "median", u: 0.4, y: -0.05 },
          dx: -150,
          dy: 104,
          after: true,
        },
        {
          id: "chair",
          text: "le filet, côté chair",
          anchor: { on: "fillet", u: 0.75, y: -0.02 },
          dx: 90,
          dy: -52,
          after: true,
        },
        {
          id: "pince",
          text: "arêtes à retirer à la pince",
          anchor: { on: "fillet", u: 0.4, y: 0.03 },
          dx: -150,
          dy: -16,
          after: true,
        },
      ],
    },
    {
      title: "Lever le second filet",
      text: "Mettez le premier filet de côté et retournez le bar : le dos reste vers vous, la tête passe à droite. Incisez derrière l’opercule comme pour le premier filet. Longez ensuite le dos en partant cette fois de la queue, la lame à plat sur les arêtes dorsales, puis franchissez l’arête centrale et dégagez le filet par-dessus les côtes.",
      tip: "Gardez la carcasse : la tête, débarrassée de ses ouïes, et les arêtes font un fumet.",
      notes: [
        { id: "tete", text: "tête à droite", anchor: { on: "median", u: 0.1, y: 0.02 }, dx: 30, dy: 44 },
        {
          id: "queue",
          text: "on part de la queue",
          anchor: { on: "median", u: 0.99, y: 0.03 },
          dx: -20,
          dy: 60,
        },
        {
          id: "premier",
          text: "premier filet, mis de côté",
          anchor: { on: "fillet", u: 0.8, y: 0 },
          dx: 110,
          dy: 34,
        },
        {
          id: "second",
          text: "second filet",
          anchor: { on: "fillet", u: 0.4, y: 0.06, second: true },
          dx: 110,
          dy: -40,
          after: true,
        },
      ],
    },
    {
      title: "Parer le filet",
      text: "Travaillez un filet à la fois, côté chair vers vous. D’un seul trait de lame, retirez la bordure ventrale : une bande fine et grasse, qui porte les restes de la paroi abdominale et la base des nageoires. Égalisez ensuite le bord du dos, là où la lame a longé la nageoire dorsale.",
      tip: "Les parures ne se jettent pas : avec la carcasse, elles parfument le fumet.",
      notes: [
        {
          id: "bordure",
          text: "la bordure ventrale",
          anchor: { on: "fillet", u: 0.72, y: -0.07, second: true, part: "strip" },
          dx: -70,
          dy: 78,
          after: true,
        },
        {
          id: "net",
          text: "un filet aux bords nets",
          anchor: { on: "fillet", u: 0.6, y: 0.03, second: true },
          dx: -60,
          dy: -84,
          after: true,
        },
      ],
    },
    {
      title: "Désarêter",
      text: "Passez le bout des doigts sur la chair, de la tête vers la queue : les arêtes intramusculaires pointent en une rangée, à hauteur de la ligne latérale, sur la première moitié du filet. Saisissez chaque arête au ras de la chair avec la pince à désarêter et tirez dans son axe, en biais vers la tête, en retenant la chair de l’autre main.",
      tip: "Tirer droit vers le haut déchire la chair. Suivez l’inclinaison de l’arête : elle sort sans résister.",
      notes: [
        { id: "pince", text: "pince à désarêter", anchor: { on: "knife", t: 0.75 }, dx: 30, dy: -70 },
        {
          id: "rangee",
          text: "une rangée, côté tête",
          anchor: { on: "fillet", u: 0.56, y: 0.024, second: true },
          dx: -50,
          dy: -90,
        },
        {
          id: "axe",
          text: "on tire en biais, vers la tête",
          anchor: { on: "fillet", u: 0.5, y: -0.02, second: true },
          dx: -50,
          dy: 96,
        },
      ],
    },
    {
      title: "Lever la peau",
      text: "Posez le filet côté peau sur la planche, la queue vers votre main libre. Incisez la chair à 1 cm du bout de la queue, jusqu’à la peau, sans la traverser. Pincez ce bout de peau, couchez la lame presque à plat, le tranchant à peine incliné vers la peau, et poussez-la vers la tête par petits mouvements de scie, en tirant la peau dans l’autre sens.",
      tip: "C’est la peau qui bouge, pas le couteau. Pour une cuisson à l’unilatérale, gardez la peau et arrêtez-vous à l’étape précédente.",
      notes: [
        {
          id: "peau",
          text: "la peau, restée à plat",
          anchor: { on: "fillet", u: 0.75, y: -0.02, second: true, part: "skin" },
          dx: -70,
          dy: 90,
          after: true,
        },
        {
          id: "pret",
          text: "le filet, prêt à cuire",
          anchor: { on: "fillet", u: 0.6, y: 0.03, second: true, part: "meat" },
          dx: -60,
          dy: -78,
          after: true,
        },
      ],
    },
  ],
  faq: [
    {
      q: "Faut-il écailler le bar avant de lever les filets ?",
      a: "Oui si vous gardez la peau, pour une cuisson à l’unilatérale par exemple : les écailles se retirent bien plus facilement sur le poisson entier. Si vous levez la peau à la fin, l’écaillage ne sert à rien. Dans les deux cas, demandez au poissonnier un bar habillé : écaillé, ébarbé et vidé.",
    },
    {
      q: "Quel couteau utiliser pour lever des filets de poisson ?",
      a: "Un couteau filet de sole : une lame fine, longue et souple, qui plie pour suivre les arêtes. Elle doit être très bien affûtée, une lame qui accroche déchire la chair. Une pince à désarêter complète l’équipement.",
    },
    {
      q: "La méthode vaut-elle pour les autres poissons ?",
      a: "Oui pour les poissons ronds, qui donnent deux filets : daurade, maquereau, truite, merlan, lieu. Seuls les repères changent un peu. Les poissons plats, comme la sole ou le turbot, donnent quatre filets et se lèvent autrement, à partir de la ligne centrale.",
    },
    {
      q: "Que faire de la tête et des arêtes ?",
      a: "Un fumet. Retirez les ouïes, qui donnent de l’amertume, rincez la carcasse et les parures à l’eau froide, puis faites-les cuire 20 minutes à petits frémissements avec un oignon, un blanc de poireau et un bouquet garni. Au-delà, le fumet devient amer.",
    },
    {
      q: "Faut-il retirer la peau des filets de bar ?",
      a: "Rarement. La peau du bar est fine et devient croustillante à la poêle : pour une cuisson à l’unilatérale, gardez-la et arrêtez-vous après avoir désarêté. On la retire pour un tartare, un carpaccio ou une cuisson pochée.",
    },
  ],
  recipes: [],
  recipesNote: "",
  datePublished: "2026-12-09",
  dateModified: "2026-12-22",
};

/** Every gesture of the « Découpe du poisson » tool, in the order they are listed. */
export const fishGuides: GestureGuide[] = [
  leverLesFiletsDuBar,
  preparerUnFiletDeSaumon,
  trancherUnGravlax,
  preparerUnFiletDeCabillaud,
];

export const getFishGuide = (slug: string) => fishGuides.find((g) => g.slug === slug);

export const fishGuidePath = (guide: Pick<GestureGuide, "slug">) => `${FISH_PATH}/${guide.slug}`;

/** The gestures a recipe calls for, with the step of the guide that shows each one. */
export function gesturesForRecipe(recipeSlug: string) {
  return fishGuides.flatMap((guide) =>
    guide.recipes
      .filter((r) => r.slug === recipeSlug)
      .map((r) => ({ guide, step: r.step, gesture: r.gesture, at: r.at, href: gestureHref(guide, r.step) })),
  );
}

/** The guide, opened on one of its steps (1-based). */
export const gestureHref = (guide: Pick<GestureGuide, "slug">, step: number) =>
  `${fishGuidePath(guide)}?etape=${step}#geste`;

/** What is not drawn yet: shown as text, never as a link. */
export const upcomingFishGuides = [
  { gesture: "Habiller un bar", detail: "écailler, ébarber, vider" },
  { gesture: "Lever les filets d’une daurade", detail: "un poisson rond, plus haut et plus court" },
  { gesture: "Lever les filets d’une sole", detail: "un poisson plat et ses quatre filets" },
];
