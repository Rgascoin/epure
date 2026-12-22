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
  sprinkle?: "sel" | "poivre" | "sucre" | "persil" | "farine" | "cacao";
  /** In a bowl: what is there becomes one smooth batter of this colour. */
  blend?: string;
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
  set: "sauteuse" | "casserole" | "saladier";
  room?: Room;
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
  chapters: [Chapter];
}

/** What a baking dish holds: shared by the scene that fills it, the oven and the table. */
export interface Contents {
  /** Pieces, from the bottom up. */
  under?: readonly Pieces[];
  /** What covers them, and melts, sets or rises in the oven. */
  cover: "reblochon" | "gratin" | "gateau";
  /** A gratin has grated cheese on it, unless this is false. */
  cheese?: false;
  /** Colour of a cake or of a sauce. */
  colour?: string;
}

export interface DishScene {
  set: "plat" | "moule";
  room?: Room;
  contents: Contents;
  /** Before it is filled. */
  prepare?: Array<"ail" | "beurre">;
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

export type SceneScript = VesselScene | TableScene | BoardScene | DishScene | OvenScene | ServeScene;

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

export const itemsOf = (s: TableScene): TableItem[] => s.items.map((i) => (typeof i === "string" ? { food: i } : i));

/** Room each kind of thing takes on the table, in units of 10 cm. */
const ROOM_FOR: Record<WholeShape, number> = {
  patate: 3.1,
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
    b.poke ? 2.4 : 0,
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

const DEFAULT_SECONDS: Record<Exclude<SceneScript["set"], VesselScene["set"]>, number[]> = {
  table: [5.6],
  planche: [10.4],
  plat: [9],
  moule: [6.5],
  four: [11.6],
  service: [4.4, 8],
};

const isVessel = (s: SceneScript): s is VesselScene =>
  s.set === "sauteuse" || s.set === "casserole" || s.set === "saladier";
export { isVessel };

/** How long the dish takes to be filled depends on what is done to it. */
const dishSeconds = (s: DishScene) =>
  s.set === "moule" ? 6.5 : 4.2 + 1.5 * (s.prepare?.length ?? 0) + (s.contents.cover === "reblochon" ? 5.8 : 2.4);

/** The chapters of a scene, with every moment worked out. Pure: used by the page, the checks and the stage. */
export function chaptersOf(scene: SceneScript, index: number): FilmChapter[] {
  const plan = isVessel(scene) ? cuesOf(scene) : null;
  const many = scene.chapters.length;
  let start = 0;
  return scene.chapters.map((c, i) => {
    const standard = isVessel(scene)
      ? 0
      : scene.set === "plat" || scene.set === "moule"
        ? dishSeconds(scene)
        : (DEFAULT_SECONDS[scene.set][scene.set === "service" && many === 1 ? 1 : i] ?? 6);
    const duration = c.seconds ?? plan?.seconds[i] ?? (scene.set === "planche" && !scene.peel ? 6.6 : standard);
    let clock: FilmChapter["clock"];
    if (plan && isVessel(scene)) {
      const cooking = plan.cues.filter((q) => q.chapter === i && (q.cook !== undefined || q.reduce !== undefined));
      if (cooking.length)
        clock = { from: cooking[0].from - start, to: Math.min(duration - 0.9, cooking[cooking.length - 1].to - start) };
    } else if (scene.set === "four") clock = { from: 4.2, to: duration - 1.1 };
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
