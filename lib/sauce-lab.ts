import { SAUCE_LAB_PATH } from "./tools";
import type { Ingredient, IngredientGroup, LabAddition, LabBlend, LabDialStep, SauceLab } from "./types";

/**
 * The « labo des sauces » (/outils/sauces): pure logic, shared by the page,
 * its tests and the Markdown twins. It takes a sauce as its recipe declares it
 * (`lab` in content/recipes/<slug>/index.ts) and a choice (one dial position,
 * some additions), and says what sauce that makes: its name, its quantities,
 * what changes in the method.
 *
 * Nothing here knows the list of recipes: the lab runs in the browser, and
 * must not drag every recipe along.
 */

/** What the lab needs to know about a sauce. */
export interface LabSauce {
  slug: string;
  title: string;
  /** Address of the recipe. */
  path: string;
  servings: number;
  servingsLabel: { one: string; other: string };
  totalMinutes: number;
  difficulty: string;
  ingredients: IngredientGroup[];
  lab: SauceLab;
  /** Colours of the sauce, as on its recipe page. */
  theme: { accent: string; onAccent: string; ink: string; tint: string; deep: string };
  /** Dishes of the site it goes with. */
  dishes: { title: string; href: string; why: string }[];
}

export interface LabChoice {
  /** Id of the dial position. */
  dial: string;
  /** Ids of the additions switched on. */
  additions: string[];
}

export interface LabLine {
  ing: Ingredient;
  /** « changed »: the dial moved its quantity; « added »: it comes from an addition. */
  state: "same" | "changed" | "added";
}

export interface LabResult {
  /** Name of the sauce this makes. */
  name: string;
  /** Additions that are on but not part of that name (« Sauce Mornay » + moutarde). */
  extras: string[];
  /** False when the combination has no name of its own. */
  named: boolean;
  /** What the named combination is and goes with, when it has a text. */
  text?: string;
  step: LabDialStep;
  additions: LabAddition[];
  groups: { title?: string; lines: LabLine[] }[];
  /** Ingredients of the recipe that an addition replaces. */
  removed: string[];
  /** What to do differently from the recipe, in order. */
  changes: { label: string; text: string }[];
  cautions: string[];
}

export const baseStep = (lab: SauceLab): LabDialStep => lab.dial.steps.find((d) => d.base) ?? lab.dial.steps[0];

export const defaultChoice = (lab: SauceLab): LabChoice => ({ dial: baseStep(lab).id, additions: [] });

/** Additions that cannot be switched on with the ones already on. */
export function blockedAdditions(lab: SauceLab, on: string[]): Set<string> {
  const blocked = new Set<string>();
  for (const a of lab.additions) if (on.includes(a.id)) for (const x of a.excludes ?? []) blocked.add(x);
  return blocked;
}

/** A choice the lab can show: unknown ids dropped, exclusions respected (the first one wins). */
export function sanitizeChoice(lab: SauceLab, choice: Partial<LabChoice>): LabChoice {
  const dial = lab.dial.steps.some((d) => d.id === choice.dial) ? choice.dial! : baseStep(lab).id;
  const additions: string[] = [];
  for (const a of lab.additions) {
    if (!choice.additions?.includes(a.id)) continue;
    if (blockedAdditions(lab, additions).has(a.id)) continue;
    additions.push(a.id);
  }
  return { dial, additions };
}

/** The named combination that covers the most of what is switched on. */
function bestBlend(lab: SauceLab, on: string[]): LabBlend | undefined {
  return lab.blends
    .filter((b) => b.with.every((id) => on.includes(id)))
    .sort((a, b) => b.with.length - a.with.length)[0];
}

export function resolveLab(
  sauce: Pick<LabSauce, "title" | "ingredients" | "lab">,
  wanted: Partial<LabChoice>,
): LabResult {
  const { lab } = sauce;
  const choice = sanitizeChoice(lab, wanted);
  const step = lab.dial.steps.find((d) => d.id === choice.dial)!;
  const additions = lab.additions.filter((a) => choice.additions.includes(a.id));

  // Its name.
  let name = sauce.title;
  let extras: string[] = [];
  let named = true;
  let text: string | undefined;
  if (additions.length === 1) {
    name = additions[0].name;
  } else if (additions.length > 1) {
    const blend = bestBlend(lab, choice.additions);
    if (blend) {
      name = blend.name;
      text = blend.text;
      extras = additions.filter((a) => !blend.with.includes(a.id)).map((a) => a.label);
    } else {
      named = false;
      extras = additions.map((a) => a.label);
    }
  }

  // Its ingredients: the recipe's, moved by the dial, minus what is replaced, plus what is added.
  const removed = new Set(additions.flatMap((a) => a.replaces ?? []));
  const groups: LabResult["groups"] = sauce.ingredients
    .map((g) => ({
      title: g.title,
      lines: g.items
        .filter((ing) => !removed.has(ing.name))
        .map((ing): LabLine => {
          const qty = step.set?.[ing.name];
          return qty !== undefined && qty !== ing.qty
            ? { ing: { ...ing, qty }, state: "changed" }
            : { ing, state: "same" };
        }),
    }))
    .filter((g) => g.lines.length);
  if (additions.length)
    groups.push({
      title: "Ce qu’on ajoute",
      lines: additions.flatMap((a) => a.items.map((ing): LabLine => ({ ing, state: "added" }))),
    });

  const changes = [
    ...(step.base ? [] : [{ label: `${lab.dial.label} : ${step.label}`, text: step.effect }]),
    ...additions.map((a) => ({ label: a.label, text: a.how })),
  ];

  return {
    name,
    extras,
    named,
    text,
    step,
    additions,
    groups,
    removed: [...removed],
    changes,
    cautions: additions.flatMap((a) => (a.caution ? [a.caution] : [])),
  };
}

/** Every sauce the lab can name from this one: single additions first, then the blends. */
export function namedSauces(lab: SauceLab): { name: string; with: string[]; text: string }[] {
  return [
    ...lab.additions.map((a) => ({ name: a.name, with: [a.id], text: a.effect })),
    ...lab.blends.map((b) => ({ name: b.name, with: b.with, text: b.text })),
  ];
}

/* ------------------------------ address state ------------------------------ */

/** The lab opened on a sauce, a dial position and some additions. */
export function labHref(slug?: string, choice?: Partial<LabChoice>, servings?: number): string {
  const q = new URLSearchParams();
  if (slug) q.set("sauce", slug);
  if (choice?.dial) q.set("reglage", choice.dial);
  if (choice?.additions?.length) q.set("plus", choice.additions.join(","));
  if (servings) q.set("pour", String(servings));
  const s = q.toString();
  return s ? `${SAUCE_LAB_PATH}?${s}` : SAUCE_LAB_PATH;
}

export function readLabParams(q: URLSearchParams): { slug?: string; choice: Partial<LabChoice>; servings?: number } {
  const pour = Number(q.get("pour"));
  return {
    slug: q.get("sauce") ?? undefined,
    choice: {
      dial: q.get("reglage") ?? undefined,
      additions: (q.get("plus") ?? "").split(",").filter(Boolean),
    },
    servings: Number.isInteger(pour) && pour >= 1 && pour <= 24 ? pour : undefined,
  };
}
