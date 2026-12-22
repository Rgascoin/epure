/**
 * The « Outils » section: what the site offers beside its recipes.
 * This list is the single source for the header menu, the footer, the hub
 * page, the home page block, the sitemap and llms.txt. To add a tool: add it
 * here, then create its page under app/outils/<slug>/.
 *
 * « Découpe » is one tool with categories (`cutCategories`): the gestures of
 * the fish live at /outils/decoupe/poisson/<geste>, those of another category
 * will live beside them.
 */

export const TOOLS_PATH = "/outils";
export const TIMER_PATH = "/outils/minuteur";
export const CUT_PATH = "/outils/decoupe";
export const FISH_PATH = "/outils/decoupe/poisson";
export const POULTRY_PATH = "/outils/decoupe/volaille";
export const SAUCE_LAB_PATH = "/outils/sauces";
export const WINE_PATH = "/outils/vins";

export interface Tool {
  slug: "minuteur" | "decoupe" | "sauces" | "vins";
  path: typeof TIMER_PATH | typeof CUT_PATH | typeof SAUCE_LAB_PATH | typeof WINE_PATH;
  /** Short name, for menus and cards. */
  name: string;
  /** One line under the name: what you get, said plainly. */
  hook: string;
  /** What you can do with it, for the hub card (2 sentences at most). */
  pitch: string;
  /** <title>, primary keyword first (≤ 60 characters). */
  seoTitle: string;
  /** Meta description, answer-first (120–160 characters). */
  description: string;
  keywords: string[];
  /** Label of the card's link. */
  cta: string;
  datePublished: string;
  dateModified: string;
}

export const hub = {
  path: TOOLS_PATH,
  name: "Outils",
  seoTitle: "Outils de cuisine en ligne : minuteur, découpe, sauces",
  description:
    "Minuteur, découpe en 3D, labo des sauces, accords mets et vins : les outils d’Épure, gratuits, sans publicité et sans compte, à côté des recettes.",
  keywords: [
    "outils de cuisine en ligne",
    "minuteur de cuisine",
    "découper un poisson",
    "lever des filets",
    "sauces dérivées",
  ],
} as const;

export const tools: Tool[] = [
  {
    slug: "decoupe",
    path: CUT_PATH,
    name: "Découpe",
    hook: "Le geste en 3D, étape par étape.",
    pitch:
      "Les gestes de découpe montrés en trois dimensions : lever les filets d’un bar, trancher un gravlax, découper un poulet cru ou une volaille rôtie, quadriller un magret.",
    seoTitle: "Gestes de découpe en 3D : poisson et volaille",
    description:
      "Les gestes de découpe en 3D, étape par étape : lever les filets d’un poisson, découper un poulet cru ou rôti, quadriller un magret. Gratuit, sans publicité.",
    keywords: [
      "gestes de découpe",
      "découper un poisson",
      "lever des filets de poisson",
      "découper un poulet",
      "découper une volaille",
      "techniques de découpe",
    ],
    cta: "Voir les gestes",
    datePublished: "2026-12-09",
    dateModified: "2026-12-22",
  },
  {
    slug: "minuteur",
    path: TIMER_PATH,
    name: "Minuteur",
    hook: "Plusieurs cuissons à la fois.",
    pitch:
      "Un minuteur par casserole, chacun avec son nom. Il sonne même si vous lisez une recette entre-temps, et il retrouve ses comptes à rebours si la page se recharge.",
    seoTitle: "Minuteur de cuisine en ligne, gratuit et sans pub",
    description:
      "Un minuteur de cuisine en ligne, gratuit et sans publicité : lancez plusieurs comptes à rebours à la fois, nommez-les, mettez-les en pause. Rien à installer.",
    keywords: [
      "minuteur en ligne",
      "minuteur de cuisine",
      "compte à rebours",
      "minuteur œuf à la coque",
      "plusieurs minuteurs",
    ],
    cta: "Lancer un minuteur",
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
  },
  {
    slug: "sauces",
    path: SAUCE_LAB_PATH,
    name: "Labo des sauces",
    hook: "Une base, un réglage, des ajouts.",
    pitch:
      "Partez d’une sauce du carnet, réglez-la plus épaisse ou plus vive, ajoutez ce que vous avez sous la main : le labo dit quelle sauce vous obtenez, avec ses quantités et ce qui change dans le geste.",
    seoTitle: "Labo des sauces : dérivées, variantes, proportions",
    description:
      "Partez d’une béchamel, d’une mayonnaise ou d’une vinaigrette, réglez-la, ajoutez un ingrédient : le labo donne la sauce obtenue, ses quantités et le geste.",
    keywords: [
      "sauces dérivées",
      "variantes de sauces",
      "sauce mornay",
      "sauce tartare",
      "sauce choron",
      "proportions béchamel",
      "sauces mères",
    ],
    cta: "Ouvrir le labo",
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
  },
  {
    slug: "vins",
    path: WINE_PATH,
    name: "Accordeur de vins",
    hook: "Pourquoi un plat et un vin s’accordent.",
    pitch:
      "Choisissez un plat du carnet : l’accordeur dit quelle famille de vins lui convient, laquelle le gêne, et pourquoi. Chaque plat a aussi sa boisson sans alcool.",
    seoTitle: "Accords mets et vins : l’outil, plat par plat",
    description:
      "Choisissez un plat ou un vin : l’accordeur dit quelle famille convient, pourquoi, et quoi servir sans alcool. Gratuit, sans marque, sans vente et sans publicité.",
    keywords: [
      "accords mets et vins",
      "quel vin avec quel plat",
      "familles de vins",
      "boisson sans alcool avec un plat",
    ],
    cta: "Voir les accords",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
  },
];

export const getTool = (slug: Tool["slug"]) => tools.find((t) => t.slug === slug)!;

/**
 * What « Découpe » covers, one page each under /outils/decoupe/<slug>. The
 * gestures of a category are declared with its 3D data (lib/fish/guides,
 * lib/poultry/guides) and listed by lib/cuts.ts.
 */
export interface CutCategory {
  slug: "poisson" | "volaille";
  path: typeof FISH_PATH | typeof POULTRY_PATH;
  /** Short name, for breadcrumbs and lists: « Poisson ». */
  name: string;
  /** Full name, where the category stands alone: « Découpe du poisson ». */
  title: string;
  /** The button that shows what lies under the skin, and its name in the address (?aretes=1). */
  bones: { label: string; param: string };
  /** One line under the name. */
  hook: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  datePublished: string;
  dateModified: string;
}

export const cutCategories: CutCategory[] = [
  {
    slug: "poisson",
    path: FISH_PATH,
    name: "Poisson",
    title: "Découpe du poisson",
    bones: { label: "Voir les arêtes", param: "aretes" },
    hook: "Les gestes du poissonnier.",
    seoTitle: "Découper un poisson : les gestes en 3D, pas à pas",
    description:
      "Bar, saumon, cabillaud : lever des filets, désarêter, lever la peau, tailler des pavés, trancher un gravlax. Les gestes du poissonnier en 3D, étape par étape.",
    keywords: [
      "découper un poisson",
      "lever des filets de poisson",
      "désarêter un filet",
      "retirer la peau d’un filet",
      "lever les filets d’un bar",
      "préparer un filet de saumon",
      "trancher un gravlax",
      "enlever les arêtes du cabillaud",
    ],
    datePublished: "2026-12-09",
    dateModified: "2026-12-22",
  },
  {
    slug: "volaille",
    path: POULTRY_PATH,
    name: "Volaille",
    title: "Découpe de la volaille",
    bones: { label: "Voir les os", param: "os" },
    hook: "Les gestes du volailler.",
    seoTitle: "Découper une volaille : les gestes en 3D, pas à pas",
    description:
      "Poulet cru en 8 morceaux, poulet rôti, chapon, dinde, pintade, magret : où passe le couteau, où cède l’articulation. Les gestes en 3D, étape par étape.",
    keywords: [
      "découper une volaille",
      "découper un poulet cru",
      "découper un poulet rôti",
      "découper un poulet en 8 morceaux",
      "découper une dinde",
      "découper un chapon",
      "sot-l’y-laisse",
      "quadriller un magret",
    ],
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
  },
];

export const getCutCategory = (slug: CutCategory["slug"]) => cutCategories.find((c) => c.slug === slug)!;

/** Is this pathname inside the « Outils » section? */
export const inTools = (pathname: string) => pathname === TOOLS_PATH || pathname.startsWith(`${TOOLS_PATH}/`);
