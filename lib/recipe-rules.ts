import { isTag } from "./tags";
import { unmarkedDoses, unreadableDoses } from "./doses";
import type { Recipe } from "./types";
import { licenceFamily } from "./licences";
import { namesAlcohol } from "./wine/names";

/**
 * Machine-checkable rules from docs/guide-redaction-recettes.md.
 *
 * - errors   → mandatory rules. `next build` refuses to ship, `pnpm recipes:check` fails.
 * - warnings → strong recommendations, printed by `pnpm recipes:check`.
 *
 * Everything that needs judgement (taste, accuracy, tone) is in the guide's
 * human checklist; this file only covers what a machine can verify reliably.
 */

export const BANNED_EXPRESSIONS = [
  "sublime",
  "incontournable",
  "le secret",
  "magique",
  "un régal",
  "explosion de saveurs",
  "en un rien de temps",
  // « plonger » et « découvrir » restent permis au sens culinaire
  // (plongez les pâtes, découvrez la cocotte) : seul l’emploi publicitaire est banni.
  "plongez au cœur",
  "plongez dans l’univers",
  "laissez-vous tenter",
  "découvrez notre",
  "découvrez nos",
  "découvrez la recette",
  "découvrez comment",
  "à découvrir",
  "le tour est joué",
  "à coup sûr",
  "ne se rate plus",
  "sans jargon",
  "tout simplement",
  "succomber",
  "réconfortant",
  "un véritable",
  "une véritable",
  "à tomber",
  "fondre de plaisir",
  "et voilà",
  "délicieusement",
  "irrésistible",
  "savoureux mélange",
];

const PAPER = "#F2EDE4";

/* ----------------------------- colour helpers ---------------------------- */

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.replace(/./g, (c) => c + c) : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrast(a: string, b: string): number {
  const [la, lb] = [luminance(a), luminance(b)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const NUMBER_WORDS: Record<string, number> = {
  une: 1,
  un: 1,
  deux: 2,
  trois: 3,
  quatre: 4,
  cinq: 5,
  six: 6,
  dix: 10,
  douze: 12,
  quinze: 15,
  vingt: 20,
  trente: 30,
};

/** Durations cited in a text, as [min, max] in minutes: "8 à 10 minutes" → [8, 10], "1 h 30" → [90, 90]. */
export function durationsIn(text: string): Array<[number, number]> {
  const num = (x: string) => NUMBER_WORDS[x.toLowerCase()] ?? parseFloat(x.replace(",", "."));
  const n = "(\\d+(?:[.,]\\d+)?|une?|deux|trois|quatre|cinq|six|dix|douze|quinze|vingt|trente)";
  const re = new RegExp(
    `${n}(?:\\s*(?:à|-|ou)\\s*${n})?\\s*(minutes?|min\\b|heures?|h\\b)(?:\\s*(\\d{1,2})\\b)?`,
    "gi",
  );
  const out: Array<[number, number]> = [];
  for (const m of text.matchAll(re)) {
    const unit = /^h/i.test(m[3]) ? 60 : 1;
    const extra = m[4] ? parseInt(m[4], 10) : 0;
    const a = num(m[1]) * unit + extra;
    const b = (m[2] ? num(m[2]) : num(m[1])) * unit + extra;
    if (!Number.isNaN(a) && !Number.isNaN(b)) out.push([a, b]);
  }
  return out;
}

type Report = (cond: boolean, msg: string) => unknown;

/** Every dose of a step or a note is marked: it follows the portions, or says that it does not (lib/doses.ts). */
function checkDoses(text: string | undefined, where: string, err: Report) {
  if (!text) return;
  for (const dose of unmarkedDoses(text))
    err(false, `${where} : « ${dose} » sans accolades. {${dose}} suit les portions, {=${dose}} ne change jamais`);
  for (const dose of unreadableDoses(text)) err(false, `${where} : {${dose}} n’est pas une dose lisible`);
}

function checkIngredients(groups: Recipe["ingredients"], prefix: string, err: Report, warn: Report) {
  err(groups.length >= 1, `${prefix}ingredients : au moins un groupe`);
  const allItems = groups.flatMap((g) => g.items);
  err(allItems.length >= 3, `${prefix}ingredients : au moins 3 ingrédients`);
  if (groups.length > 1)
    err(
      groups.every((g) => !!g.title),
      `${prefix}ingredients : avec plusieurs groupes, chaque groupe a un titre`,
    );
  allItems.forEach((it) => {
    checkDoses(it.noteDoses ?? it.note, `${prefix}ingrédient « ${it.name} », note`, err);
    err(
      it.name.charAt(0) === it.name.charAt(0).toLowerCase(),
      `${prefix}ingrédient « ${it.name} » : commence par une minuscule`,
    );
    if (it.qty !== undefined) err(it.qty > 0, `${prefix}ingrédient « ${it.name} » : quantité > 0`);
    if (it.qty !== undefined && !it.unit && !it.fixed && it.qty > 0)
      warn(
        !!it.plural || it.qty <= 1 || /s$|x$/.test(it.name),
        `${prefix}ingrédient compté « ${it.name} » : ajoutez plural`,
      );
    // Minced meat is sold at 5, 15 or 20 % fat, and the choice changes the dish.
    if (/\b(bœuf|veau|porc|agneau|viande) haché/.test(it.name))
      warn(
        /%/.test(it.note ?? ""),
        `${prefix}ingrédient « ${it.name} » : précisez le taux de matières grasses dans note (ex. « 15 % de matières grasses »)`,
      );
  });
}

function checkMethod(method: Recipe["method"], prefix: string, min: number, max: number, err: Report, warn: Report) {
  const steps = method.flatMap((s) => s.steps);
  err(
    steps.length >= min && steps.length <= max,
    `${prefix}method : ${min} à ${max} étapes (actuel : ${steps.length})`,
  );
  if (method.length > 1)
    err(
      method.every((s) => s.steps.length >= 1),
      `${prefix}method : aucune section vide`,
    );
  steps.forEach((st, i) => {
    const where = `${prefix}étape ${i + 1}`;
    checkDoses(st.textDoses ?? st.text, where, err);
    checkDoses(st.tipDoses ?? st.tip, `${where}, astuce`, err);
    err(words(st.title) <= 5, `${where} : titre de 5 mots maximum (« ${st.title} »)`);
    err(words(st.text) <= 85, `${where} : 85 mots maximum (actuel : ${words(st.text)})`);
    if (st.timer) {
      err(st.timer.minutes > 0, `${where} : minuteur > 0`);
      err(st.timer.label.length <= 32, `${where} : libellé de minuteur de 32 caractères maximum`);
      const ranges = durationsIn(st.text);
      const m = st.timer.minutes;
      const sumMax = ranges.reduce((t, [, b]) => t + b, 0);
      const sumMin = ranges.reduce((t, [a]) => t + a, 0);
      err(
        ranges.some(([a, b]) => m >= a && m <= b) || (ranges.length > 1 && m >= sumMin && m <= sumMax),
        `${where} : le texte doit annoncer la durée du minuteur (${m} min)`,
      );
    } else {
      warn(
        durationsIn(st.text).every(([, b]) => b < 1),
        `${where} : une durée est citée sans minuteur`,
      );
    }
  });
}

/** Every human-readable string of a recipe, with its location for messages. */
function proseFields(r: Recipe): Array<[string, string]> {
  const out: Array<[string, string]> = [
    ["title", r.title],
    ["seoTitle", r.seoTitle],
    ["tagline", r.tagline],
    ["description", r.description],
    ["summary", r.summary],
    ...r.intro.map((p, i) => [`intro[${i}]`, p] as [string, string]),
    ...r.equipment.map((e, i) => [`equipment[${i}]`, e] as [string, string]),
    ...r.ingredients.flatMap((g, gi) => [
      ...(g.title ? [[`ingredients[${gi}].title`, g.title] as [string, string]] : []),
      ...g.items.flatMap((it, ii) => [
        [`ingredients[${gi}][${ii}].name`, it.name] as [string, string],
        ...(it.note ? [[`ingredients[${gi}][${ii}].note`, it.note] as [string, string]] : []),
      ]),
    ]),
    ...r.method.flatMap((sec, si) => [
      [`method[${si}].title`, sec.title] as [string, string],
      ...sec.steps.flatMap((st, i) => [
        [`step ${si}.${i} title`, st.title] as [string, string],
        [`step ${si}.${i} text`, st.text] as [string, string],
        ...(st.tip ? [[`step ${si}.${i} tip`, st.tip] as [string, string]] : []),
        ...(st.timer ? [[`step ${si}.${i} timer`, st.timer.label] as [string, string]] : []),
      ]),
    ]),
    ...r.science.flatMap((s, i) => [[`science[${i}]`, `${s.title} ${s.text}`] as [string, string]]),
    ...r.tips.map((t, i) => [`tips[${i}]`, t] as [string, string]),
    ...r.mistakes.map((t, i) => [`mistakes[${i}]`, t] as [string, string]),
    ...r.variations.map((v, i) => [`variations[${i}]`, `${v.title} ${v.text}`] as [string, string]),
    ["storage", r.storage],
    ...(r.pairing ? [["pairing", r.pairing] as [string, string]] : []),
    ...r.faq.flatMap((f, i) => [[`faq[${i}]`, `${f.q} ${f.a}`] as [string, string]]),
    ["annotations.hero", r.annotations.hero],
    ["annotations.detail", r.annotations.detail],
    ["images.heroAlt", r.images.heroAlt],
    ["images.detailAlt", r.images.detailAlt],
    ...(r.easy
      ? [
          ["easy.shortcut", r.easy.shortcut] as [string, string],
          ["easy.note", r.easy.note] as [string, string],
          ...r.easy.ingredients.flatMap((g, gi) => [
            ...(g.title ? [[`easy.ingredients[${gi}].title`, g.title] as [string, string]] : []),
            ...g.items.flatMap((it, ii) => [
              [`easy.ingredients[${gi}][${ii}].name`, it.name] as [string, string],
              ...(it.note ? [[`easy.ingredients[${gi}][${ii}].note`, it.note] as [string, string]] : []),
            ]),
          ]),
          ...r.easy.method.flatMap((sec, si) => [
            [`easy.method[${si}].title`, sec.title] as [string, string],
            ...sec.steps.flatMap((st, i) => [
              [`easy step ${si}.${i} title`, st.title] as [string, string],
              [`easy step ${si}.${i} text`, st.text] as [string, string],
              ...(st.tip ? [[`easy step ${si}.${i} tip`, st.tip] as [string, string]] : []),
              ...(st.timer ? [[`easy step ${si}.${i} timer`, st.timer.label] as [string, string]] : []),
            ]),
          ]),
        ]
      : []),
    ...(r.pairings ?? []).map((p, i) => [`pairings[${i}].why`, p.why] as [string, string]),
    ...(r.lab
      ? [
          ["lab.makes", r.lab.makes] as [string, string],
          ...r.lab.dial.steps.flatMap((d) => [
            [`lab.dial « ${d.id} » effect`, d.effect] as [string, string],
            [`lab.dial « ${d.id} » use`, d.use] as [string, string],
          ]),
          ...r.lab.additions.flatMap((a) => [
            [`lab.additions « ${a.id} » name`, a.name] as [string, string],
            [`lab.additions « ${a.id} » how`, a.how] as [string, string],
            [`lab.additions « ${a.id} » effect`, a.effect] as [string, string],
            ...(a.caution ? [[`lab.additions « ${a.id} » caution`, a.caution] as [string, string]] : []),
            ...a.items.flatMap((it) => [
              [`lab.additions « ${a.id} » ${it.name}`, it.name] as [string, string],
              ...(it.note ? [[`lab.additions « ${a.id} » ${it.name} note`, it.note] as [string, string]] : []),
            ]),
          ]),
          ...r.lab.blends.flatMap((b) => [
            [`lab.blends « ${b.name} » name`, b.name] as [string, string],
            [`lab.blends « ${b.name} » text`, b.text] as [string, string],
          ]),
        ]
      : []),
  ];
  return out;
}

/* --------------------------------- audit --------------------------------- */

export function auditRecipe(r: Recipe): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  const err = (cond: boolean, msg: string) => cond || errors.push(msg);
  const warn = (cond: boolean, msg: string) => cond || warnings.push(msg);

  /* Identity & SEO */
  err(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.slug), `slug "${r.slug}" : minuscules, chiffres et tirets uniquement`);
  err(r.title.length <= 60, `title trop long (${r.title.length} > 60)`);
  err(
    r.seoTitle.length >= 30 && r.seoTitle.length <= 60,
    `seoTitle : 30 à 60 caractères (actuel : ${r.seoTitle.length})`,
  );
  err(
    r.description.length >= 120 && r.description.length <= 160,
    `description : 120 à 160 caractères (actuel : ${r.description.length})`,
  );
  err(words(r.tagline) <= 7, `tagline : 7 mots maximum (actuel : ${words(r.tagline)})`);
  warn(
    !/^[^.]{1,30}\.\s[^.]{1,30}\.$/.test(r.tagline),
    "tagline en deux phrases courtes symétriques : effet slogan à éviter",
  );
  err(r.keywords.length >= 5 && r.keywords.length <= 12, `keywords : 5 à 12 requêtes (actuel : ${r.keywords.length})`);
  err(
    r.keywords.every((k) => k === k.toLowerCase()),
    "keywords : en minuscules, comme les gens les tapent",
  );

  /* Summary & intro */
  err(
    r.summary.length >= 150 && r.summary.length <= 480,
    `summary : 150 à 480 caractères (actuel : ${r.summary.length})`,
  );
  err(/\d/.test(r.summary), "summary : doit contenir des chiffres (quantités, temps, température)");
  err(
    new RegExp(`\\b${r.servings}\\b`).test(r.summary),
    `summary : doit rappeler le nombre de portions (${r.servings})`,
  );
  err(r.intro.length >= 2 && r.intro.length <= 3, `intro : 2 ou 3 paragraphes (actuel : ${r.intro.length})`);
  r.intro.forEach((p, i) => err(words(p) <= 90, `intro[${i}] : 90 mots maximum (actuel : ${words(p)})`));

  /* Times & servings */
  err(r.servings >= 1 && Number.isInteger(r.servings), "servings : entier positif");
  err(r.times.prep > 0 && Number.isInteger(r.times.prep), "times.prep : minutes entières > 0");
  err(Number.isInteger(r.times.cook) && r.times.cook >= 0, "times.cook : minutes entières ≥ 0");

  /* Ingredients */
  checkIngredients(r.ingredients, "", err, warn);

  /* Method */
  checkMethod(r.method, "", 4, 14, err, warn);

  /* Version facile */
  if (r.easy) {
    const e = r.easy;
    err(e.shortcut.length > 0 && e.shortcut.length <= 60, "easy.shortcut : 1 à 60 caractères");
    err(
      e.shortcut.charAt(0) === e.shortcut.charAt(0).toLowerCase(),
      "easy.shortcut : commence par une minuscule (« pâte à pizza du commerce »)",
    );
    err(e.note.length >= 60 && e.note.length <= 320, `easy.note : 60 à 320 caractères (actuel : ${e.note.length})`);
    err(e.times.prep > 0 && Number.isInteger(e.times.prep), "easy.times.prep : minutes entières > 0");
    err(Number.isInteger(e.times.cook) && e.times.cook >= 0, "easy.times.cook : minutes entières ≥ 0");
    const easyTotal = e.times.prep + e.times.cook + (e.times.rest ?? 0);
    err(
      easyTotal < r.totalMinutes,
      `easy : doit être plus courte que la recette complète (${easyTotal} ≥ ${r.totalMinutes} min)`,
    );
    checkIngredients(e.ingredients, "easy.", err, warn);
    checkMethod(e.method, "easy.", 2, 10, err, warn);
  }

  /* Sauces: the dishes they go with, and what the lab can do with them */
  const isSauce = r.category === "Sauce";
  const isId = (id: string) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id);
  const lower = (t: string) => t.charAt(0) === t.charAt(0).toLowerCase();
  err(isSauce || !r.pairings, "pairings : réservé aux sauces (c’est la sauce qui déclare ses plats)");
  err(isSauce || !r.lab, "lab : réservé aux sauces");
  if (isSauce) warn((r.pairings ?? []).length >= 3, "pairings : une sauce cite au moins 3 plats du carnet");
  if (r.pairings) {
    const slugs = r.pairings.map((p) => p.slug);
    err(new Set(slugs).size === slugs.length, "pairings : un plat est cité deux fois");
    err(!slugs.includes(r.slug), "pairings : une sauce ne se cite pas elle-même");
    r.pairings.forEach((p) => {
      err(isId(p.slug), `pairings « ${p.slug} » : slug de recette attendu`);
      err(
        p.why.length >= 15 && p.why.length <= 90,
        `pairings « ${p.slug} » : why de 15 à 90 caractères (actuel : ${p.why.length})`,
      );
      err(
        lower(p.why) && !/[.!]$/.test(p.why.trim()),
        `pairings « ${p.slug} » : why commence par une minuscule et ne finit pas par un point (il suit le nom de la sauce)`,
      );
    });
  }
  if (r.lab) {
    const lab = r.lab;
    const names = new Set(r.ingredients.flatMap((g) => g.items.map((it) => it.name)));
    err(
      lab.makes.length >= 10 && lab.makes.length <= 80,
      `lab.makes : 10 à 80 caractères (actuel : ${lab.makes.length})`,
    );
    err(lower(lab.makes), "lab.makes : commence par une minuscule (« environ 50 cl… »)");
    err(lab.dial.label.length >= 3 && lab.dial.label.length <= 24, "lab.dial.label : 3 à 24 caractères");
    const steps = lab.dial.steps;
    err(steps.length >= 2 && steps.length <= 4, `lab.dial.steps : 2 à 4 positions (actuel : ${steps.length})`);
    err(
      steps.filter((d) => d.base).length === 1,
      "lab.dial.steps : exactement une position est la recette telle qu’elle est écrite (base: true)",
    );
    err(new Set(steps.map((d) => d.id)).size === steps.length, "lab.dial.steps : id en double");
    steps.forEach((d) => {
      const where = `lab.dial « ${d.id} »`;
      err(isId(d.id), `${where} : id en minuscules, chiffres et tirets`);
      err(
        d.label.length >= 2 && d.label.length <= 24 && lower(d.label),
        `${where} : label de 2 à 24 caractères, en minuscules`,
      );
      err(!(d.base && d.set && Object.keys(d.set).length), `${where} : la position de base ne change aucune quantité`);
      for (const [name, qty] of Object.entries(d.set ?? {})) {
        err(names.has(name), `${where} : « ${name} » n’est pas un ingrédient de la recette`);
        err(qty > 0, `${where} : quantité > 0 pour « ${name} »`);
      }
      err(
        d.effect.length >= 30 && d.effect.length <= 200,
        `${where} : effect de 30 à 200 caractères (actuel : ${d.effect.length})`,
      );
      err(
        d.use.length >= 10 && d.use.length <= 110,
        `${where} : use de 10 à 110 caractères (actuel : ${d.use.length})`,
      );
    });
    const adds = lab.additions;
    const ids = new Set(adds.map((a) => a.id));
    err(adds.length >= 3 && adds.length <= 7, `lab.additions : 3 à 7 ajouts (actuel : ${adds.length})`);
    err(ids.size === adds.length, "lab.additions : id en double");
    adds.forEach((a) => {
      const where = `lab.additions « ${a.id} »`;
      err(isId(a.id), `${where} : id en minuscules, chiffres et tirets`);
      err(
        a.label.length >= 2 && a.label.length <= 32 && lower(a.label),
        `${where} : label de 2 à 32 caractères, en minuscules`,
      );
      err(
        a.name.length >= 5 && a.name.length <= 48,
        `${where} : name de 5 à 48 caractères (actuel : ${a.name.length})`,
      );
      err(a.items.length >= 1, `${where} : au moins un ingrédient`);
      a.items.forEach((it) => {
        err(lower(it.name), `${where} : ingrédient « ${it.name} » en minuscules`);
        if (it.qty !== undefined) err(it.qty > 0, `${where} : quantité > 0 pour « ${it.name} »`);
      });
      for (const name of a.replaces ?? [])
        err(names.has(name), `${where} : replaces « ${name} » n’est pas un ingrédient de la recette`);
      for (const id of a.excludes ?? []) {
        err(ids.has(id) && id !== a.id, `${where} : excludes « ${id} » n’est pas un autre ajout`);
        err(
          adds.find((x) => x.id === id)?.excludes?.includes(a.id) ?? false,
          `${where} : l’exclusion de « ${id} » doit être déclarée des deux côtés`,
        );
      }
      err(
        a.how.length >= 20 && a.how.length <= 200,
        `${where} : how de 20 à 200 caractères (actuel : ${a.how.length})`,
      );
      err(
        a.effect.length >= 20 && a.effect.length <= 160,
        `${where} : effect de 20 à 160 caractères (actuel : ${a.effect.length})`,
      );
      if (a.caution) err(a.caution.length <= 160, `${where} : caution de 160 caractères au plus`);
    });
    const keys = lab.blends.map((b) => [...b.with].sort().join("+"));
    err(new Set(keys).size === keys.length, "lab.blends : deux mélanges ont les mêmes ajouts");
    lab.blends.forEach((b) => {
      const where = `lab.blends « ${b.name} »`;
      err(b.with.length >= 2 && new Set(b.with).size === b.with.length, `${where} : au moins deux ajouts différents`);
      for (const id of b.with) err(ids.has(id), `${where} : « ${id} » n’est pas un ajout`);
      err(
        !b.with.some((id) => adds.find((a) => a.id === id)?.excludes?.some((x) => b.with.includes(x))),
        `${where} : réunit deux ajouts qui s’excluent`,
      );
      err(b.name.length >= 5 && b.name.length <= 48, `${where} : name de 5 à 48 caractères`);
      err(
        b.text.length >= 40 && b.text.length <= 240,
        `${where} : text de 40 à 240 caractères (actuel : ${b.text.length})`,
      );
    });
  }

  /* Editorial blocks */
  err(r.science.length >= 2 && r.science.length <= 4, `science : 2 à 4 explications (actuel : ${r.science.length})`);
  err(r.tips.length >= 3 && r.tips.length <= 6, `tips : 3 à 6 (actuel : ${r.tips.length})`);
  err(r.mistakes.length >= 3 && r.mistakes.length <= 5, `mistakes : 3 à 5 (actuel : ${r.mistakes.length})`);
  err(r.variations.length >= 2 && r.variations.length <= 4, `variations : 2 à 4 (actuel : ${r.variations.length})`);
  err(r.faq.length >= 4 && r.faq.length <= 8, `faq : 4 à 8 questions (actuel : ${r.faq.length})`);
  r.faq.forEach((f, i) => {
    err(/\?$/.test(f.q.trim()), `faq[${i}] : la question finit par « ? »`);
    err(words(f.a) <= 75, `faq[${i}] : réponse de 75 mots maximum`);
  });
  // Children bake and eat these: « À boire avec » never suggests alcohol.
  err(
    r.category !== "Goûter" || !namesAlcohol(r.pairing ?? ""),
    "pairing : pas d’alcool dans « À boire avec » pour un goûter",
  );
  err(r.equipment.length >= 2, "equipment : au moins 2 ustensiles");
  r.equipment.forEach((e) =>
    err(e.charAt(0) === e.charAt(0).toLowerCase(), `ustensile « ${e} » : en minuscules (affichés en phrase)`),
  );
  err(r.season.length >= 1, "season : au moins une saison");
  for (const t of r.tags ?? []) err(isTag(t), `tags : « ${t} » n’est pas dans le vocabulaire (lib/tags.ts)`);
  err(new Set(r.tags ?? []).size === (r.tags ?? []).length, "tags : doublon");

  /* Nutrition */
  const n = r.nutrition;
  err(n.calories >= 50 && n.calories <= 1600, "nutrition.calories : valeur plausible (50–1600 kcal par portion)");
  const kcal = n.protein * 4 + n.carbs * 4 + n.fat * 9;
  warn(
    Math.abs(kcal - n.calories) / n.calories < 0.2,
    `nutrition : macros (${Math.round(kcal)} kcal) incohérentes avec calories (${n.calories})`,
  );
  err(n.saturatedFat <= n.fat && n.sugar <= n.carbs, "nutrition : saturés ≤ lipides et sucres ≤ glucides");

  /* Images */
  err(r.images.heroAlt.length >= 30 && r.images.heroAlt.length <= 140, "images.heroAlt : 30 à 140 caractères");
  err(r.images.detailAlt.length >= 20 && r.images.detailAlt.length <= 140, "images.detailAlt : 20 à 140 caractères");
  for (const k of ["hero", "detail"] as const) {
    err(
      /^https:\/\/(www\.)?pexels\.com\/photo\//.test(r.images.credits[k].url) ||
        /^https:\/\//.test(r.images.credits[k].url),
      `images.credits.${k}.url : URL de la page source`,
    );
    err(r.images.credits[k].photographer.length > 0, `images.credits.${k}.photographer : requis`);
    {
      const c = r.images.credits[k];
      const host = c.url.replace(/^https:\/\/(www\.)?/, "").split("/")[0];
      const expected = {
        "pexels.com": "Pexels",
        "unsplash.com": "Unsplash",
        "pixabay.com": "Pixabay",
        "commons.wikimedia.org": "Wikimedia Commons",
        "flickr.com": "Flickr",
      }[host];
      err(
        (c.source ?? "Pexels") === expected,
        `images.credits.${k}.source : « ${c.source ?? "Pexels"} » ne correspond pas à l’URL (${host})`,
      );
      if (c.source === "Wikimedia Commons" || c.source === "Flickr")
        err(Boolean(c.license), `images.credits.${k}.license : licence requise pour ${c.source}`);
      if (c.license) {
        const family = licenceFamily(c.license);
        err(
          family !== "nd",
          `images.credits.${k}.license : « ${c.license} » interdit les modifications, or chaque photo est recadrée`,
        );
        err(
          family !== "unknown",
          `images.credits.${k}.license : « ${c.license} » n’est pas reconnue (CC0, Public domain, CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA, avec la version : « CC BY-NC 2.0 »)`,
        );
      }
      warn(c.photographer !== "Pexels", `images.credits.${k}.photographer : nom du photographe à retrouver`);
    }
  }
  for (const k of ["hero", "detail"] as const) {
    const a = r.annotations[k];
    err(words(a) <= 7, `annotations.${k} : 7 mots maximum`);
    err(a.charAt(0) === a.charAt(0).toLowerCase(), `annotations.${k} : commence par une minuscule (note manuscrite)`);
  }

  /* Theme contrast (WCAG AA) */
  const t = r.theme;
  err(contrast(t.ink, PAPER) >= 4.5, `theme.ink sur papier : contraste ${contrast(t.ink, PAPER).toFixed(2)} < 4.5`);
  err(contrast(t.ink, t.tint) >= 4.5, `theme.ink sur tint : contraste ${contrast(t.ink, t.tint).toFixed(2)} < 4.5`);
  err(
    contrast(t.onAccent, t.accent) >= 4.5,
    `theme.onAccent sur accent : contraste ${contrast(t.onAccent, t.accent).toFixed(2)} < 4.5`,
  );
  err(
    contrast(PAPER, t.deep) >= 10,
    `theme.deep : trop clair pour du texte papier (${contrast(PAPER, t.deep).toFixed(2)} < 10)`,
  );

  /* Dates */
  err(
    /^\d{4}-\d{2}-\d{2}$/.test(r.datePublished) && /^\d{4}-\d{2}-\d{2}$/.test(r.dateModified),
    "dates au format AAAA-MM-JJ",
  );
  err(r.dateModified >= r.datePublished, "dateModified postérieure ou égale à datePublished");
  {
    // A day of tolerance for time zones (builds run in UTC, writers in Paris).
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    err(r.dateModified <= tomorrow, `dateModified dans le futur (${r.dateModified})`);
  }

  /* Typography & voice, on every human-readable string */
  for (const [where, text] of proseFields(r)) {
    err(!text.includes("—"), `${where} : tiret cadratin « — » interdit`);
    err(!/[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/.test(text), `${where} : apostrophe droite ' → ’`);
    err(!/"/.test(text), `${where} : guillemets droits " → « »`);
    err(!/\.\.\./.test(text), `${where} : « ... » → « … »`);
    const lower = text.toLowerCase();
    for (const banned of BANNED_EXPRESSIONS) err(!lower.includes(banned), `${where} : expression bannie « ${banned} »`);
    warn(!/\boeuf|\bboeuf|\bcoeur|\bsoeur/i.test(text), `${where} : écrire œ (œuf, bœuf, cœur)`);
  }

  return { errors, warnings };
}
