import type { Recipe } from "../types";
import { getRecipe, recipes } from "../recipes";
import { matches, type Match } from "./engine";
import type { CardData } from "./card";
import { wineDishes } from "./dishes";
import { familiesIn, winesIn, type WineName } from "./names";
import type { FamilySlug, WineDish } from "./types";

/**
 * Where the recipes and the wine data meet (server side: it reads every
 * recipe). The recipe has the last word: the families its « À boire avec »
 * names come first, the calculation only adds to them.
 */

export interface DishWines {
  dish: WineDish;
  recipe: Recipe;
  /** The sentence of the recipe, untouched. */
  text: string;
  /** Wines and families that sentence names. Both may be empty (tea, beer). */
  named: WineName[];
  told: FamilySlug[];
  /** The family shown first. */
  pick: FamilySlug;
  /** Families the calculation adds, best first (3 at most). */
  others: Match[];
}

export function winesFor(slug: string): DishWines | undefined {
  const dish = wineDishes.find((d) => d.slug === slug);
  const recipe = getRecipe(slug);
  if (!dish || !recipe) return undefined;
  const text = recipe.pairing ?? "";
  const told = familiesIn(text);
  const ranked = matches(dish.profile);
  // The first wine the recipe names is its first choice.
  const pick = told[0] ?? dish.fallback ?? ranked[0].family;
  return {
    dish,
    recipe,
    text,
    named: winesIn(text),
    told,
    pick,
    others: ranked
      .filter((m) => m.family !== pick && !told.includes(m.family) && m.verdict !== "gene" && m.points > 0)
      .slice(0, 3),
  };
}

export const allDishWines = (): DishWines[] => wineDishes.map((d) => winesFor(d.slug)).filter((d) => d !== undefined);

/** What the recipe says too, then what the calculation adds; to each its own reason. */
function othersOf(d: DishWines): CardData["others"] {
  const said = new Set<string>();
  const list = [
    ...matches(d.dish.profile).filter((m) => d.told.includes(m.family) && m.family !== d.pick),
    ...d.others,
  ];
  return list.slice(0, 3).map((m) => {
    const reasons = m.threads.filter((t) => t.points >= 0).sort((a, b) => b.points - a.points);
    const text = (reasons.find((t) => !said.has(t.text)) ?? reasons[0])?.text ?? "";
    said.add(text);
    return { family: m.family, text };
  });
}

/** What the page passes down to the browser for a dish. */
export function cardOf(d: DishWines): CardData {
  const { slug, phrase, profile, from, region, why, avoid, zero, tweaks } = d.dish;
  return {
    slug,
    phrase,
    profile,
    from,
    region,
    why,
    avoid,
    zero,
    tweaks,
    title: d.recipe.title,
    hero: d.recipe.hero,
    focus: d.recipe.theme.focus,
    text: d.text,
    named: d.named.filter((n) => n.family === d.pick).map((n) => n.name),
    told: d.told,
    pick: d.pick,
    fromRecipe: d.told.length > 0,
    others: othersOf(d),
  };
}

/** The recipes that name a wine or a family: read, not written. The snacks, which children make too, stay out. */
export interface Mention {
  slug: string;
  title: string;
  wines: string[];
  families: FamilySlug[];
  /** The advice of the recipe, as written. */
  said: string;
}
export const mentions = (): Mention[] =>
  recipes
    .filter((r) => r.category !== "Goûter")
    .map((r) => ({
      slug: r.slug,
      title: r.title,
      wines: winesIn(r.pairing ?? "").map((x) => x.name),
      families: familiesIn(r.pairing ?? ""),
      said: r.pairing ?? "",
    }))
    .filter((m) => m.families.length > 0);
