/**
 * What the films can show. Data only: no three.js here, so that the checks and
 * the draft writer can read it. One line per food is enough for most of them:
 * a shape, its colours raw then cooked, and what it looks like whole on the table.
 */

/** Shapes of a piece, once cut (lib/film/props/pieces.ts draws them). */
export type PieceShape =
  | "baton" // lardon, stick of vegetable
  | "lamelle" // arc of onion, pepper, shallot
  | "rondelle" // round slice
  | "de" // cube
  | "bille" // pea, berry, cherry tomato
  | "feuille" // herb, salad
  | "copeau" // grated cheese, zest
  | "quartier" // wedge of apple, lemon, tomato
  | "tranche" // thin slice of mushroom, almond
  | "patate" // whole potato, whole mushroom: an irregular ball
  | "petale" // corn flake: a thin curled chip
  | "noix" // soft lump: mustard, minced meat, chestnut, beaten egg white
  | "oeuf" // egg in its shell
  | "brin" // sprig of dill or thyme
  | "gousse"; // vanilla pod

/** What stands on the table before the recipe starts. */
export type WholeShape =
  | "patate"
  | "tranches" // sandwich bread
  | "bulbe" // onion, shallot
  | "ail"
  | "racine" // carrot, leek, courgette: long and turned
  | "boule" // tomato, apple, lemon
  | "oeuf"
  | "bloc" // butter, chocolate, cheese
  | "meule" // whole round cheese
  | "bouteille"
  | "pot" // jar, yogurt, cream
  | "bol" // the pieces, in a bowl
  | "poudre" // a heap in a bowl
  | "bouquet" // a bunch of herbs
  | "volaille" // a whole bird, ready to roast
  | "filet" // a side of fish
  | "gousse"; // a vanilla pod or two, lying there

export interface Food {
  piece?: PieceShape;
  /** Raw, then cooked, then where it browns most. */
  raw: string;
  cooked?: string;
  brown?: string;
  /** Second colour: fat of a lardon, rim of a round, skin of a wedge, vein of a leaf. */
  inner?: string;
  size?: number;
  whole?: WholeShape;
  /** Shrinks by this share while it cooks. */
  shrink?: number;
  /** For what is poured: its colour, and how clear it is (0 clear, 1 opaque). */
  liquid?: { colour: string; opacity: number; from: "bouteille" | "pichet" | "bol" };
}

export const FOODS = {
  /* vegetables */
  "pomme de terre": {
    piece: "rondelle",
    raw: "#fdefc4",
    inner: "#f8dd93",
    cooked: "#f1cf86",
    brown: "#d79a4e",
    whole: "patate",
  },
  "pomme de terre entière": { piece: "patate", raw: "#dcb273", inner: "#a9773f", cooked: "#e2b877", whole: "patate" },
  oignon: { piece: "lamelle", raw: "#fbf6ea", cooked: "#f0cd90", brown: "#d9a35a", whole: "bulbe", shrink: 0.14 },
  échalote: {
    piece: "lamelle",
    raw: "#f3dfe6",
    cooked: "#e8c3a0",
    brown: "#c98f58",
    whole: "bulbe",
    size: 0.7,
    shrink: 0.14,
  },
  ail: { piece: "de", raw: "#fbf3dc", cooked: "#efd59a", brown: "#cf9a4c", size: 0.45, whole: "ail" },
  carotte: {
    piece: "rondelle",
    raw: "#f0883a",
    inner: "#f7a65c",
    cooked: "#e87a2c",
    brown: "#c8602a",
    size: 0.62,
    whole: "racine",
  },
  courgette: {
    piece: "rondelle",
    raw: "#dfe8a8",
    inner: "#4f8a3f",
    cooked: "#d3d68a",
    brown: "#b59a4a",
    size: 0.8,
    whole: "racine",
  },
  poireau: {
    piece: "rondelle",
    raw: "#dcebb4",
    inner: "#8fbf5e",
    cooked: "#c9d98a",
    size: 0.6,
    whole: "racine",
    shrink: 0.15,
  },
  champignon: {
    piece: "tranche",
    raw: "#f3e6d2",
    inner: "#b98d66",
    cooked: "#c99a68",
    brown: "#8a5a34",
    whole: "bol",
    shrink: 0.25,
  },
  tomate: { piece: "quartier", raw: "#e2472f", inner: "#f07a58", cooked: "#c93a24", whole: "boule" },
  poivron: { piece: "lamelle", raw: "#e0402c", cooked: "#c9472c", brown: "#8f3420", whole: "boule", size: 1.05 },
  "petits pois": { piece: "bille", raw: "#86bb4a", cooked: "#7aa845", size: 0.55, whole: "bol" },
  épinard: { piece: "feuille", raw: "#5f9a42", inner: "#a9cf7c", cooked: "#3f7030", whole: "bol", shrink: 0.35 },
  citron: { piece: "quartier", raw: "#f5d33c", inner: "#fbeb9a", whole: "boule" },
  pomme: { piece: "quartier", raw: "#f6e6b4", inner: "#c9402c", cooked: "#eebf6c", brown: "#c98436", whole: "boule" },
  persil: { piece: "feuille", raw: "#5fa03c", inner: "#8fc25c", size: 0.4, whole: "bol" },
  ciboulette: { piece: "baton", raw: "#69a843", inner: "#7db953", size: 0.32, whole: "bol" },
  aneth: { piece: "brin", raw: "#5f9a3e", size: 0.8, whole: "bouquet" },
  thym: { piece: "brin", raw: "#7d8f5a", size: 0.62, whole: "bouquet" },
  orange: { piece: "quartier", raw: "#ef8f2e", inner: "#f9c06a", whole: "boule" },
  marron: { piece: "noix", raw: "#c48a4e", inner: "#8f5a2c", cooked: "#b87a40", size: 0.95, whole: "bol" },
  salade: { piece: "feuille", raw: "#9abf58", inner: "#dfe9a4", whole: "bol" },
  potiron: {
    piece: "de",
    raw: "#ee9530",
    inner: "#f6b257",
    cooked: "#e68a24",
    brown: "#c56f1c",
    size: 1.3,
    whole: "bol",
  },
  "dés de pomme de terre": {
    piece: "de",
    raw: "#fbeab8",
    cooked: "#f0d48c",
    brown: "#d79a4e",
    size: 1.15,
    whole: "bol",
  },
  navet: { piece: "de", raw: "#f7efe2", inner: "#c79ac0", cooked: "#efe2c4", size: 1.1, whole: "bol" },
  "céleri-rave": { piece: "de", raw: "#f2e8cc", cooked: "#e8d6a4", size: 1.1, whole: "bol" },
  "champignons émincés": {
    piece: "tranche",
    raw: "#f3e6d2",
    inner: "#b98d66",
    cooked: "#c08a55",
    brown: "#7d4e2c",
    size: 1.15,
    whole: "bol",
  },

  /* meat, fish */
  lardons: {
    piece: "baton",
    raw: "#e88f84",
    inner: "#fff3e8",
    cooked: "#ad603b",
    brown: "#8c4321",
    whole: "bol",
    shrink: 0.13,
  },
  bœuf: {
    piece: "de",
    raw: "#b5443e",
    inner: "#d98a7c",
    cooked: "#8a5a3e",
    brown: "#5f3a26",
    size: 1.35,
    whole: "bol",
    shrink: 0.12,
  },
  jambon: { piece: "tranche", raw: "#f0aca0", inner: "#f8d6cb", size: 1.5, whole: "bol" },
  poulet: {
    piece: "de",
    raw: "#f3c9b4",
    inner: "#fbe3d4",
    cooked: "#efd2a0",
    brown: "#c88a48",
    size: 1.2,
    whole: "bol",
    shrink: 0.1,
  },
  crevettes: {
    piece: "lamelle",
    raw: "#c9b8b4",
    cooked: "#f29a78",
    brown: "#e27a54",
    size: 1.15,
    whole: "bol",
    shrink: 0.12,
  },

  "chair à saucisse": { piece: "noix", raw: "#e8a090", inner: "#f6d2c4", cooked: "#c98f68", size: 1.35, whole: "bol" },
  "saumon fumé": { piece: "tranche", raw: "#f08a5c", inner: "#f7b79a", size: 1.4, whole: "bol" },
  "œufs de lump": { piece: "bille", raw: "#2a2630", size: 0.34, whole: "bol" },
  volaille: { raw: "#f3d3b0", whole: "volaille" },
  saumon: { raw: "#ee7f52", inner: "#f8b596", whole: "filet" },

  /* dairy, eggs */
  beurre: { piece: "de", raw: "#fbe08a", cooked: "#f6cf62", size: 0.95, whole: "bloc" },
  comté: { piece: "copeau", raw: "#f7dd92", cooked: "#f3c65e", brown: "#c98436", whole: "bloc" },
  gruyère: { piece: "copeau", raw: "#f8e4a4", cooked: "#f3c969", brown: "#c98436", whole: "bloc" },
  parmesan: { piece: "copeau", raw: "#f5e3ae", cooked: "#efca72", brown: "#c98a40", whole: "bloc" },
  reblochon: { raw: "#e6ac6c", inner: "#fef3d3", whole: "meule" },
  œuf: { piece: "bille", raw: "#f6a823", cooked: "#f3bf4e", size: 1.5, whole: "oeuf" },
  "œuf entier": { piece: "oeuf", raw: "#e8c19c", inner: "#c98f66", whole: "oeuf" },
  "blancs en neige": { piece: "noix", raw: "#fffdf7", size: 2.3, whole: "bol" },
  chantilly: { piece: "noix", raw: "#fffaf0", size: 2.1, whole: "bol" },
  "blanc d’œuf": { raw: "#f5efd2", whole: "bol", liquid: { colour: "#f3ebc4", opacity: 0.94, from: "bol" } },
  "jaunes d’œufs": { raw: "#f2b32f", whole: "bol", liquid: { colour: "#f2b32f", opacity: 1, from: "bol" } },
  crème: { raw: "#fdf6e6", whole: "pot", liquid: { colour: "#fdf4e0", opacity: 0.97, from: "pichet" } },
  lait: { raw: "#fdfaf2", whole: "bouteille", liquid: { colour: "#fdfaf2", opacity: 0.97, from: "pichet" } },
  yaourt: { raw: "#fdf9f0", whole: "pot", liquid: { colour: "#fdf9f0", opacity: 1, from: "bol" } },

  /* pantry */
  farine: { raw: "#fbf6ea", whole: "poudre" },
  sucre: { raw: "#ffffff", whole: "poudre" },
  "levure chimique": { raw: "#fdfaf2", whole: "poudre", size: 0.6 },
  cassonade: { raw: "#c08a50", whole: "poudre" },
  "farine de seigle": { raw: "#dccbae", whole: "poudre" },
  "farine de sarrasin": { raw: "#bdb09c", whole: "poudre", size: 0.75 },
  épices: { raw: "#a8693a", whole: "poudre", size: 0.6 },
  "levure de boulanger": { raw: "#c39c68", whole: "poudre", size: 0.6 },
  fécule: { raw: "#fdfbf4", whole: "poudre", size: 0.6 },
  muscade: { raw: "#9a6a40", whole: "poudre", size: 0.5 },
  "gros sel": { raw: "#fbfaf6", whole: "poudre" },
  pain: { piece: "de", raw: "#f5e6c6", inner: "#e3c08a", cooked: "#efd6a4", size: 1.25, whole: "bol" },
  "pain de mie": { raw: "#f7e8cb", inner: "#c98a48", whole: "tranches" },
  "corn flakes": { piece: "petale", raw: "#f0b452", inner: "#d98a34", whole: "bol" },
  moutarde: { piece: "noix", raw: "#e3b740", inner: "#cf9f30", whole: "pot" },
  miel: { raw: "#e0a032", whole: "pot", liquid: { colour: "#dd9a2c", opacity: 0.86, from: "pichet" } },
  "miel tiède": { raw: "#c98f4a", liquid: { colour: "#c98f4a", opacity: 1, from: "pichet" } },
  "beurre fondu": { raw: "#f6cf62", liquid: { colour: "#f3c64e", opacity: 0.8, from: "pichet" } },
  "chocolat fondu": { raw: "#4a2616", liquid: { colour: "#4a2616", opacity: 1, from: "pichet" } },
  vinaigre: { raw: "#f1dfae", whole: "bouteille", liquid: { colour: "#f1dfae", opacity: 0.5, from: "bouteille" } },
  cacao: { raw: "#6b3d24", whole: "poudre" },
  vanille: { piece: "gousse", raw: "#3a241a", inner: "#5a3c2c", whole: "gousse" },
  "vinaigre de vin": {
    raw: "#8f4a3c",
    whole: "bouteille",
    liquid: { colour: "#8c4238", opacity: 0.6, from: "bouteille" },
  },
  riz: { piece: "copeau", raw: "#fbf5e4", cooked: "#fdf6e2", size: 0.55, whole: "bol" },
  chocolat: { piece: "de", raw: "#5a301c", cooked: "#4a2616", whole: "bloc" },
  sel: { raw: "#ffffff", whole: "poudre", size: 0.6 },
  poivre: { raw: "#3a2c22", whole: "poudre", size: 0.5 },
  eau: { raw: "#a9cfd0", liquid: { colour: "#a9cfd0", opacity: 0.42, from: "pichet" } },
  "eau de cuisson": { raw: "#dfe0b4", liquid: { colour: "#d9dcae", opacity: 0.4, from: "pichet" } },
  sirop: { raw: "#f4eedc", liquid: { colour: "#efe6cc", opacity: 0.5, from: "pichet" } },
  bouillon: { raw: "#e0b45c", whole: "pot", liquid: { colour: "#dfae52", opacity: 0.55, from: "pichet" } },
  "vin blanc": { raw: "#f7e29a", whole: "bouteille", liquid: { colour: "#f7e29a", opacity: 0.6, from: "bouteille" } },
  "vin rouge": { raw: "#6d1a28", whole: "bouteille", liquid: { colour: "#6d1a28", opacity: 0.85, from: "bouteille" } },
  huile: { raw: "#efc94c", whole: "bouteille", liquid: { colour: "#f0cd58", opacity: 0.5, from: "bouteille" } },
} as const satisfies Record<string, Food>;

export type FoodName = keyof typeof FOODS;
export const food = (name: FoodName): Food => FOODS[name];
export const isFood = (name: string): name is FoodName => name in FOODS;
