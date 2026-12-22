import type { Ingredient, IngredientGroup, Step } from "./types";
import { normalize } from "./search";

/** « jaunes d’œufs » → « jaune »: the word a step uses to speak of an ingredient. */
const COMPOUND = /^(pommes? de terre|noix de (?:muscade|saint-jacques|coco)|fromage blanc|petits? (?:pois|suisses?))/;
const singular = (w: string) => (w.length > 3 ? w.replace(/[sx]$/, "") : w);
const plain = (text: string) =>
  normalize(text)
    .split(/([^a-z0-9-]+)/)
    .map(singular)
    .join("");
const headOf = (i: Ingredient) => {
  const name = normalize(i.name);
  return plain(COMPOUND.exec(name)?.[0] ?? name.split(/[^a-z0-9-]+/)[0]);
};

/** Words that announce a share of the ingredient: the whole weight would mislead. */
const SHARE =
  /(?:un peu|une? (?:noix|noisette|pincee|filet|cuilleree?|louche|partie|poignee|trait)|quelque|moitie|tier|quart|reste|restant|autre|chaque)(?: [a-z]+)? (?:de |d |du |des |la |le |l )*$/;

/**
 * The ingredients a step puts to use, to show their weight under its title in
 * cooking mode. Prudent: an ingredient shows up once, at the first step that
 * names it, and only if no step cites a dose or a share of it (the text then
 * says how much goes in, and the total of the list would be wrong there).
 */
export function dosesByStep(steps: Array<Step & { section: string }>, groups: IngredientGroup[]): Ingredient[][] {
  const found: Ingredient[][] = steps.map(() => []);
  const all = groups.flatMap((g) => g.items.map((item) => ({ item, head: headOf(item) })));
  const texts = steps.map((s) => plain(`${s.title}. ${s.textDoses ?? s.text}`.replace(/\{=?([^{}]*)\}/g, " # $1 # ")));
  for (const { item, head } of all) {
    if (item.qty === undefined || head.length < 3) continue;
    // Two kinds of sugar, butter in the dough and in the filling: which one is it?
    if (all.filter((x) => x.head === head).length > 1) continue;
    const word = new RegExp(`(?<![a-z-])${head}(?![a-z-])`, "g");
    let first = -1;
    let split = false;
    texts.forEach((text, i) => {
      for (const m of text.matchAll(word)) {
        if (first < 0) first = i;
        const before = text.slice(Math.max(0, m.index - 40), m.index);
        const after = text.slice(m.index, m.index + 40);
        if (/#[^.;:]*$/.test(before) || /^[^.;:,]*\(?#/.test(after) || SHARE.test(before)) split = true;
      }
    });
    if (first >= 0 && !split) found[first].push(item);
  }
  return found;
}
