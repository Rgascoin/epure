import { recipes } from "./recipes";

/**
 * Cooking times offered by the standalone timer. The ones « from the
 * notebook » are read from the recipes themselves (their step timers), so a
 * time corrected in a recipe is corrected here too, and each one links back
 * to its recipe.
 */

export interface TimerPreset {
  label: string;
  minutes: number;
  /** Shown under the label: how to read the time, or where it comes from. */
  note?: string;
  recipe?: { title: string; href: string };
}

/** Round durations: one tap starts the timer. */
export const QUICK_MINUTES = [1, 2, 3, 5, 10, 15, 20, 30, 45, 60];

/** Eggs, started in boiling water. The hard-boiled time is the one of the « œufs mimosa » recipe. */
export const EGG_PRESETS: TimerPreset[] = [
  { label: "Œuf à la coque", minutes: 3 },
  { label: "Œuf mollet", minutes: 6 },
  { label: "Œuf dur", minutes: 10 },
];

/** [recipe slug, label of the step timer, name shown in the tool]. */
const FROM_RECIPES: Array<[string, string, string]> = [
  ["riz-pilaf", "Riz à couvert", "Riz pilaf, à couvert"],
  ["spaghetti-carbonara", "Cuisson des pâtes", "Spaghetti, al dente"],
  ["saumon-au-four", "Cuisson du saumon", "Pavé de saumon au four"],
  ["magret-de-canard", "Magrets côté peau", "Magret, côté peau"],
  ["poulet-roti", "Repos du poulet", "Repos du poulet rôti"],
  ["crepes", "Repos de la pâte", "Repos de la pâte à crêpes"],
];

export const recipePresetSources = FROM_RECIPES.map(([slug, timer]) => ({ slug, timer }));

export function recipePresets(): TimerPreset[] {
  return FROM_RECIPES.flatMap(([slug, timerLabel, label]) => {
    const recipe = recipes.find((r) => r.slug === slug);
    const timer = recipe?.method.flatMap((m) => m.steps).find((s) => s.timer?.label === timerLabel)?.timer;
    if (!recipe || !timer) return [];
    return [{ label, minutes: timer.minutes, recipe: { title: recipe.title, href: `/recettes/${recipe.slug}` } }];
  });
}
