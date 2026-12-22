import type { Recipe } from "./types";
import { TAGS } from "./tags";

/**
 * The recipe search. Pure, and free of the recipes themselves: the browser
 * receives one line of text per recipe (`recipeIndex`) and nothing else.
 *
 * It compares whole words (« poire » is not « poireau »), reads diets, times
 * and « sans … », and when nothing fits it looks for a spelling close to a word
 * of the site, then for the recipes that hold the most of what was typed.
 */

/** Lower-case, no accents, ligatures unfolded: « Bœuf » → « boeuf ». */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ");
}

/** Names whose first word is something else: a potato is not an apple, nutmeg is not a walnut. */
const compounds = (text: string) =>
  text
    .replace(/\bpommes? de terres?\b/g, "patate-de-terre")
    .replace(/\bnoix (?:de )?muscade\b/g, "muscade")
    .replace(/\bnoix de (?:saint[- ]jacques|coco|beurre)\b/g, (m) => m.replace("noix de ", ""))
    .replace(/\bpatates? douces?\b/g, "patate-douce");

const words = (text: string) =>
  compounds(normalize(text))
    .split(/[^a-z0-9-]+|(?<![a-z])-|-(?![a-z])/)
    .filter(Boolean);

/** A light singular, applied to both sides, so that « pommes » finds « pomme ». */
const stem = (w: string) => (w.length > 3 ? w.replace(/(s|x)$/, "") : w);

const STOP = new Set(
  "a au aux avec chez d dans de des du en et l la le les ma mes mon ou par pour quoi recette recettes sur un une faire fait maison".split(
    " ",
  ),
);

/* -------------------------------------------------------------------------- */
/*  What the page sends to the browser                                         */
/* -------------------------------------------------------------------------- */

export type Diet = "vegetarian" | "vegan" | "glutenFree" | "lowLactose";

export interface Searchable {
  slug: string;
  title: string;
  /** « title | ingredients | everything else », as stemmed words. */
  index: string;
  minutes: number;
  diets: Diet[];
}

const unique = (texts: string[]) => [...new Set(texts.flatMap(words).map(stem))].filter((w) => !STOP.has(w)).join(" ");

/** Everything a reader might type to find a recipe, in three fields of decreasing weight. */
export function recipeIndex(r: Recipe, categoryLabel: string): string {
  const vegetarian = r.diet?.includes("vegetarian") || r.diet?.includes("vegan");
  return [
    unique([r.title]),
    unique(r.ingredients.flatMap((g) => g.items.flatMap((i) => [i.name, i.plural ?? ""]))),
    unique([
      r.seoTitle,
      r.tagline,
      r.cuisine,
      categoryLabel,
      r.category,
      ...r.keywords,
      ...(r.tags ?? []).map((t) => TAGS[t]),
      ...(r.easy ? ["raccourci", r.easy.shortcut] : []),
      ...(vegetarian ? ["végétarien"] : []),
      ...(r.diet?.includes("vegan") ? ["végétalien vegan"] : []),
      ...(r.diet?.includes("glutenFree") ? ["gluten"] : []),
    ]),
  ].join("|");
}

export function dietsOf(r: Recipe): Diet[] {
  const d = new Set<Diet>(r.diet ?? []);
  if (d.has("vegan")) d.add("vegetarian").add("lowLactose");
  return [...d];
}

/* -------------------------------------------------------------------------- */
/*  Reading what was typed                                                     */
/* -------------------------------------------------------------------------- */

/** « sans œuf » also means without what is made of eggs. */
const CONTAINS: Record<string, string[]> = {
  oeuf: ["oeuf", "jaune", "mayonnaise", "brioche", "briochee", "brioches", "boudoir", "meringue", "cuillere"],
  lait: [
    "lait",
    "beurre",
    "creme",
    "yaourt",
    "fromage",
    "mascarpone",
    "mozzarella",
    "parmesan",
    "comte",
    "emmental",
    "gruyere",
    "reblochon",
    "pecorino",
    "parmigiano",
    "beaufort",
    "roquefort",
    "cheddar",
    "tomme",
    "chevre",
    "ghee",
    "sablee",
    "brisee",
    "feuilletee",
    "sucree",
    "brioche",
  ],
  beurre: ["beurre", "ghee", "sablee", "brisee", "feuilletee", "sucree", "brioche"],
  alcool: [
    "vin",
    "rhum",
    "cognac",
    "kirsch",
    "marsala",
    "porto",
    "armagnac",
    "biere",
    "cidre",
    "aquavit",
    "calvado",
    "champagne",
    "liqueur",
  ],
  noix: ["noix", "noisette", "amande", "pistache", "cajou", "pecan", "cacahuete", "pignon"],
  porc: [
    "porc",
    "lard",
    "lardon",
    "jambon",
    "saucisse",
    "chorizo",
    "guanciale",
    "poitrine",
    "couenne",
    "charcuterie",
    "pancetta",
    "bacon",
  ],
};

export interface ParsedQuery {
  /** Words to find, stemmed. The last one may be unfinished. */
  terms: string[];
  /** The last word as typed, when it may still be growing. */
  open: string | null;
  diets: Diet[];
  /** Families of ingredients that must be absent. */
  without: string[];
  /** The recipe is ready in this many minutes at most. */
  within: number | null;
}

export function parseQuery(query: string): ParsedQuery {
  let q = normalize(query);
  const diets = new Set<Diet>();
  const without: string[] = [];
  let within: number | null = null;
  const take = (re: RegExp, fn: (...m: string[]) => void) => {
    q = q.replace(re, (...m) => {
      fn(...(m as string[]));
      return " ";
    });
  };

  take(/\b(?:sans gluten|gluten ?free)\b/g, () => diets.add("glutenFree"));
  take(/\b(?:vegan|vegane|vegetalien(?:ne)?s?)\b/g, () => diets.add("vegan"));
  take(/\b(?:vegetarien(?:ne)?s?|vege|veggie|sans viandes?(?: ni poissons?)?)\b/g, () => diets.add("vegetarian"));
  take(/\bsans lactose\b/g, () => without.push("lait"));
  take(/\b(?:en |moins (?:de |d )?)?(\d+|une|deux) ?(minutes?|min|mn|heures?|h)\b/g, (_, n, unit) => {
    const value = n === "une" ? 1 : n === "deux" ? 2 : Number(n);
    within = unit.startsWith("h") ? value * 60 : value;
  });
  take(/\b(?:rapides?|express|vite faits?)\b/g, () => (within ??= 45));
  take(/\bsans ([a-z]{3,})/g, (_, w) => without.push(stem(w)));

  const raw = words(q).filter((w) => !STOP.has(w) && (w.length > 1 || /\d/.test(w)));
  const last = raw[raw.length - 1];
  const open = last && last.length >= 2 && /[a-z0-9]$/.test(q.trimEnd()) && q === q.trimEnd() ? last : null;
  return { terms: raw.map(stem), open, diets: [...diets], without, within };
}

/* -------------------------------------------------------------------------- */
/*  Searching                                                                  */
/* -------------------------------------------------------------------------- */

const WEIGHTS = [10, 4, 2];

const indexed = new WeakMap<Searchable, string[][]>();
const fieldsOf = (item: Searchable) => {
  let f = indexed.get(item);
  if (!f) indexed.set(item, (f = item.index.split("|").map((t) => t.split(" "))));
  return f;
};

/** How well one word fits a recipe: 0 when it is not there. */
function weigh(item: Searchable, term: string, prefix: string | null): number {
  let best = 0;
  fieldsOf(item).forEach((field, i) => {
    if (field.includes(term)) best = Math.max(best, WEIGHTS[i] + (i === 0 && field[0] === term ? 3 : 0));
    else if (prefix && field.some((w) => w.startsWith(prefix))) best = Math.max(best, WEIGHTS[i] / 2);
  });
  return best;
}

/** Edits between two words, a swap of neighbours counting for one; gives up beyond `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let before: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    if (Math.min(...row) > max) return max + 1;
    before = prev;
    prev = row;
  }
  return prev[b.length];
}

export interface SearchResult<T> {
  /** Recipes, best first. */
  hits: T[];
  /**
   * « all »: they fit everything typed. « spelling »: they fit `corrected`.
   * « some »: none fits everything, these hold the most of it.
   */
  kind: "all" | "spelling" | "some";
  corrected?: string;
}

export function searchRecipes<T extends Searchable>(items: T[], query: string): SearchResult<T> {
  const q = parseQuery(query);
  const banned = q.without.flatMap((w) => CONTAINS[w] ?? [w]);
  const pool = items.filter(
    (r) =>
      q.diets.every((d) => r.diets.includes(d)) &&
      (q.within === null || r.minutes <= q.within) &&
      !(banned.length && [0, 1].some((f) => fieldsOf(r)[f].some((w) => banned.includes(w)))),
  );
  if (!q.terms.length)
    return { hits: q.within === null ? pool : [...pool].sort((a, b) => a.minutes - b.minutes), kind: "all" };

  const run = (terms: string[], open: string | null, need: number) => {
    // An unfinished word only opens the search when no recipe has it whole.
    const prefixes = terms.map((t, i) =>
      i === terms.length - 1 && open && !items.some((r) => weigh(r, t, null)) ? open : null,
    );
    return pool
      .map((item, order) => {
        const scores = terms.map((t, i) => weigh(item, t, prefixes[i]));
        return { item, order, found: scores.filter(Boolean).length, score: scores.reduce((a, b) => a + b, 0) };
      })
      .filter((x) => x.found >= need)
      .sort((a, b) => b.found - a.found || b.score - a.score || a.order - b.order);
  };

  const all = run(q.terms, q.open, q.terms.length);
  if (all.length) return { hits: all.map((x) => x.item), kind: "all" };

  // A word nobody knows is probably a typing mistake.
  const vocabulary = new Map<string, number>();
  for (const r of items)
    fieldsOf(r).forEach((f, i) => f.forEach((w) => vocabulary.set(w, (vocabulary.get(w) ?? 0) + WEIGHTS[i])));
  let changed = false;
  const fixed = q.terms.map((t) => {
    if (vocabulary.has(t) || t.length < 4) return t;
    const max = t.length < 7 ? 1 : 2;
    let best: { w: string; d: number; n: number } | null = null;
    for (const [w, n] of vocabulary) {
      const d = distance(t, w, max);
      if (d <= max && (!best || d < best.d || (d === best.d && n > best.n))) best = { w, d, n };
    }
    if (best) changed = true;
    return best?.w ?? t;
  });
  if (changed) {
    const hits = run(fixed, null, fixed.length);
    if (hits.length) return { hits: hits.map((x) => x.item), kind: "spelling", corrected: spell(fixed, items) };
  }

  if (q.terms.length > 1) {
    const some = run(fixed, null, 1);
    const top = some[0]?.found ?? 0;
    return { hits: some.filter((x) => x.found === top).map((x) => x.item), kind: "some" };
  }
  return { hits: [], kind: "all" };
}

/** Gives a stemmed, accent-free word its real spelling back, from the titles. */
function spell(terms: string[], items: Searchable[]): string {
  const forms = new Map<string, string>();
  for (const r of items)
    for (const w of r.title.toLowerCase().split(/[\s’',]+/)) {
      const key = stem(normalize(w));
      if (!forms.has(key)) forms.set(key, w);
    }
  return terms.map((t) => forms.get(t) ?? t).join(" ");
}
