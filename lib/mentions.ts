import { fr } from "./format";
import { recipes } from "./recipes";
import type { Recipe } from "./types";

/**
 * The other recipes a text speaks of, to turn their names into links: readers
 * go from one to the next, and search engines see which pages matter.
 *
 * A recipe answers to its title and to the shorter names people write, listed
 * here. An ingredient or an utensil is not a mention: « semoule à couscous »,
 * « moule à madeleines », and nothing after « à » is.
 */
const ALIASES: Record<string, string[]> = {
  "bouillon-de-volaille": ["bouillon de volaille maison"],
  "foie-gras-mi-cuit": ["foie gras mi-cuit"],
  gaspacho: ["gaspacho"],
  gougeres: ["gougères"],
  "salade-d-endives": ["salade d’endives"],
  "soupe-a-l-oignon": ["soupe à l’oignon"],
  taboule: ["taboulé"],
  blinis: ["blinis"],
  "blanquette-de-veau": ["blanquette de veau", "blanquette"],
  "boeuf-bourguignon": ["bourguignon"],
  "brandade-de-morue": ["brandade"],
  "chapon-roti": ["chapon rôti"],
  choucroute: ["choucroute garnie"],
  couscous: ["couscous"],
  "filet-mignon-moutarde": ["filet mignon à la moutarde"],
  "fondue-savoyarde": ["fondue savoyarde"],
  "gigot-d-agneau": ["gigot d’agneau", "gigot"],
  "gnocchis-maison": ["gnocchis"],
  "lasagnes-a-la-bolognaise": ["lasagnes"],
  "magret-de-canard": ["magret de canard"],
  "osso-buco": ["osso buco"],
  paella: ["paella"],
  "petit-sale-aux-lentilles": ["petit salé"],
  "pizza-margherita": ["pizza margherita"],
  "poulet-roti": ["poulet rôti"],
  "spaghetti-carbonara": ["carbonara"],
  "tajine-de-poulet-citron": ["tajine de poulet"],
  tartiflette: ["tartiflette"],
  "frites-maison": ["frites"],
  "legumes-rotis-au-four": ["légumes rôtis"],
  "pommes-de-terre-roties": ["pommes de terre rôties"],
  "buche-de-noel": ["bûche de Noël"],
  "far-breton": ["far breton"],
  "fondant-au-chocolat": ["fondant au chocolat"],
  "galette-des-rois": ["galette des rois", "galette à la frangipane"],
  "mont-blanc": ["mont-blanc"],
  "tarte-au-citron-meringuee": ["tarte au citron"],
  crepes: ["crêpes"],
  cookies: ["cookies"],
  canneles: ["cannelés"],
  bugnes: ["bugnes"],
  granola: ["granola"],
  "pain-d-epices": ["pain d’épices"],
  pancakes: ["pancakes"],
  brioche: ["tranches de brioche"],
  "creme-chantilly": ["chantilly"],
  mayonnaise: ["mayonnaise"],
  pesto: ["pesto"],
  "sauce-au-yaourt": ["sauce au yaourt"],
  "sauce-tomate": ["sauce tomate"],
  "sauce-bearnaise": ["béarnaise"],
  "sauce-hollandaise": ["hollandaise"],
  vinaigrette: ["vinaigrette"],
};

/** The same words, for something else: a cheese, a gesture. Page, then recipe. */
const NOT_THERE = new Set(["burger-maison raclette", "gateau-au-chocolat chocolat-chaud", "taboule couscous"]);

const LETTERS: Record<string, string> = { a: "[aàâä]", c: "[cç]", e: "[eéèêë]", i: "[iîï]", o: "[oôö]", u: "[uùûü]" };

/** « soupe à l’oignon » → a pattern blind to accents, plurals, hyphens and apostrophes. */
function patternOf(name: string): string {
  const words = name
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return words
    .map((w) => {
      const many = w.length > 3;
      // « des frites », not « frite dans l’huile ».
      if (w === "frites") return "frites";
      const root = many ? w.replace(/[sx]$/, "") : w;
      return (
        root
          .split(/(oe|.)/)
          .map((c) => (c === "oe" ? "(?:oe|œ)" : (LETTERS[c] ?? c)))
          .join("") + (many ? "[sx]?" : "")
      );
    })
    .join("[\\s’'-]{1,2}");
}

const names = recipes
  .flatMap((r) => [r.title, ...(ALIASES[r.slug] ?? [])].map((name) => ({ slug: r.slug, name })))
  // The longest first: « tarte au citron meringuée » before « tarte au citron ».
  .sort((a, b) => b.name.length - a.name.length);
const PATTERN = new RegExp(
  `(?<![\\p{L}\\d-])(?<!(?:^|[^\\p{L}])à )(?:${names.map((n) => `(${patternOf(n.name)})`).join("|")})(?![\\p{L}\\d-])`,
  "giu",
);

export type Piece = string | { slug: string; text: string };

/** Cuts a text at the recipes it names. `seen` holds the slugs already linked on the page: each one is linked once. */
function cut(text: string, page: string, seen: Set<string>): Piece[] {
  const pieces: Piece[] = [];
  let at = 0;
  for (const m of text.matchAll(PATTERN)) {
    const { slug } = names[m.slice(1).findIndex((g) => g !== undefined)];
    if (slug === page || seen.has(slug) || NOT_THERE.has(`${page} ${slug}`)) continue;
    seen.add(slug);
    if (m.index > at) pieces.push(text.slice(at, m.index));
    pieces.push({ slug, text: m[0] });
    at = m.index + m[0].length;
  }
  if (at < text.length) pieces.push(text.slice(at));
  return pieces;
}

const done = new WeakMap<Recipe, Map<string, Piece[]>>();

/** The texts of a recipe page (typography applied), each cut at the recipes it names, in reading order. */
export function mentionsOf(recipe: Recipe): Map<string, Piece[]> {
  let cuts = done.get(recipe);
  if (!cuts) {
    const seen = new Set<string>();
    const texts = [
      ...recipe.intro,
      ...recipe.science.map((s) => s.text),
      ...recipe.tips,
      ...recipe.mistakes,
      ...recipe.variations.map((v) => v.text),
      recipe.storage,
      ...recipe.faq.map((f) => f.a),
    ];
    cuts = new Map(texts.map((text) => [text, cut(fr(text), recipe.slug, seen)]));
    done.set(recipe, cuts);
  }
  return cuts;
}

/** The recipes a page links to from its text. */
export const mentionedBy = (recipe: Recipe): string[] =>
  [...mentionsOf(recipe).values()].flat().flatMap((p) => (typeof p === "string" ? [] : [p.slug]));
