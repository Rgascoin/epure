import { formatNumber } from "./format";
import type { UnitKey } from "./types";

/**
 * Doses cited in the text of a step, a tip or an ingredient note.
 *
 * They are written between braces in the recipe file, so that they follow the
 * number of portions like the list of ingredients does:
 *
 *   « Ajoutez {80 g} de sucre aux {4 jaunes} »  → for twice the portions,
 *   « Ajoutez 160 g de sucre aux 8 jaunes ».
 *
 * `{=4 l}` is a measure that stays the same whatever the portions (a weight per
 * piece, the water of a rescue). A metric dose without braces is refused by
 * lib/recipe-rules.ts: whoever writes it has to choose.
 *
 * lib/define-recipe.ts removes the braces from `text`, `tip` and `note` (what
 * search engines, the Markdown twin and the films read) and keeps the marked
 * version beside them, for the page alone.
 */

const MARK = /\{(=?)([^{}]+)\}/g;

const WORDS: Record<string, number> = {
  un: 1,
  une: 1,
  deux: 2,
  trois: 3,
  quatre: 4,
  cinq: 5,
  six: 6,
  sept: 7,
  huit: 8,
  neuf: 9,
  dix: 10,
  douze: 12,
};

const NUMBER = `\\d+(?:[.,]\\d+)?|${Object.keys(WORDS).join("|")}`;
/** « 80 g », « 330 et 370 g », « deux brins », « 2 ». */
const DOSE = new RegExp(`^(${NUMBER})(?:( (?:à|et|ou) )(${NUMBER}))?(?:[ \\u00a0\\u202f](.+))?$`, "i");

const parse = (n: string) => WORDS[n.toLowerCase()] ?? parseFloat(n.replace(",", "."));

/** Same granularity as the list of ingredients (lib/format.ts). */
function stepOf(value: number, unit: string): number {
  if (/^(g|ml)$/.test(unit)) return value >= 100 ? 10 : value >= 30 ? 5 : 1;
  if (/^(kg|l|litres?)$/.test(unit)) return 0.05;
  if (/^(cas|cac|c\.|cuill|botte|branche|bouteille|sachet|boîte|pot)/.test(unit)) return 0.5;
  return 1;
}

/** Puts the counted words in the singular or the plural: « 1 jaune », « 2 belles crevettes ». */
function agree(words: string, many: boolean): string {
  let counted = true;
  return words
    .split(" ")
    .map((w) => {
      if (/^(à|de|en|d’.*|c\.|cas|cac|cl|ml|kg|g|l)$/.test(w)) counted = false;
      if (!counted || /^(puits|gros|bras|noix)$/.test(w)) return w;
      const one = w.replace(/^(morc|gât)eaux$/, "$1eau").replace(/s$/, "");
      return many ? (/eau$/.test(one) ? `${one}x` : `${one}s`) : one;
    })
    .join(" ");
}

function scaleOne(dose: string, factor: number): string {
  const m = DOSE.exec(dose);
  if (!m) return dose;
  let unit = m[4] ?? "";
  const values = [m[1], m[3]].filter((v) => v !== undefined).map(parse);
  const step = stepOf(values[0], unit);
  let scaled = values.map((v) => Math.max(step, Number((Math.round((v * factor) / step) * step).toFixed(3))));

  // 1 200 g → 1,2 kg, as in the list.
  const bigger = { g: ["kg", 1000], ml: ["l", 1000], cl: ["l", 100] } as const;
  const up = bigger[unit as keyof typeof bigger];
  if (up && scaled.every((v) => v >= up[1])) {
    scaled = scaled.map((v) => v / up[1]);
    unit = up[0];
  }
  const decimal: UnitKey | undefined = /^(kg|l|litres?)$/.test(unit) ? "l" : undefined;
  const numbers = scaled.map((v) => formatNumber(v, decimal)).join(m[2] ?? "");
  return unit ? `${numbers} ${agree(unit, scaled[scaled.length - 1] >= 2)}` : numbers;
}

/** The text without its braces, as written for the portions of the recipe. */
export const plainDoses = (text: string) => text.replace(MARK, "$2");

/** The text with its doses recalculated for `factor` times the portions. */
export const scaleDoses = (marked: string, factor: number) =>
  factor === 1
    ? plainDoses(marked)
    : marked
        .replace(MARK, (_, fixed: string, dose: string) => (fixed ? dose : scaleOne(dose, factor)))
        .replace(/\bles 1 (?=\p{L})/giu, "1 ");

/** What the braces hold, when it is not a dose that can be read. */
export const unreadableDoses = (marked: string) =>
  [...marked.matchAll(MARK)].filter((m) => !m[1] && !DOSE.test(m[2])).map((m) => m[2]);

const BARE =
  /(?<![\d.,×])\d+(?:[.,]\d+)?(?: (?:à|et|ou) \d+(?:[.,]\d+)?)?[ \u00a0\u202f](?:g|kg|ml|cl|l|litres?|cas|cac|c\. à (?:soupe|café)|cuill(?:ère|erée)s?(?: à (?:soupe|café))?)(?![\p{L}\d°])/gu;

/** Metric doses and spoons written without braces. */
export const unmarkedDoses = (marked: string) => marked.replace(MARK, "").match(BARE) ?? [];
