import { mentionedBy } from "./mentions";
import { getNeighbours, recipes } from "./recipes";
import type { Recipe } from "./types";

const COUNT = 3;
/** What one more link costs: about a shared keyword. */
const CROWD = 1.5;

const wordsOf = (r: Recipe) => r.keywords.flatMap((k) => k.split(" ")).filter((w) => w.length > 3);

/** How close two recipes are: same category first, then shared keywords. */
function closeness(a: Set<string>, from: Recipe, to: Recipe): number {
  return (
    (to.category === from.category ? 10 : 0) +
    wordsOf(to).filter((w) => a.has(w)).length +
    (to.cuisine === from.cuisine ? 1 : 0)
  );
}

/**
 * « Dans la même veine », worked out for the whole site at once. Taken page by
 * page, the first names of the alphabet collect the links and the tiramisu gets
 * none: here each link a recipe already has, from a text or from another page,
 * makes it a little less likely to be picked again.
 */
function spread(): Map<string, Recipe[]> {
  const links = new Map(recipes.map((r) => [r.slug, 0]));
  const add = (slug: string) => links.set(slug, links.get(slug)! + 1);
  const named = new Map(recipes.map((r) => [r.slug, mentionedBy(r)]));
  for (const r of recipes) {
    named.get(r.slug)!.forEach(add);
    add(getNeighbours(r.slug).next.slug);
  }
  const table = new Map<string, Recipe[]>();
  // Several rounds: the first pages chose before knowing what the last ones would.
  for (let round = 0; round < 4; round++) {
    for (const r of recipes) {
      table.get(r.slug)?.forEach((x) => links.set(x.slug, links.get(x.slug)! - 1));
      const words = new Set(wordsOf(r));
      const already = new Set([r.slug, getNeighbours(r.slug).next.slug, ...named.get(r.slug)!]);
      const picked = recipes
        .filter((x) => !already.has(x.slug))
        .map((x) => ({ x, score: closeness(words, r, x) - CROWD * links.get(x.slug)! }))
        .sort((a, b) => b.score - a.score)
        .slice(0, COUNT)
        .map(({ x }) => x);
      picked.forEach((x) => add(x.slug));
      table.set(r.slug, picked);
    }
  }
  return table;
}

let table: Map<string, Recipe[]> | null = null;

/** Recipes to suggest at the bottom of a page. */
export const relatedRecipes = (slug: string): Recipe[] => (table ??= spread()).get(slug) ?? [];
