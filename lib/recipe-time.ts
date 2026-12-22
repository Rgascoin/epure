import type { Recipe } from "./types";
import { formatDuration } from "./format";

const COLD = /réfrigérateur|\bfrigo\b|\bau frais\b/i;

/** The step that waits the longest says where the dish rests. */
function restsCold(recipe: Recipe) {
  const waits = recipe.method.flatMap((part) => part.steps).filter((s) => s.timer);
  const longest = waits.sort((a, b) => b.timer!.minutes - a.timer!.minutes)[0];
  return Boolean(longest && COLD.test(`${longest.title} ${longest.text} ${longest.timer!.label}`));
}

/**
 * What a card announces. A tiramisu « 6 h 30 » puts people off, when it asks
 * for half an hour of work: a long rest is told apart, « 30 min + 6 h au frais ».
 */
export function cardTime(recipe: Recipe): string {
  const rest = recipe.times.rest ?? 0;
  const work = recipe.times.prep + recipe.times.cook;
  if (rest < 60 && rest <= work) return formatDuration(recipe.totalMinutes);
  return `${formatDuration(work)} + ${formatDuration(rest)} ${restsCold(recipe) ? "au frais" : "de repos"}`;
}
