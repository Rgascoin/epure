import type { Recipe, SaucePairing } from "./types";
import { recipePath, recipes } from "./recipes";
import type { LabSauce } from "./sauce-lab";

/**
 * Sauces and the dishes they go with. A sauce declares its dishes
 * (`pairings` in its recipe file); everything else is read from there:
 * the sauces shown on a dish, the dishes listed on a sauce, the lab.
 */

export const sauces: Recipe[] = recipes.filter((r) => r.category === "Sauce");

/** Sauces the lab (/outils/sauces) can work with. */
export const labRecipes: Recipe[] = sauces.filter((r) => r.lab);

/** What is wrong with the pairings, if anything: an unknown dish, a sauce paired with a sauce. */
export function pairingProblems(): string[] {
  const problems: string[] = [];
  for (const sauce of sauces)
    for (const p of sauce.pairings ?? []) {
      const dish = recipes.find((r) => r.slug === p.slug);
      if (!dish) problems.push(`${sauce.slug} : le plat « ${p.slug} » n’existe pas (ou est encore un brouillon)`);
      else if (dish.category === "Sauce") problems.push(`${sauce.slug} : « ${p.slug} » est une sauce, pas un plat`);
    }
  return problems;
}

// A production build refuses a sauce that points to a dish that is not there.
if (process.env.NODE_ENV === "production") {
  const problems = pairingProblems();
  if (problems.length) throw new Error(`Sauces et plats :\n- ${problems.join("\n- ")}`);
}

export interface SauceForDish {
  sauce: Recipe;
  pairing: SaucePairing;
}

/** The sauces of a dish: the ones it is built on first, then the ones to serve with it. */
export function saucesFor(slug: string): SauceForDish[] {
  return sauces
    .flatMap((sauce) => (sauce.pairings ?? []).filter((p) => p.slug === slug).map((pairing) => ({ sauce, pairing })))
    .sort((a, b) => Number(b.pairing.role === "base") - Number(a.pairing.role === "base"));
}

export interface DishForSauce {
  dish: Recipe;
  pairing: SaucePairing;
}

/** The dishes of a sauce, in the order the sauce lists them. Dishes not published yet are left out. */
export function dishesFor(sauce: Recipe): DishForSauce[] {
  return (sauce.pairings ?? []).flatMap((pairing) => {
    const dish = recipes.find((r) => r.slug === pairing.slug);
    return dish ? [{ dish, pairing }] : [];
  });
}

/** A sauce as the lab needs it: light enough to be sent to the browser. */
export function toLabSauce(sauce: Recipe): LabSauce {
  const { accent, onAccent, ink, tint, deep } = sauce.theme;
  return {
    slug: sauce.slug,
    title: sauce.title,
    path: recipePath(sauce.slug),
    servings: sauce.servings,
    servingsLabel: sauce.servingsLabel,
    totalMinutes: sauce.totalMinutes,
    difficulty: sauce.difficulty,
    ingredients: sauce.ingredients,
    lab: sauce.lab!,
    theme: { accent, onAccent, ink, tint, deep },
    dishes: dishesFor(sauce).map(({ dish, pairing }) => ({
      title: dish.title,
      href: recipePath(dish.slug),
      why: pairing.why,
    })),
  };
}

export const labSauces = (): LabSauce[] => labRecipes.map(toLabSauce);
