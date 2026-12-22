import { type FoodName, type WholeShape, food } from "./foods";
import type { FilmChapter, FilmNote } from "./types";

/**
 * The language a film is written in: content/recipes/<slug>/film.ts. A script
 * says WHERE (`set`), WITH WHAT (foods of lib/film/foods.ts) and WHAT HAPPENS
 * (verbs). Everything else is worked out: durations, camera, light, falls,
 * clock, moment of the « c’est prêt », still picture. Any of it can be
 * overridden, for the finish. Data only: no three.js here.
 */

export type Room = "cream" | "sage" | "sky" | "ochre" | "rose";

/** « lardons » or « lardons*34 »: a food, and how many pieces of it. */
export type Pieces = FoodName | `${FoodName}*${number}`;

/** The verbs of one beat run together; the beats of a chapter follow one another. */
export interface Beat {
  /** Pieces that fall in. */
  add?: Pieces | Pieces[];
  /** How done the pieces already are when they fall in: they come from another pan. */
  done?: number;
  /** A liquid that is poured in, up to `level` (0 empty, 1 brim). */
  pour?: FoodName;
  level?: number;
  /** How done everything is at the end: 0 raw, 1 golden. Runs the clock when the step has a timer. */
  cook?: number;
  /** Turns of the spatula (or of the whisk, in a bowl). */
  stir?: number;
  /** The liquid boils off, down to this share of what there was. */
  reduce?: number;
  /** A pinch from above. */
  sprinkle?: "sel" | "poivre" | "épices" | "sucre" | "persil" | "farine" | "cacao";
  /** In a bowl: what is there becomes one smooth batter of this colour. In a pot: the liquid takes this colour. */
  blend?: string;
  /** In a bowl: the pieces are wrapped in what is there and take this colour, whole. */
  coat?: string;
  /** What is poured falls drop by drop. */
  drip?: true;
  /** In a bowl: how firm the mixture is at the end (0 runny, 1 holds the furrows of the whisk). */
  firm?: number;
  /** In a bowl: the dough rises, up to `level`, and its surface fills with bubbles. */
  rise?: true;
  /** Off the heat: the flame goes out, until the next `cook`. */
  off?: true;
  /** What is poured draws a spiral on what is there, and stays on top (cream on a soup). */
  swirl?: true;
  /** What is poured makes the pot rise and spit (cream on caramel). */
  foam?: true;
  /** What lies in the pan is tossed and lands on its other side. */
  flip?: true;
  /** The point of a knife checks a piece. */
  poke?: true;
  /** Length, in seconds. Each verb has a good default. */
  seconds?: number;
}

export interface Chapter {
  /** Title of the recipe step: number, title and timer come from the recipe. */
  step?: string;
  /** Title of a chapter that is no step. */
  title?: string;
  /** What to do, 90 characters at most. */
  line: string;
  /** The sensory sign that it is ready. */
  sign?: string;
  /** Handwritten notes; `on` is a food, or a place the set knows. */
  notes?: Array<Omit<FilmNote, "id"> & { on: string }>;
  seconds?: number;
}

export interface VesselScene {
  /** « assiette » and « tasse » are what it is served in: no fire, no batter, and what is added lies on top. */
  set: "sauteuse" | "casserole" | "saladier" | "bain-marie" | "assiette" | "tasse";
  room?: Room;
  /** What stirs: in a bowl a whisk, in a pan or a pot a spatula, unless it says otherwise. The mixer makes everything smooth. */
  tool?: "fouet" | "spatule" | "mixeur";
  /** Colour of its first liquid from the start, when it is no longer that of the food: a soup, a sauce. */
  colour?: string;
  /** A stew: its pieces come out of the sauce instead of lying under it. */
  chunky?: true;
  /** Everything is piled up in the middle, in its order: a burger, pancakes. */
  stack?: true;
  /** Frying: the pieces float in the oil, and grow. */
  fry?: true;
  /** A cold soup: no steam over the plate. */
  cold?: true;
  /** Size of the pieces, when there is very little in the bowl (one yolk). */
  scale?: number;
  /** What is in it when the scene starts, with how done it is. */
  holds?: Array<{ add: Pieces; done?: number; seed?: number } | { pour: FoodName; level: number }>;
  chapters: Array<Chapter & { do: Beat[] }>;
}

export interface TableItem {
  food: FoodName;
  /** What the note says: « 200 g de lardons ». */
  label?: string;
  n?: number;
  at?: [number, number, number?];
  size?: number;
  /** Where the note goes, when its usual place does not suit: [dx, dy], then the same on a tall picture. */
  note?: [number, number];
  tall?: [number, number];
}

export interface TableScene {
  set: "table";
  room?: Room;
  /** What stands on it. By default, set out on its own; `at` places it by hand: [x, z, turn]. */
  items: Array<FoodName | TableItem>;
  /** The empty dish behind, as a promise. */
  dish?: "plat" | "moule";
  chapters: [Chapter];
}

export interface BoardScene {
  set: "planche";
  room?: Room;
  food: FoodName;
  /** Whether its skin comes off first. */
  peel?: boolean;
  /** Chopped small instead of cut in rounds: chocolate, herbs. */
  chop?: boolean;
  chapters: [Chapter];
}

/** What a baking dish holds: shared by the scene that fills it, the oven and the table. */
export interface Contents {
  /** Pieces, from the bottom up. */
  under?: readonly Pieces[];
  /** What covers them, and melts, sets or rises in the oven. */
  cover: "reblochon" | "gratin" | "gateau" | "cake" | "nu" | "tarte" | "fournée"; // nu: nothing, the pieces roast
  /** For « tarte » and « fournée »: what goes in the oven, on the shelf or to the table. */
  tart?: TartLook;
  batch?: BatchLook;
  /** How baked it already is when it goes in. */
  before?: number;
  /** Baked under paper and beans. */
  weights?: true;
  /** Served cold, under what is sieved on it: its colour. */
  powder?: string;
  /** A gratin has grated cheese on it, unless this is false. */
  cheese?: false;
  /** Colour of a cake or of a sauce. */
  colour?: string;
  /** Colour of the crust of a cake, when it is not the usual gold: its crumb then keeps the colour of the batter. */
  crust?: string;
  /** Height of a round cake, against the usual one (1): a fondant stays low. */
  height?: number;
  /** Icing sugar on a round cake, before the first slice. */
  dusted?: true;
  /** The cover is a mash: spread with a spatula, then furrowed with a fork. */
  mash?: true;
  /** A terrine: packed by hand, it does not rise. Its `under` falls in, instead of a batter. */
  flat?: true;
  /** Two batters in a loaf: the colour of the second. */
  marbled?: string;
  /** Icing poured on a loaf, before the first slice: its colour. */
  iced?: string;
  /** How much higher the sauce of a gratin comes, in units of 10 cm. */
  brimming?: number;
}

export interface DishScene {
  set: "plat" | "moule";
  room?: Room;
  contents: Contents;
  /** Before it is filled. */
  prepare?: Array<"ail" | "beurre" | "papier">;
  /** Only the preparation: the tin is lined, nothing goes in yet. */
  empty?: true;
  chapters: [Chapter];
}

export interface OvenScene {
  set: "four";
  room?: Room;
  contents: Contents;
  chapters: [Chapter];
}

export interface ServeScene {
  set: "service";
  room?: Room;
  contents: Contents;
  /** What stands around. */
  beside?: Array<"salade" | "vin">;
  /** One chapter to rest (if the recipe says so), one to serve. */
  chapters: [Chapter] | [Chapter, Chapter];
}

/** Small things made one by one on a tray: truffles, roses des sables. */
export interface TrayScene {
  set: "plaque";
  room?: Room;
  what: "truffe" | "rose";
  /** papier: the paper is laid; poser: the spoon sets them down; rouler: they become balls; enrober: the cocoa; servir: the plate. */
  chapters: Array<Chapter & { act: "papier" | "poser" | "rouler" | "enrober" | "servir" }>;
}

/** Anything round with a crust. What it says is what it looks like when the scene ends. */
export interface TartLook {
  /** A tart in its tin, unless it says otherwise. « galette »: covered with dough. */
  kind?: "moule" | "pizza" | "galette";
  /** A galette that is in a tin. */
  tin?: true;
  height?: number;
  /** Colour of the dough, then once baked. */
  dough?: string;
  crust?: string;
  /** What fills it: raw, baked, how high (0 to 1), how much it swells, how much it browns in patches, how much it shines. */
  fill?: string;
  baked?: string;
  level?: number;
  swell?: number;
  spots?: number;
  shine?: number;
  /** What a cut shows, when it is not the colour of the top. */
  heart?: string;
  /** Sown on the crust, under the filling. */
  under?: Pieces;
  /** Set out on top; rosace: overlapping rings; couronnes: rings, `gap` apart; éventails: a star. */
  pieces?: Pieces;
  /** Strewn over everything, last: basil on a pizza. */
  herbs?: Pieces;
  pattern?: "rosace" | "couronnes" | "éventails" | "vrac";
  gap?: number;
  /** Arcs drawn with a knife on a galette. */
  lines?: true;
}
export type TartAct =
  | "foncer"
  | "lester"
  | "verser"
  | "tartiner"
  | "semer"
  | "ranger"
  | "napper"
  | "meringuer"
  | "souder"
  | "rayer"
  | "patienter";
export interface TartScene {
  set: "tarte";
  room?: Room;
  tart: TartLook;
  /** How baked the crust is, then what is in it (the same, unless it says so). */
  baked?: number;
  cooked?: number;
  /** Out of its tin. */
  bare?: true;
  /** What has no act of its own is there from the start. */
  chapters: Array<Chapter & { act: TartAct }>;
}

/** Many of the same, in rows. */
export interface BatchLook {
  what?: Pieces;
  /** With moulds: how many, what is poured in them, its colour once baked, how full, how much it rises. */
  in?: "ramequin" | "caissette" | "cannelé" | "lingot" | "coquille" | "cercle";
  n?: number;
  fill?: string;
  baked?: string;
  full?: number;
  rise?: number;
  /** Hot water round the moulds. */
  bath?: true;
  cols: number;
  on?: "plaque" | "grille" | "planche";
  /** All turned the same way. */
  turn?: number;
  /** Spread by hand rather than in rows. */
  loose?: true;
  /** Tall things: the camera looks a little higher. */
  high?: true;
  /** How done they are at least. */
  done?: number;
  /** Strewn on each: so many of it, how far from its middle, how high. */
  top?: Pieces;
  topReach?: number;
  topLong?: number;
  /** Nothing nearer the middle than this share of `topReach`: a ring. */
  topRing?: number;
  crest?: number;
  /** Colour of what is sieved on them. */
  dust?: string;
}
export type BatchAct =
  "pocher" | "deposer" | "remplir" | "lustrer" | "parsemer" | "saupoudrer" | "bruler" | "patienter";
export interface BatchScene {
  set: "fournée";
  room?: Room;
  batch: BatchLook;
  baked?: number;
  dusted?: true;
  cold?: true;
  chapters: Array<Chapter & { act: BatchAct }>;
}

/** A dough on its board. « plier » and « roulade » start from a sheet. */
export type DoughAct = "petrir" | "gonfler" | "abaisser" | "plier" | "roulade";
export interface DoughScene {
  set: "pâte";
  room?: Room;
  colour?: string;
  /** Spread on the sheet. */
  fill?: string;
  shape?: "rond" | "rectangle";
  wide?: number;
  chapters: Array<Chapter & { act: DoughAct }>;
}

/** A rest in the cold, with the clock. */
export interface FridgeScene {
  set: "frigo";
  room?: Room;
  /** « contenu »: the tart, the tray or the dish of `what`. */
  what?: Contents;
  holds: "contenu" | "saladier" | "truffes" | "roses" | "bocal" | "saumon" | "saumon pressé";
  /** Colour of what is in the bowl or in the jar. */
  colour?: string;
  /** The freezer: frost, and a colder light. */
  freezer?: true;
  chapters: Chapter[];
}

/** Blinis: cooked in the pan, then dressed on a plate. */
export interface BliniScene {
  set: "blinis";
  room?: Room;
  chapters: Array<Chapter & { act: "cuire" | "garnir" }>;
}

/** A whole bird: on its board, or in the oven. The acts of one scene are all of the same place. */
export interface BirdScene {
  set: "volaille";
  room?: Room;
  bird: "chapon" | "dinde";
  /** How roasted it is when the scene starts, from 0 to 1. */
  roast?: number;
  /** What goes inside, for « farcir ». */
  stuffing?: "aromates" | "farce";
  chapters: Array<Chapter & { act: BirdAct }>;
}
export type BirdAct =
  // on the board
  | "sortir"
  | "farcir"
  | "brider"
  | "beurrer"
  | "sonder"
  | "reposer"
  | "decouper"
  // in the oven
  | "couvert"
  | "flanc"
  | "autre flanc"
  | "dos"
  | "dorer";
export const OVEN_ACTS: readonly BirdAct[] = ["couvert", "flanc", "autre flanc", "dos", "dorer"];

/** A side of salmon, from the pin bones to the slices. */
export interface FishScene {
  set: "saumon";
  room?: Room;
  chapters: Array<Chapter & { act: "aretes" | "refermer" | "rincer" | "trancher" }>;
}

/** Croque-monsieurs: buttered, filled, browned on both sides, then cut in two. « griller » is a scene of its own. */
export interface CroqueScene {
  set: "croque";
  room?: Room;
  chapters: Array<Chapter & { act: "beurrer" | "monter" | "griller" | "couper" }>;
}

/** A sauce that goes from the pot to its jar. */
export interface JarScene {
  set: "bocal";
  room?: Room;
  colour: string;
  chapters: [Chapter & { act: "empoter" }];
}

/** The sets whose chapters each play one act. */
export type StagedScene =
  | TartScene
  | BatchScene
  | DoughScene
  | TrayScene
  | FridgeScene
  | BliniScene
  | BirdScene
  | FishScene
  | CroqueScene
  | JarScene;

export type SceneScript = VesselScene | TableScene | BoardScene | DishScene | OvenScene | ServeScene | StagedScene;

export interface FilmScript {
  /** Not on the site yet: seen in development only. */
  draft?: true;
  scenes: SceneScript[];
}

export const defineFilm = (script: FilmScript) => script;

/* ------------------------------ working it out ----------------------------- */

export const piecesOf = (p: Pieces): { food: FoodName; n: number } => {
  const [food, n] = p.split("*");
  return { food: food as FoodName, n: n ? Number(n) : 24 };
};

/** Bowls: a batter forms in them, where a pan has pieces and a liquid. */
export const isBowl = (set: string) => set === "saladier" || set === "bain-marie";

export const itemsOf = (s: TableScene): TableItem[] => s.items.map((i) => (typeof i === "string" ? { food: i } : i));

/** Room each kind of thing takes on the table, in units of 10 cm. */
const ROOM_FOR: Record<WholeShape, number> = {
  patate: 3.1,
  tranches: 1.7,
  bulbe: 0.85,
  ail: 0.65,
  racine: 2,
  boule: 0.82,
  oeuf: 0.52,
  bloc: 1.3,
  meule: 1.9,
  bouteille: 0.85,
  pot: 0.95,
  bol: 1.35,
  poudre: 1.2,
  bouquet: 1.6,
  volaille: 2.9,
  filet: 3.1,
  gousse: 1.5,
  banane: 1.7,
};
const widthOf = (i: TableItem) => {
  const shape = food(i.food).whole ?? "bol";
  const each = shape === "bulbe" || shape === "ail" || shape === "boule" || shape === "oeuf";
  return ROOM_FOR[shape] * (each ? (i.n ?? 1) : 1) * (i.size ?? 1) + 0.22;
};

/**
 * Gives a place to the things that have none: bottles on both sides of the
 * dish, the rest in two rows filled from the widest, the widest in the middle.
 */
export function layoutOf(s: TableScene): Array<TableItem & { at: [number, number, number?] }> {
  const items = itemsOf(s);
  const free = items.filter((i) => !i.at);
  const at = new Map<TableItem, [number, number, number?]>();
  const tall = free.filter((i) => food(i.food).whole === "bouteille");
  tall.forEach((i, k) => at.set(i, [(k % 2 ? 1 : -1) * (2.25 + 0.8 * Math.floor(k / 2)), -1.5, 0]));
  const rows: Array<{ z: number; list: TableItem[] }> = [
    { z: 0.95, list: [] },
    { z: -0.35, list: [] },
  ];
  const width = (list: TableItem[]) => list.reduce((sum, i) => sum + widthOf(i), 0);
  const rest = free.filter((i) => !tall.includes(i)).sort((a, b) => widthOf(b) - widthOf(a));
  for (const i of rest) (rest.length > 3 && width(rows[1].list) < width(rows[0].list) ? rows[1] : rows[0]).list.push(i);
  for (const { z, list } of rows) {
    const order: TableItem[] = [];
    list.forEach((i, k) => (k % 2 ? order.push(i) : order.unshift(i)));
    let x = -width(order) / 2;
    order.forEach((i, k) => {
      at.set(i, [x + widthOf(i) / 2, z + (k % 2 ? -0.14 : 0.1), (k % 3) * 0.3 - 0.3]);
      x += widthOf(i);
    });
  }
  return items.map((i) => ({ ...i, at: i.at ?? at.get(i)! }));
}

/** The quantities, written round the table: outside for what stands behind, below for what is in front. */
function tableNotes(s: TableScene, duration: number): FilmNote[] {
  const placed = layoutOf(s);
  const front = placed.filter((i) => i.label && i.at[1] > 0.5).sort((a, b) => a.at[0] - b.at[0]);
  return placed
    .filter((i) => i.label)
    .map((i, k) => {
      const [x, z] = i.at;
      const side = x < 0 ? -1 : 1;
      const usual: [number, number] =
        z > 0.5
          ? [x * 0.03, front.indexOf(i) % 2 ? 0.25 : 0.17]
          : z < -1
            ? [side * 0.27, -0.06]
            : [side * (Math.abs(x) > 0.7 ? 0.27 : 0.1), Math.abs(x) > 0.7 ? -0.07 : -0.2];
      const [dx, dy] = i.note ?? usual;
      const tall =
        i.tall ??
        (i.note ? undefined : z > 0.5 ? undefined : ([side * 0.05, z < -1 ? -0.27 : -0.22] as [number, number]));
      return { id: i.food, text: i.label!, from: 1.4 + k * 0.2, to: duration - 0.2, dx, dy, tall };
    });
}

/** A verb, once its moment is known (seconds of the scene). */
export interface Cue extends Omit<Beat, "seconds"> {
  from: number;
  to: number;
  chapter: number;
}

/** Seconds each verb takes when nothing is said. */
function lengthOf(b: Beat): number {
  if (b.seconds) return b.seconds;
  return Math.max(
    b.add ? 1.05 : 0,
    b.pour ? 2.1 : 0,
    b.cook !== undefined ? 3.4 : 0,
    b.stir ? 1.3 + 1.7 * b.stir : 0,
    b.reduce !== undefined ? 2.8 : 0,
    b.sprinkle ? 1.1 : 0,
    b.blend ? 2.6 : 0,
    b.coat ? 3.4 : 0,
    b.rise ? 3.4 : 0,
    b.off ? 0.8 : 0,
    b.poke ? 2.4 : 0,
    b.flip ? 1.5 : 0,
  );
}

/** Before the first verb: the set comes on, and its title can be read. */
const LEAD = 0.75;
const SIGN = 1.8;

export function cuesOf(scene: VesselScene): { cues: Cue[]; seconds: number[] } {
  const cues: Cue[] = [];
  const seconds: number[] = [];
  let start = 0;
  scene.chapters.forEach((c, chapter) => {
    let t = start + (chapter === 0 ? LEAD : 0.2);
    for (const beat of c.do) {
      const length = lengthOf(beat);
      cues.push({ ...beat, from: t, to: t + length, chapter });
      t += length;
    }
    // The last verb is held for a moment; longer when there is a sign to read.
    const last = c.do[c.do.length - 1];
    const length = c.seconds ?? Math.max(4.4, t - start + (last?.poke ? 0 : c.sign ? 1.15 : 0.75));
    seconds.push(length);
    start += length;
  });
  return { cues, seconds };
}

/** Length of an act, and when the clock of its step runs in it (only for those that are a wait). */
const ACTS: Record<string, { seconds: number; clock?: [number, number] }> = {
  papier: { seconds: 4.4 },
  poser: { seconds: 8 },
  rouler: { seconds: 6 },
  enrober: { seconds: 7.5 },
  servir: { seconds: 6.5 },
  frigo: { seconds: 6.2, clock: [1.9, 5.3] },
  cuire: { seconds: 11.5, clock: [1.2, 9.6] },
  garnir: { seconds: 10 },
  sortir: { seconds: 5, clock: [1.3, 4.2] },
  farcir: { seconds: 7 },
  brider: { seconds: 5.2 },
  beurrer: { seconds: 7.5 },
  sonder: { seconds: 6 },
  reposer: { seconds: 5.2, clock: [1.5, 4.4] },
  decouper: { seconds: 11 },
  couvert: { seconds: 7, clock: [2.6, 6.2] },
  flanc: { seconds: 7, clock: [2.6, 6.2] },
  "autre flanc": { seconds: 5.6, clock: [1.6, 4.8] },
  dos: { seconds: 5.6, clock: [1.6, 4.8] },
  dorer: { seconds: 6.4, clock: [1, 5.2] },
  aretes: { seconds: 8.5 },
  refermer: { seconds: 11 },
  rincer: { seconds: 7 },
  trancher: { seconds: 11 },
  monter: { seconds: 11 },
  griller: { seconds: 13, clock: [4.2, 11.8] },
  couper: { seconds: 8 },
  empoter: { seconds: 9, clock: [0.7, 2.6] },
  foncer: { seconds: 5.6 },
  lester: { seconds: 5.4 },
  verser: { seconds: 5.8 },
  tartiner: { seconds: 5.6 },
  semer: { seconds: 5 },
  ranger: { seconds: 7.4 },
  napper: { seconds: 5.6 },
  meringuer: { seconds: 9.6, clock: [5.6, 8.6] },
  souder: { seconds: 5 },
  rayer: { seconds: 6 },
  patienter: { seconds: 5, clock: [0.8, 4.2] },
  pocher: { seconds: 7 },
  deposer: { seconds: 5.6 },
  remplir: { seconds: 6.8 },
  lustrer: { seconds: 5.6 },
  parsemer: { seconds: 5.2 },
  saupoudrer: { seconds: 5 },
  bruler: { seconds: 7 },
  petrir: { seconds: 7, clock: [0.8, 6] },
  gonfler: { seconds: 5.4, clock: [0.7, 4.6] },
  abaisser: { seconds: 6.4 },
  plier: { seconds: 6.2 },
  roulade: { seconds: 6.4 },
};
const STAGED: readonly string[] = [
  "tarte",
  "fournée",
  "pâte",
  "plaque",
  "frigo",
  "blinis",
  "volaille",
  "saumon",
  "croque",
  "bocal",
];
export const isStaged = (s: SceneScript): s is StagedScene => STAGED.includes(s.set);
export const actOf = (c: Chapter): string => ("act" in c ? String(c.act) : "frigo");

const DEFAULT_SECONDS: Record<Exclude<SceneScript["set"], VesselScene["set"] | StagedScene["set"]>, number[]> = {
  table: [5.6],
  planche: [10.4],
  plat: [9],
  moule: [6.5],
  four: [11.6],
  service: [4.4, 8],
};

/** What a dish is served in. */
export const isPlated = (set: string) => set === "assiette" || set === "tasse";
const isVessel = (s: SceneScript): s is VesselScene =>
  s.set === "sauteuse" || s.set === "casserole" || isBowl(s.set) || isPlated(s.set);
export { isVessel };

/** How long the dish takes to be filled depends on what is done to it. */
const dishSeconds = (s: DishScene) =>
  s.set === "moule"
    ? s.empty
      ? 4.6
      : 6.5
    : 4.2 + 1.5 * (s.prepare?.length ?? 0) + (s.contents.cover === "reblochon" ? 5.8 : s.contents.mash ? 3.2 : 2.4);

/** The chapters of a scene, with every moment worked out. Pure: used by the page, the checks and the stage. */
export function chaptersOf(scene: SceneScript, index: number): FilmChapter[] {
  const plan = isVessel(scene) ? cuesOf(scene) : null;
  const many = scene.chapters.length;
  let start = 0;
  return scene.chapters.map((c, i) => {
    const act = isStaged(scene) ? ACTS[actOf(c)] : undefined;
    const standard = isVessel(scene)
      ? 0
      : isStaged(scene)
        ? act!.seconds
        : scene.set === "plat" || scene.set === "moule"
          ? dishSeconds(scene)
          : (DEFAULT_SECONDS[scene.set][scene.set === "service" && many === 1 ? 1 : i] ?? 6);
    const duration = c.seconds ?? plan?.seconds[i] ?? (scene.set === "planche" && !scene.peel ? 6.6 : standard);
    let clock: FilmChapter["clock"];
    if (plan && isVessel(scene)) {
      const cooking = plan.cues.filter((q) => q.chapter === i && (q.cook !== undefined || q.reduce !== undefined));
      if (cooking.length)
        clock = { from: cooking[0].from - start, to: Math.min(duration - 0.9, cooking[cooking.length - 1].to - start) };
    } else if (act?.clock) clock = { from: act.clock[0], to: act.clock[1] + duration - act.seconds };
    else if (scene.set === "four") clock = { from: 4.2, to: duration - 1.1 };
    else if (scene.set === "service" && many === 2 && i === 0) clock = { from: 0.7, to: duration - 0.5 };
    const chapter: FilmChapter = {
      id: `${index}-${i}`,
      step: c.step,
      title: c.title,
      line: c.line,
      duration,
      clock: c.step ? clock : undefined,
      sign: c.sign ? { text: c.sign, at: duration - (scene.set === "four" ? 2.4 : SIGN) } : undefined,
      notes: [
        ...(scene.set === "table" ? tableNotes(scene, duration) : []),
        ...(c.notes ?? []).map(({ on, ...n }) => ({ ...n, id: on })),
      ],
    };
    start += duration;
    return chapter;
  });
}

/** The moment that sums a chapter up, for its still picture. */
export function stillOf(c: FilmChapter): number {
  if (c.sign) return c.sign.at + 0.75;
  if (c.clock) return Math.min(c.duration - 0.6, c.clock.from + (c.clock.to - c.clock.from) * 0.82);
  return c.duration * 0.72;
}
