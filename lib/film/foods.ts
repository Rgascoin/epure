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
  | "haricot" // bean
  | "crevette" // peeled prawn, with its tail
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
  | "gousse" // vanilla pod
  | "grain" // rice
  | "bouton" // whole button mushroom
  | "fleurette" // floret of cauliflower
  | "penne"
  | "escalope" // boneless breast
  | "aiguillette" // slice of a roasted breast
  | "cuisse" // leg of duck
  | "spaghetti" // a long strand, cooked
  | "moule" // mussel in its shell
  | "fuseau" // chicory, tenderloin: long, thinner at its ends
  | "demi" // half a sprout, on its flat side
  | "oeuf plat" // egg broken in a sauce
  | "flan" // turned out of its mould
  | ModelledShape;

/** Baked, roasted, turned out: lib/film/props/shapes.ts draws them. */
export type ModelledShape =
  | "crepe"
  | "pliee"
  | "pancake"
  | "gaufre"
  | "steak"
  | "bun bas"
  | "bun"
  | "carre"
  | "cookie"
  | "sable"
  | "etoile"
  | "mendiant"
  | "timbale"
  | "galet"
  | "tranche fine"
  | "tranche ronde"
  | "tranche carrée"
  | "tartine"
  | "financier"
  | "madeleine"
  | "escargot"
  | "bugne"
  | "manala"
  | "demi avocat"
  | "demi poire"
  | "demi pomme"
  | "croissant"
  | "œuf farci"
  | "feuille d’endive"
  | "pave"
  | "omelette"
  | "magret"
  | "cote"
  | "dome"
  | "boule"
  | "chou"
  | "pavlova"
  | "eclair"
  | "éclair glacé"
  | "churro"
  | "torsade"
  | "biscuit"
  | "gnocchi"
  | "frite"
  | "saucisse entière"
  | "poireau entier"
  | "roti"
  | "buche"
  | "brochette"
  | "fraise"
  | "cannele"
  | "couronne"
  | "muffin"
  | "rosette"
  | "mont-blanc"
  | "poire";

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
  | "gousse" // a vanilla pod or two, lying there
  | "banane";

export interface Food {
  piece?: PieceShape;
  /** Raw, then cooked, then where it browns most. */
  raw: string;
  cooked?: string;
  brown?: string;
  /** Second colour: fat of a lardon, rim of a round, skin of a wedge, vein of a leaf. */
  inner?: string;
  /** A cube keeps its skin on one side, of the second colour (aubergine, courgette). A mussel is open. */
  skin?: true;
  size?: number;
  /** Grows by this share in the oven or in the oil. */
  puff?: number;
  whole?: WholeShape;
  /** Shrinks by this share while it cooks. */
  shrink?: number;
  /** For what is poured: its colour, and how clear it is (0 clear, 1 opaque). */
  liquid?: { colour: string; opacity: number; from: "bouteille" | "pichet" | "bol" };
}

export const FOODS = {
  spaghetti: { piece: "spaghetti", raw: "#f2d488", inner: "#e9c26a", cooked: "#f6dfa0", whole: "bol" },
  "spaghetti au pesto": { piece: "spaghetti", raw: "#b5c062", inner: "#8fa544", whole: "bol" },
  vermicelles: { piece: "spaghetti", raw: "#f2d488", inner: "#e9c26a", cooked: "#f8e6b0", size: 0.4, whole: "bol" },
  semoule: { piece: "bille", raw: "#f3da9c", inner: "#e2be6c", size: 0.25, whole: "bol" },
  boulgour: { piece: "bille", raw: "#d8b07a", inner: "#b48a4e", size: 0.3, whole: "bol" },
  pignons: {
    piece: "grain",
    raw: "#f4e4b8",
    inner: "#e2c486",
    cooked: "#e8b86c",
    brown: "#c98a40",
    size: 0.95,
    whole: "bol",
  },
  origan: { piece: "feuille", raw: "#7f874f", inner: "#a3a970", size: 0.26, whole: "bol" },
  estragon: { piece: "feuille", raw: "#5f9a3e", inner: "#8cbd60", size: 0.36, whole: "bol" },
  coriandre: { piece: "feuille", raw: "#58a03e", inner: "#8fc864", size: 0.4, whole: "bol" },
  "piment rouge": { piece: "de", raw: "#d2301e", inner: "#b0241a", size: 0.4, whole: "bol" },
  "oignons caramélisés": {
    piece: "lamelle",
    raw: "#d9a35a",
    cooked: "#8f5423",
    brown: "#6e3b16",
    whole: "bol",
    shrink: 0.14,
  },
  "oignon rouge": { piece: "lamelle", raw: "#c884aa", cooked: "#a5607c", brown: "#7f3f52", size: 1.05, whole: "bol" },
  betterave: {
    piece: "de",
    raw: "#8f2544",
    inner: "#6c1832",
    cooked: "#7a1c38",
    brown: "#4f1224",
    size: 1.05,
    whole: "bol",
  },
  "choux de Bruxelles": {
    piece: "demi",
    raw: "#7fae4a",
    inner: "#e6e7a4",
    cooked: "#8c7a2e",
    brown: "#5e3c16",
    size: 1.1,
    whole: "bol",
  },
  "bâtonnets de panais": {
    piece: "baton",
    raw: "#f5ebcc",
    inner: "#ead9ac",
    cooked: "#e8b968",
    brown: "#b8782f",
    size: 1.6,
    whole: "bol",
  },
  endive: {
    piece: "fuseau",
    raw: "#f8f4dc",
    inner: "#dbe08c",
    cooked: "#e8b878",
    brown: "#b46c2a",
    size: 1,
    whole: "bol",
  },
  "filet mignon": {
    piece: "fuseau",
    raw: "#e6a595",
    inner: "#f0c4b4",
    cooked: "#b9743c",
    brown: "#8f5228",
    size: 1.35,
    whole: "bol",
  },
  "filet mignon doré": {
    piece: "fuseau",
    raw: "#b9743c",
    inner: "#cf9258",
    cooked: "#a5622f",
    brown: "#8a4e24",
    size: 1.6,
    whole: "bol",
  },
  "tomate entière": { piece: "bille", raw: "#d83a22", inner: "#b52a18", size: 2.3, whole: "bol" },
  "filet mignon tranché": { piece: "rondelle", raw: "#f3cdb8", inner: "#a5683a", size: 1.05, whole: "bol" },
  cerises: { piece: "bille", raw: "#7a1530", inner: "#4c0a1c", cooked: "#5f1024", size: 1.2, whole: "bol" },
  olives: { piece: "bille", raw: "#93993f", inner: "#6d752e", size: 0.85, whole: "bol" },
  "citron confit": { piece: "baton", raw: "#e6bf3a", inner: "#f3da78", size: 0.8, whole: "boule" },
  zeste: { piece: "copeau", raw: "#f2cf3c", size: 0.6, whole: "bol" },
  "ailes de poulet": { piece: "cuisse", raw: "#f3d2b8", inner: "#f7ead6", cooked: "#ead0a4", size: 0.85, whole: "bol" },
  agneau: {
    piece: "de",
    raw: "#c4574d",
    inner: "#e8b8a4",
    cooked: "#9c4c38",
    brown: "#6e3526",
    size: 1.35,
    whole: "bol",
    shrink: 0.12,
  },
  jarret: {
    piece: "rondelle",
    raw: "#dd9484",
    inner: "#f3dccb",
    cooked: "#b8663c",
    brown: "#94502a",
    size: 1.5,
    whole: "bol",
  },
  saucisse: {
    piece: "rondelle",
    raw: "#c98068",
    inner: "#8f4632",
    cooked: "#b0664a",
    brown: "#7f3f28",
    size: 0.85,
    whole: "bol",
  },
  baguette: {
    piece: "rondelle",
    raw: "#fcf1d8",
    inner: "#cf9350",
    cooked: "#ecc888",
    brown: "#c98d48",
    size: 1.3,
    whole: "bol",
  },
  moules: { piece: "moule", raw: "#2b2f45", inner: "#ea9440", whole: "bol" },
  "moules ouvertes": { piece: "moule", raw: "#2b2f45", inner: "#ea9440", skin: true, size: 1.1, whole: "bol" },
  "œuf cassé": { piece: "oeuf plat", raw: "#fbf6e6", inner: "#f6a823", size: 1.05, whole: "oeuf" },
  omelette: { piece: "baton", raw: "#f6cf5a", inner: "#f0bd3e", size: 0.95, whole: "bol" },
  feta: { piece: "de", raw: "#fffaf0", inner: "#f0e8d6", size: 0.6, whole: "bol" },
  gélatine: { piece: "tranche", raw: "#f6f0d6", inner: "#ece2b8", size: 1.5, whole: "bol" },
  "panna cotta": { piece: "flan", raw: "#fdf7e8", inner: "#f3e8cc", size: 1.5, whole: "pot" },
  brownie: { piece: "de", raw: "#55301d", inner: "#3a1d10", size: 2.2, whole: "bol" },
  "sauce moutarde": { raw: "#e2b33c", whole: "pot", liquid: { colour: "#e2b33c", opacity: 1, from: "bol" } },
  pesto: { raw: "#6b973a", whole: "pot", liquid: { colour: "#6b973a", opacity: 1, from: "bol" } },
  "sauce soja": { raw: "#3f2012", whole: "bouteille", liquid: { colour: "#4a2614", opacity: 0.75, from: "bouteille" } },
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

  "champignons de Paris": {
    piece: "bouton",
    raw: "#f4e8d6",
    inner: "#d9bd98",
    cooked: "#c08a54",
    brown: "#7d4e2c",
    whole: "bol",
    shrink: 0.18,
  },
  "oignons grelots": { piece: "bille", raw: "#fbf4e2", inner: "#eadfb8", cooked: "#e3b066", size: 1.35, whole: "bol" },
  "chou-fleur": { piece: "fleurette", raw: "#fbf5e2", inner: "#dde3b0", cooked: "#f6e9c4", whole: "bol" },
  "tronçons de carotte": {
    piece: "rondelle",
    raw: "#f0883a",
    inner: "#f7a65c",
    cooked: "#e67a2c",
    size: 0.8,
    whole: "racine",
  },
  banane: { piece: "rondelle", raw: "#f8e6b0", inner: "#efd48a", size: 0.72, whole: "banane" },
  "lentilles corail": { piece: "bille", raw: "#ee8a50", inner: "#e2703a", cooked: "#e8a552", size: 0.42, whole: "bol" },
  gingembre: { piece: "de", raw: "#f1dc9c", size: 0.4, whole: "bol" },

  basilic: { piece: "feuille", raw: "#4f9a3a", inner: "#86c05c", size: 0.55, whole: "bol" },
  menthe: { piece: "feuille", raw: "#4a9a52", inner: "#8cc88a", size: 0.45, whole: "bol" },
  "citron vert": { piece: "quartier", raw: "#86a548", inner: "#dfe6b4", size: 0.62, whole: "boule" },
  "oignon nouveau": { piece: "rondelle", raw: "#dcecb8", inner: "#7fb34c", size: 0.34, whole: "bol" },
  "fruits rouges": {
    piece: "bille",
    raw: "#c4213c",
    inner: "#7d1230",
    cooked: "#9e1734",
    size: 1.1,
    whole: "bol",
    liquid: { colour: "#b01e3a", opacity: 1, from: "bol" },
  },
  framboises: { piece: "noix", raw: "#d8344f", inner: "#a81f3a", size: 0.75, whole: "bol" },
  "patate douce": { piece: "de", raw: "#ec8f4a", inner: "#f3ab6c", cooked: "#e57f36", size: 1.2, whole: "bol" },
  "patate douce rôtie": { piece: "patate", raw: "#ec9350", inner: "#a5583f", whole: "racine" },
  "jeunes épinards": {
    piece: "feuille",
    raw: "#5f9a42",
    inner: "#a9cf7c",
    cooked: "#3f7030",
    size: 0.6,
    whole: "bol",
    shrink: 0.2,
  },
  "dés de concombre": { piece: "de", raw: "#e8f0c8", inner: "#5c9448", skin: true, size: 0.5, whole: "bol" },
  "dés de tomate": { piece: "de", raw: "#e2472f", inner: "#c4351f", size: 0.5, whole: "bol" },
  croûtons: { piece: "de", raw: "#e6bd76", inner: "#c98f4a", size: 0.75, whole: "bol" },
  "chou-fleur rôti": { piece: "fleurette", raw: "#e6bd78", inner: "#e2d3a0", size: 0.95, whole: "bol" },
  "patates douces": { piece: "patate", raw: "#b8654a", whole: "racine" },
  potimarron: { piece: "de", raw: "#f0a03c", inner: "#cf6530", skin: true, cooked: "#ea9030", size: 1.3, whole: "bol" },
  aubergine: {
    piece: "de",
    raw: "#f1e7c6",
    inner: "#4a2a4e",
    skin: true,
    cooked: "#cfa566",
    brown: "#9a6a3a",
    size: 1.2,
    whole: "bol",
  },
  "dés de courgette": {
    piece: "de",
    raw: "#e6edb4",
    inner: "#4f8a3f",
    skin: true,
    cooked: "#dcd88e",
    brown: "#b9983f",
    size: 1.1,
    whole: "bol",
  },
  "poivron vert": { piece: "lamelle", raw: "#6fa044", cooked: "#7d9440", whole: "boule" },
  concombre: { piece: "rondelle", raw: "#e4efc0", inner: "#4f8a3f", size: 0.8, whole: "racine" },
  brocoli: { piece: "fleurette", raw: "#6aa544", inner: "#b9d488", cooked: "#4f9434", size: 0.9, whole: "bol" },
  panais: {
    piece: "rondelle",
    raw: "#f3e8c6",
    inner: "#e2cf9c",
    cooked: "#ecd193",
    brown: "#c9924a",
    size: 0.66,
    whole: "racine",
  },
  céleri: { piece: "de", raw: "#cfe0a0", inner: "#a9c874", cooked: "#c6cf86", size: 0.55, whole: "bol" },
  chou: { piece: "feuille", raw: "#8fb35a", inner: "#dbe6ac", cooked: "#7c9a48", size: 0.6, whole: "bol" },
  "haricots rouges": { piece: "haricot", raw: "#7d2a24", inner: "#5a1a18", whole: "bol" },
  "haricots noirs": { piece: "haricot", raw: "#3a2c34", inner: "#241a22", size: 0.85, whole: "bol" },
  "haricots blancs": { piece: "haricot", raw: "#f4ead0", inner: "#e2d2a8", whole: "bol" },
  maïs: { piece: "bille", raw: "#f3c63c", inner: "#e0a828", size: 0.6, whole: "bol" },
  "pois chiches": { piece: "bille", raw: "#e3bf7c", inner: "#c99a54", size: 0.85, whole: "bol" },
  "pois cassés": { piece: "bille", raw: "#a9bb55", inner: "#8da044", cooked: "#98a648", size: 0.45, whole: "bol" },
  "lentilles vertes": { piece: "bille", raw: "#7c7a45", inner: "#5f5a34", size: 0.4, whole: "bol" },

  /* meat, fish */
  "poitrine de porc": {
    piece: "de",
    raw: "#e9a99a",
    inner: "#fdf0e6",
    cooked: "#a9602f",
    brown: "#7d3d1a",
    size: 1.35,
    whole: "bol",
    shrink: 0.1,
  },
  "cuisses de poulet": {
    piece: "cuisse",
    raw: "#f2cfb4",
    inner: "#f7ead6",
    cooked: "#cc8f48",
    brown: "#a8682c",
    whole: "bol",
  },
  morue: { piece: "escalope", raw: "#f8f3e6", inner: "#dfd6c4", whole: "bol" },
  "morue effeuillée": { piece: "noix", raw: "#fbf6ea", inner: "#e6dac0", size: 0.95, whole: "bol" },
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
  veau: { piece: "de", raw: "#eab3a4", inner: "#f6d8cc", cooked: "#d9c3aa", size: 1.35, whole: "bol", shrink: 0.1 },
  "bœuf haché": {
    piece: "noix",
    raw: "#c0504a",
    inner: "#e09a8c",
    cooked: "#85543a",
    brown: "#5f3a26",
    size: 0.8,
    whole: "bol",
    shrink: 0.1,
  },
  "bœuf haché doré": { piece: "noix", raw: "#85543a", inner: "#6b412c", cooked: "#6f452f", size: 0.8, whole: "bol" },
  "filets de poulet": {
    piece: "escalope",
    raw: "#f4cbb8",
    inner: "#fbe3d4",
    cooked: "#e0ab66",
    brown: "#b8742f",
    whole: "bol",
  },
  "poulet tranché": { piece: "aiguillette", raw: "#fbecd6", inner: "#cf8f48", whole: "bol" },
  "cuisses de canard": { piece: "cuisse", raw: "#d3a06a", inner: "#efe0c4", cooked: "#b8783c", whole: "bol" },
  "canard effiloché": { piece: "baton", raw: "#a5684a", inner: "#8a5238", cooked: "#95583a", size: 0.95, whole: "bol" },
  "dés de jambon": { piece: "de", raw: "#f0aca0", inner: "#f8d6cb", cooked: "#e8a292", size: 0.8, whole: "bol" },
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
    piece: "crevette",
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
  "flocons d’avoine": { piece: "petale", raw: "#f8edd0", inner: "#e2cb98", cooked: "#fbf3de", size: 0.5, whole: "bol" },
  "amandes effilées": { piece: "petale", raw: "#f7e8c8", inner: "#d9b27c", size: 0.55, whole: "bol" },
  noisettes: { piece: "noix", raw: "#c89a62", inner: "#8f5f34", size: 0.5, whole: "bol" },
  "graines de courge": { piece: "petale", raw: "#7d9550", inner: "#5f7a3c", size: 0.4, whole: "bol" },
  "graines d’épices": { piece: "grain", raw: "#6a4626", inner: "#3a2616", size: 0.6, whole: "bol" },
  "piments secs": { piece: "baton", raw: "#a8281c", inner: "#8a1c14", size: 0.7, whole: "bol" },
  "petites pâtes": { piece: "penne", raw: "#f2cf78", inner: "#e6bb5c", cooked: "#f6e0a4", size: 0.55, whole: "bol" },
  "tomates concassées": { raw: "#cf3f26", whole: "pot", liquid: { colour: "#cf3f26", opacity: 1, from: "bol" } },
  "nuoc-mâm": { raw: "#8a4a1e", whole: "bouteille", liquid: { colour: "#8a4a1e", opacity: 0.7, from: "bouteille" } },
  cognac: { raw: "#c98632", whole: "bouteille", liquid: { colour: "#c98632", opacity: 0.6, from: "bouteille" } },
  "fond de veau": { raw: "#7a4424", whole: "pot", liquid: { colour: "#7a4424", opacity: 0.85, from: "pichet" } },
  caramel: { raw: "#a24e16", liquid: { colour: "#a24e16", opacity: 0.85, from: "pichet" } },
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
  "riz rond": { piece: "grain", raw: "#fbf5e4", inner: "#efe4c4", cooked: "#fdf6e2", whole: "bol" },
  penne: { piece: "penne", raw: "#f2cf78", inner: "#e6bb5c", cooked: "#f4d88e", brown: "#d79a4e", whole: "bol" },
  "cerneaux de noix": { piece: "noix", raw: "#b98650", inner: "#8a5a30", size: 0.8, whole: "bol" },
  "concentré de tomate": {
    piece: "noix",
    raw: "#b5321e",
    inner: "#8f2414",
    cooked: "#9c3420",
    size: 0.7,
    whole: "pot",
  },
  "sucre glace": { raw: "#ffffff", whole: "poudre" },
  riz: { piece: "copeau", raw: "#fbf5e4", cooked: "#fdf6e2", size: 0.55, whole: "bol" },
  chocolat: { piece: "de", raw: "#5a301c", cooked: "#4a2616", whole: "bloc" },
  sel: { raw: "#ffffff", whole: "poudre", size: 0.6 },
  poivre: { raw: "#3a2c22", whole: "poudre", size: 0.5 },
  eau: { raw: "#a9cfd0", liquid: { colour: "#a9cfd0", opacity: 0.42, from: "pichet" } },
  "eau de cuisson": { raw: "#dfe0b4", liquid: { colour: "#d9dcae", opacity: 0.4, from: "pichet" } },
  sirop: { raw: "#f4eedc", liquid: { colour: "#efe6cc", opacity: 0.5, from: "pichet" } },
  bouillon: { raw: "#e0b45c", whole: "pot", liquid: { colour: "#dfae52", opacity: 0.55, from: "pichet" } },
  "graisse de canard": { raw: "#f7efd4", whole: "pot", liquid: { colour: "#f0d27a", opacity: 0.5, from: "pichet" } },
  "lait de coco": { raw: "#fdfaf0", whole: "pot", liquid: { colour: "#fbf6e8", opacity: 0.97, from: "pichet" } },
  "huile au paprika": { raw: "#c8481e", whole: "pot", liquid: { colour: "#c8481e", opacity: 1, from: "bol" } },
  béchamel: { raw: "#fbf0d2", liquid: { colour: "#fbf0d2", opacity: 1, from: "pichet" } },
  "vin blanc": { raw: "#f7e29a", whole: "bouteille", liquid: { colour: "#f7e29a", opacity: 0.6, from: "bouteille" } },
  "vin rouge": { raw: "#6d1a28", whole: "bouteille", liquid: { colour: "#6d1a28", opacity: 0.85, from: "bouteille" } },
  huile: { raw: "#efc94c", whole: "bouteille", liquid: { colour: "#f0cd58", opacity: 0.5, from: "bouteille" } },

  /* baked, roasted, turned out: the films of the last eighty-seven recipes */
  tome: { piece: "tranche", raw: "#fbf3d8", inner: "#f0e2b4", size: 1.2, whole: "bloc" },
  aligot: { raw: "#f8e6b0", liquid: { colour: "#f8e6b0", opacity: 1, from: "bol" } },
  "sauce cocktail": { raw: "#f0a27c", liquid: { colour: "#f0a27c", opacity: 1, from: "bol" } },
  avocat: { piece: "demi avocat", raw: "#b9c860", inner: "#3d5228", size: 0.95, whole: "bol" },
  "crevettes roses": { piece: "crevette", raw: "#f29a78", inner: "#fbc4a8", whole: "bol" },
  brochettes: { piece: "brochette", raw: "#f0c09c", cooked: "#c67f42", brown: "#8f4e24", whole: "bol" },
  "filet de bœuf": { piece: "roti", raw: "#b5443e", inner: "#d98a7c", cooked: "#7a4028", size: 0.75, whole: "bol" },
  carpaccio: { piece: "tranche fine", raw: "#b8323a", inner: "#e6a49c", whole: "bol" },
  roquette: { piece: "feuille", raw: "#5f9440", inner: "#a3c67a", size: 0.55, whole: "bol" },
  câpres: { piece: "bille", raw: "#76843e", inner: "#5a6630", size: 0.4, whole: "bol" },
  "copeaux de parmesan": { piece: "petale", raw: "#f7e7b8", inner: "#ecd08e", size: 0.85, whole: "bloc" },
  choucroute: { piece: "copeau", raw: "#f6efce", inner: "#e8dca4", cooked: "#ead59a", size: 1.25, whole: "bol" },
  "palette fumée": { piece: "tranche ronde", raw: "#e8a48e", inner: "#b5623e", size: 1.05, whole: "bol" },
  "saucisses de Strasbourg": {
    piece: "saucisse entière",
    raw: "#dd8a5c",
    inner: "#c4693c",
    cooked: "#cf7444",
    size: 0.85,
    whole: "bol",
  },
  "saucisses de Montbéliard": {
    piece: "saucisse entière",
    raw: "#b5633e",
    inner: "#944a2c",
    cooked: "#a5532f",
    size: 1,
    whole: "bol",
  },
  "pommes de terre vapeur": { piece: "patate", raw: "#f6df9a", inner: "#eccb74", size: 0.42, whole: "patate" },
  "côte de bœuf": {
    piece: "cote",
    raw: "#b5403c",
    inner: "#f3dfc8",
    cooked: "#8f2b25",
    brown: "#681d18",
    whole: "bol",
  },
  "côte de bœuf saisie": {
    piece: "cote",
    raw: "#8a4a34",
    inner: "#e2b27c",
    cooked: "#6c3724",
    brown: "#52281a",
    whole: "bol",
  },
  "tranches de bœuf": { piece: "aiguillette", raw: "#c9574c", inner: "#6a3a22", size: 1.15, whole: "bol" },
  crêpe: { piece: "crepe", raw: "#f9ebc4", inner: "#f3dca0", cooked: "#efca82", brown: "#cf9148", whole: "bol" },
  "crêpe pliée": { piece: "pliee", raw: "#eec47a", inner: "#c98a42", whole: "bol" },
  "pâte à crêpes": { raw: "#f8e9c0", liquid: { colour: "#f8e9c0", opacity: 1, from: "pichet" } },
  "beurre noisette": { raw: "#c98a3a", liquid: { colour: "#c98a3a", opacity: 0.85, from: "pichet" } },
  "crème vanille": { raw: "#fbe9b4", liquid: { colour: "#fbe9b4", opacity: 1, from: "pichet" } },
  "crème caramel": { piece: "flan", raw: "#f8dc98", inner: "#a24e16", skin: true, size: 1.35, whole: "pot" },
  crumble: {
    piece: "noix",
    raw: "#efd8a8",
    inner: "#dcb878",
    cooked: "#d9a35a",
    brown: "#b87432",
    size: 0.8,
    whole: "bol",
  },
  "dés de pomme": {
    piece: "de",
    raw: "#f8eabc",
    inner: "#eed898",
    cooked: "#e8bc6c",
    brown: "#c98436",
    size: 1.1,
    whole: "boule",
  },
  "endives au jambon": { piece: "fuseau", raw: "#f0aca0", inner: "#f8d6cb", size: 0.95, whole: "bol" },
  chapelure: { raw: "#e8c88e", whole: "poudre" },
  "escalopes de veau": { piece: "escalope", raw: "#f0b5a5", inner: "#f9d6ca", size: 1.1, whole: "bol" },
  "escalopes panées": {
    piece: "escalope",
    raw: "#f3dca8",
    inner: "#e6c07c",
    cooked: "#d99a44",
    brown: "#b06a26",
    size: 1.3,
    whole: "bol",
  },
  "foie gras": { piece: "escalope", raw: "#efcba0", inner: "#e2ae7c", size: 1.6, whole: "bol" },
  "morceaux de foie gras": { piece: "noix", raw: "#efcba0", inner: "#e2ae7c", size: 1.8, whole: "bol" },
  "tranches de foie gras": { piece: "tranche ronde", raw: "#efcaa2", inner: "#f3dc8a", size: 1, whole: "bol" },
  "pain de campagne": { piece: "de", raw: "#f3e2c0", inner: "#a5683a", skin: true, size: 1.35, whole: "bol" },
  fondue: { raw: "#f6d884", liquid: { colour: "#f6d884", opacity: 1, from: "bol" } },
  frites: {
    piece: "frite",
    raw: "#fbeab8",
    inner: "#f8dfa0",
    cooked: "#efc25e",
    brown: "#d19232",
    size: 1,
    whole: "bol",
  },
  gnocchis: {
    piece: "gnocchi",
    raw: "#f9ebc2",
    inner: "#f0d89c",
    cooked: "#f1cd80",
    brown: "#d0933e",
    size: 1.15,
    whole: "bol",
  },
  sauge: { piece: "feuille", raw: "#8fa27c", inner: "#b8c6a4", size: 0.5, whole: "bol" },
  "pulpe de pomme de terre": { piece: "noix", raw: "#f8e6b0", inner: "#f0d890", size: 1.3, whole: "patate" },
  granola: {
    piece: "noix",
    raw: "#efd9a8",
    inner: "#c9965a",
    cooked: "#d09a52",
    brown: "#a5682c",
    size: 0.8,
    whole: "bol",
  },
  amandes: { piece: "noix", raw: "#b87642", inner: "#8f5a30", size: 0.5, whole: "bol" },
  "fruits secs": { piece: "noix", raw: "#7a2434", inner: "#d98a34", size: 0.55, whole: "bol" },
  îles: { piece: "dome", raw: "#fffdf7", inner: "#f9f3e4", size: 0.9, whole: "bol" },
  "crème anglaise": { raw: "#fae3a0", liquid: { colour: "#fae3a0", opacity: 1, from: "pichet" } },
  "feuilles de lasagne": { piece: "carre", raw: "#f3d68c", inner: "#e8c470", size: 1.05, whole: "bol" },
  magret: { piece: "magret", raw: "#f5e0c4", inner: "#b0635a", cooked: "#c78f55", brown: "#9c6632", whole: "bol" },
  "tranches de magret": { piece: "aiguillette", raw: "#cf6a5e", inner: "#8a4a20", size: 1.05, whole: "bol" },
  mouillettes: { piece: "frite", raw: "#eccb8c", inner: "#cf9548", size: 1.3, whole: "bol" },
  "œufs mimosa": { piece: "œuf farci", raw: "#fffaf0", inner: "#f3c04a", whole: "oeuf" },
  "œuf râpé": { piece: "noix", raw: "#f8cf54", inner: "#fffaf0", size: 0.42, whole: "bol" },
  "omelette roulée": { piece: "omelette", raw: "#f6cf5a", inner: "#dfa53a", whole: "oeuf" },
  "œufs battus": { raw: "#f3c14a", liquid: { colour: "#f3c14a", opacity: 1, from: "bol" } },
  "nouilles de riz": { piece: "spaghetti", raw: "#f6eed8", inner: "#eadfbe", whole: "bol" },
  "nouilles sautées": { piece: "spaghetti", raw: "#dba663", inner: "#c48a44", whole: "bol" },
  tofu: {
    piece: "de",
    raw: "#fbf3dc",
    inner: "#f3e4bc",
    cooked: "#dfae60",
    brown: "#b87a34",
    size: 1.05,
    whole: "bol",
  },
  "pousses de soja": { piece: "copeau", raw: "#f9f5e4", inner: "#ecdf9c", size: 1.3, whole: "bol" },
  cacahuètes: { piece: "noix", raw: "#dcb072", inner: "#b8803e", size: 0.4, whole: "bol" },
  tamarin: { raw: "#6a3a1c", whole: "pot", liquid: { colour: "#6a3a1c", opacity: 0.95, from: "bol" } },
  gambas: {
    piece: "crevette",
    raw: "#b5aba6",
    inner: "#8f8480",
    cooked: "#ea6a3e",
    brown: "#c84a26",
    size: 1.6,
    whole: "bol",
  },
  encornets: { piece: "rondelle", raw: "#f8efe6", inner: "#e2c4bc", cooked: "#f3dcc0", size: 0.6, whole: "bol" },
  "fumet safrané": { raw: "#e9a53a", whole: "pot", liquid: { colour: "#e6a236", opacity: 0.75, from: "pichet" } },
  "riz safrané": { piece: "grain", raw: "#f3cb62", inner: "#e2ac38", whole: "bol" },
  "tranches de pain": {
    piece: "tartine",
    raw: "#f6e8c8",
    inner: "#b4763c",
    cooked: "#dba354",
    brown: "#b06c2c",
    whole: "bol",
  },
  pancakes: {
    piece: "pancake",
    raw: "#f8e6b4",
    inner: "#ecd090",
    cooked: "#dba24e",
    brown: "#b87430",
    puff: 0.08,
    whole: "bol",
  },
  "sirop d’érable": {
    raw: "#8a4a1a",
    whole: "bouteille",
    liquid: { colour: "#8a4a1a", opacity: 0.85, from: "pichet" },
  },
  myrtilles: { piece: "bille", raw: "#46517f", inner: "#2c3358", size: 0.65, whole: "bol" },
  "poireaux entiers": { piece: "poireau entier", raw: "#f3f3da", inner: "#9cc46c", cooked: "#dfe0a4", whole: "racine" },
  "demi-pommes de terre": {
    piece: "demi pomme",
    raw: "#f9e6ae",
    inner: "#e8c47c",
    cooked: "#dfb064",
    brown: "#b98040",
    size: 0.85,
    whole: "patate",
  },
  "saint-jacques": {
    piece: "galet",
    raw: "#fbf0e2",
    inner: "#f6e4d0",
    cooked: "#f0cf9c",
    brown: "#c98a42",
    size: 1.05,
    whole: "bol",
  },
  "gousses d’ail": { piece: "noix", raw: "#f6ead6", inner: "#e2c8b0", cooked: "#e3b878", size: 0.6, whole: "ail" },
  "lamelles de pomme": {
    piece: "croissant",
    raw: "#f9edc0",
    inner: "#f0d99a",
    cooked: "#ecc26a",
    brown: "#b8742c",
    size: 0.9,
    whole: "boule",
  },
  "demi-pommes caramélisées": { piece: "demi pomme", raw: "#dd9440", inner: "#a85a1e", size: 1.05, whole: "boule" },
  "demi-poires": {
    piece: "demi poire",
    raw: "#f8ecc4",
    inner: "#ecd79c",
    cooked: "#eecb86",
    brown: "#c08238",
    size: 0.95,
    whole: "boule",
  },
  poires: { piece: "poire", raw: "#f5e8b8", inner: "#e6d08c", whole: "bol" },
  fraises: { piece: "fraise", raw: "#d3202c", inner: "#f3d67a", whole: "bol" },
  meringue: {
    piece: "rosette",
    raw: "#fffdf6",
    inner: "#fff6e2",
    cooked: "#f3dcb0",
    brown: "#b5702e",
    size: 0.95,
    whole: "bol",
  },
  mozzarella: {
    piece: "galet",
    raw: "#fff6e0",
    inner: "#fbecc8",
    cooked: "#fff0c6",
    brown: "#dfa85c",
    size: 0.72,
    whole: "bol",
  },
  "pâte à choux": {
    piece: "chou",
    raw: "#f6e3a8",
    inner: "#eed592",
    cooked: "#d29446",
    brown: "#a9652a",
    puff: 0.4,
    size: 0.72,
    whole: "bol",
  },
  "choux dorés": { piece: "chou", raw: "#d99e52", inner: "#b8742f", size: 0.95, whole: "bol" },
  gougères: {
    piece: "chou",
    raw: "#f3da90",
    inner: "#e8bc5c",
    cooked: "#d08c36",
    brown: "#a5602a",
    puff: 0.4,
    size: 0.72,
    whole: "bol",
  },
  "sucre perlé": { piece: "bille", raw: "#ffffff", inner: "#f3f0ea", size: 0.24, whole: "bol" },
  éclairs: {
    piece: "eclair",
    raw: "#f6e3a8",
    inner: "#eed592",
    cooked: "#d29446",
    brown: "#a9652a",
    puff: 0.3,
    size: 0.8,
    whole: "bol",
  },
  "éclairs glacés": { piece: "éclair glacé", raw: "#d79f56", inner: "#3a1d10", whole: "bol" },
  "boules de glace": { piece: "boule", raw: "#fdf4da", inner: "#f3e2b4", size: 0.85, whole: "bol" },
  madeleines: { piece: "madeleine", raw: "#e6b25c", inner: "#c08034", whole: "bol" },
  financiers: { piece: "financier", raw: "#e0ab5e", inner: "#a5662c", whole: "bol" },
  cannelés: { piece: "cannele", raw: "#6a381c", inner: "#3f1e0e", whole: "bol" },
  muffins: { piece: "muffin", raw: "#e0ad60", inner: "#4a4a86", whole: "bol" },
  cookies: {
    piece: "cookie",
    raw: "#f1d29c",
    inner: "#4a2616",
    cooked: "#d9a25a",
    puff: 0.15,
    size: 1.1,
    whole: "bol",
  },
  "sablés bretons": { piece: "sable", raw: "#f5dc98", inner: "#d9a04a", cooked: "#e2ae58", whole: "bol" },
  sablés: { piece: "etoile", raw: "#f8e6bc", inner: "#f3dca4", cooked: "#e8c284", size: 0.95, whole: "bol" },
  "sablés glacés": { piece: "etoile", raw: "#e8c284", inner: "#fffcf4", size: 0.95, whole: "bol" },
  manalas: {
    piece: "manala",
    raw: "#f8e4b0",
    inner: "#3a2214",
    cooked: "#d69a4e",
    brown: "#ae6a2c",
    puff: 0.12,
    size: 0.9,
    whole: "bol",
  },
  mendiants: { piece: "mendiant", raw: "#3f2013", inner: "#d9a866", size: 1.05, whole: "bol" },
  "rosettes de purée": {
    piece: "rosette",
    raw: "#f9e6a8",
    inner: "#f3d684",
    cooked: "#dfa650",
    brown: "#b06c28",
    whole: "bol",
  },
  "escargots feuilletés": {
    piece: "escargot",
    raw: "#f8eac8",
    inner: "#c98068",
    cooked: "#dfa650",
    brown: "#b8742e",
    puff: 0.14,
    whole: "bol",
  },
  "roulés à la saucisse": {
    piece: "biscuit",
    raw: "#f6e6c0",
    inner: "#e2b08c",
    cooked: "#dba04a",
    brown: "#b06c28",
    puff: 0.15,
    size: 0.62,
    whole: "bol",
  },
  torsades: {
    piece: "torsade",
    raw: "#f8eac8",
    inner: "#f0cc6a",
    cooked: "#dba04a",
    brown: "#b8742e",
    puff: 0.12,
    size: 0.85,
    whole: "bol",
  },
  churros: { piece: "churro", raw: "#f3dba4", inner: "#e6c07c", cooked: "#d3923e", brown: "#a5642a", whole: "bol" },
  bugnes: {
    piece: "bugne",
    raw: "#f8e8be",
    inner: "#eed59a",
    cooked: "#e0a650",
    brown: "#b8742e",
    puff: 0.18,
    size: 0.85,
    whole: "bol",
  },
  beignets: {
    piece: "boule",
    raw: "#f8e8be",
    inner: "#f0d9a0",
    cooked: "#cf8e40",
    brown: "#a5642a",
    puff: 0.25,
    size: 0.75,
    whole: "bol",
  },
  gaufres: { piece: "gaufre", raw: "#e8b460", inner: "#c07c30", whole: "bol" },
  bûche: { piece: "buche", raw: "#4a2616", inner: "#f6dfa8", whole: "bol" },
  "biscuits à la cuillère": { piece: "biscuit", raw: "#f3dcaa", inner: "#e2bd80", whole: "bol" },
  "biscuits imbibés": { piece: "biscuit", raw: "#a5744a", inner: "#7a4c2a", whole: "bol" },
  "disques de meringue": { piece: "pavlova", raw: "#fffaf0", inner: "#f6ecd4", cooked: "#fdf4e0", whole: "bol" },
  "mont-blanc": { piece: "mont-blanc", raw: "#b98a5c", inner: "#fffdf8", whole: "bol" },
  "pain à burger": { piece: "bun", raw: "#db9843", inner: "#f6e2ba", whole: "bol" },
  "pains à cuire": { piece: "bun", raw: "#f0d8a8", inner: "#fffdf4", cooked: "#dfa050", whole: "bol" },
  "pain du dessous": { piece: "bun bas", raw: "#d39a50", inner: "#f8eacb", whole: "bol" },
  "steaks hachés": {
    piece: "steak",
    raw: "#b5443e",
    inner: "#e09a8c",
    cooked: "#7d3028",
    brown: "#521f1a",
    whole: "bol",
  },
  cheddar: { piece: "carre", raw: "#f3a832", inner: "#e8982a", whole: "bloc" },
  "rondelles de tomate": { piece: "rondelle", raw: "#e65a3e", inner: "#c8301e", size: 1.15, whole: "boule" },
  cornichons: { piece: "rondelle", raw: "#b3c050", inner: "#6c8a34", size: 0.5, whole: "bol" },
  pâtons: {
    piece: "boule",
    raw: "#f8e8c4",
    inner: "#fdf4de",
    cooked: "#d8994c",
    brown: "#b06a2c",
    puff: 0.3,
    size: 0.85,
    whole: "bol",
  },
  "rôti de porc": {
    piece: "roti",
    raw: "#e8aa9a",
    inner: "#f8e0d0",
    cooked: "#c07a50",
    brown: "#945636",
    whole: "bol",
  },
  "tranches de rôti": { piece: "tranche ronde", raw: "#f3d8c2", inner: "#a5683a", size: 1.1, whole: "bol" },
  gigot: {
    piece: "cuisse",
    raw: "#cd7262",
    inner: "#f3e0cc",
    cooked: "#a8583a",
    brown: "#7c4024",
    size: 2.5,
    whole: "bol",
  },
  "tranches de gigot": { piece: "tranche ronde", raw: "#d88e7e", inner: "#7a4426", size: 1.1, whole: "bol" },
  "pavés de saumon": {
    piece: "pave",
    raw: "#f08a5c",
    inner: "#f8c0a0",
    cooked: "#f5b08a",
    brown: "#d99a50",
    whole: "filet",
  },
  "rondelles d’aubergine": {
    piece: "rondelle",
    raw: "#f3ebce",
    inner: "#4a2a4e",
    cooked: "#d9b47a",
    brown: "#a5743e",
    size: 0.95,
    whole: "racine",
  },
  "fromage à raclette": { piece: "carre", raw: "#f8e09a", inner: "#e8b45c", size: 0.75, whole: "bloc" },
  "fromage fondu": { raw: "#f9dd8c", liquid: { colour: "#f9dd8c", opacity: 1, from: "bol" } },
  charcuterie: { piece: "tranche fine", raw: "#cf6a5e", inner: "#f6d2c4", whole: "bol" },
  "tartare de saumon": { piece: "timbale", raw: "#ef7f54", inner: "#f9b89a", whole: "bol" },
  "dés de saumon": { piece: "de", raw: "#ef7f54", inner: "#f9b89a", size: 0.75, whole: "filet" },
  chèvre: { piece: "galet", raw: "#fffaf0", inner: "#efe6d0", cooked: "#fae8b8", brown: "#cf9040", whole: "bol" },
  "couronne briochée": {
    piece: "couronne",
    raw: "#f6e3b4",
    inner: "#efd49a",
    cooked: "#d09a50",
    brown: "#a5682e",
    puff: 0.18,
    whole: "bol",
  },
  fondants: { piece: "flan", raw: "#5a3020", inner: "#4a2616", size: 1.25, whole: "bol" },
  "boules de cookie": { piece: "noix", raw: "#d9ab70", inner: "#4a2818", size: 1.7, whole: "bol" },
  "tranches de terrine": { piece: "tranche carrée", raw: "#cf9a80", inner: "#94604a", whole: "bol" },
  "feuilles d’endive": { piece: "feuille d’endive", raw: "#fcf8e4", inner: "#e2dc84", whole: "bol" },
  roquefort: { piece: "de", raw: "#f8f2e0", inner: "#7f93a0", size: 0.55, whole: "bloc" },
  "lamelles de poire": { piece: "croissant", raw: "#f9f0cc", inner: "#b8bf5a", size: 0.85, whole: "boule" },
  "saumon émietté": { piece: "noix", raw: "#f5b096", inner: "#ee9474", size: 0.9, whole: "bol" },
  pruneaux: { piece: "noix", raw: "#46232c", inner: "#2a1218", size: 0.85, whole: "bol" },
  mascarpone: { raw: "#fdf4dc", whole: "pot", liquid: { colour: "#fdf4dc", opacity: 1, from: "bol" } },
  café: { raw: "#3a1d10", whole: "pot", liquid: { colour: "#3a1d10", opacity: 0.95, from: "pichet" } },
  "crème d’amandes": { raw: "#f3dca0", liquid: { colour: "#f3dca0", opacity: 1, from: "bol" } },
  "confiture d’abricot": { raw: "#e79a3c", whole: "pot", liquid: { colour: "#e79a3c", opacity: 0.85, from: "bol" } },
  "poudre d’amandes": { raw: "#f3e2bc", whole: "poudre" },
  "biscuits digestive": { piece: "cookie", raw: "#d9a868", inner: "#b8803e", whole: "bol" },
  "fromage blanc": { raw: "#fffaf2", whole: "pot", liquid: { colour: "#fffaf2", opacity: 1, from: "bol" } },
  "crème de marrons": { raw: "#a87850", whole: "pot", liquid: { colour: "#a87850", opacity: 1, from: "bol" } },
} as const satisfies Record<string, Food>;

export type FoodName = keyof typeof FOODS;
export const food = (name: FoodName): Food => FOODS[name];
export const isFood = (name: string): name is FoodName => name in FOODS;
