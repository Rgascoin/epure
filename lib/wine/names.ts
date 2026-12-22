import type { FamilySlug } from "./types";

/**
 * The wines the recipes name in « À boire avec », and the family each belongs
 * to. This is what lets the tool read the recipes instead of repeating them:
 * tests/wine.test.ts fails when a recipe names a wine that is missing here.
 */
export interface WineName {
  /** Display name, lowercase as French writes it (Champagne aside). */
  name: string;
  family: FamilySlug;
  region: string;
  /** How recipes write it, when not just `name`. Lowercase. */
  also?: string[];
}

const w = (name: string, family: FamilySlug, region: string, also?: string[]): WineName => ({
  name,
  family,
  region,
  also,
});

export const wineNames: WineName[] = [
  w("muscadet", "blanc-vif", "Loire"),
  w("sancerre", "blanc-vif", "Loire"),
  w("pouilly-fumé", "blanc-vif", "Loire"),
  w("touraine sauvignon", "blanc-vif", "Loire", ["sauvignon de loire", "touraine"]),
  w("chablis", "blanc-vif", "Bourgogne", ["petit chablis"]),
  w("bourgogne aligoté", "blanc-vif", "Bourgogne", ["aligoté"]),
  w("picpoul-de-pinet", "blanc-vif", "Languedoc", ["picpoul de pinet"]),
  w("apremont", "blanc-vif", "Savoie", ["blanc de savoie", "blanc sec de savoie", "du jura ou de savoie"]),
  w("chignin", "blanc-vif", "Savoie"),
  w("fendant", "blanc-vif", "Valais"),
  w("riesling", "blanc-vif", "Alsace"),
  w("sylvaner", "blanc-vif", "Alsace"),
  w("pinot blanc", "blanc-vif", "Alsace"),
  w("albariño", "blanc-vif", "Espagne"),
  w("soave", "blanc-vif", "Italie"),
  w("gavi", "blanc-vif", "Italie"),
  w("vermentino", "blanc-vif", "Italie"),
  w("frascati", "blanc-vif", "Italie"),

  w("mâcon", "blanc-ample", "Bourgogne", ["mâcon-villages", "mâcon blanc", "mâconnais"]),
  w("saint-véran", "blanc-ample", "Bourgogne"),
  w("bourgogne blanc", "blanc-ample", "Bourgogne"),
  w("roussette de Savoie", "blanc-ample", "Savoie", ["roussette"]),
  w("côtes-du-jura blanc", "blanc-ample", "Jura", ["blanc du jura", "blanc sec du jura", "savagnin"]),
  w("vouvray sec", "blanc-ample", "Loire", ["chenin de loire"]),
  w("jurançon sec", "blanc-ample", "Sud-Ouest"),
  w("costières-de-nîmes blanc", "blanc-ample", "Rhône"),

  w("gewurztraminer", "blanc-aromatique", "Alsace"),
  w("pinot gris", "blanc-aromatique", "Alsace"),

  w("côtes-de-provence rosé", "rose", "Provence", ["rosé de provence", "côtes-de-provence"]),
  w("bandol rosé", "rose", "Provence"),
  w("côtes-de-toul gris", "rose", "Lorraine", ["côtes de toul"]),

  w("beaujolais", "rouge-leger", "Beaujolais", ["beaujolais-villages"]),
  w("morgon", "rouge-leger", "Beaujolais"),
  w("fleurie", "rouge-leger", "Beaujolais"),
  w("gamay", "rouge-leger", "Beaujolais", ["gamay de touraine"]),
  w("saint-pourçain", "rouge-leger", "Loire"),
  w("côtes-d’auvergne", "rouge-leger", "Auvergne"),
  w("pinot noir d’Alsace", "rouge-leger", "Alsace"),
  w("valpolicella", "rouge-leger", "Italie"),
  w("bardolino", "rouge-leger", "Italie"),
  w("lambrusco sec", "rouge-leger", "Italie", ["lambrusco"]),

  w("bourgogne rouge", "rouge-souple", "Bourgogne", ["bourgogne pinot noir", "un bourgogne"]),
  w("hautes-côtes-de-nuits", "rouge-souple", "Bourgogne"),
  w("givry", "rouge-souple", "Bourgogne"),
  w("chinon", "rouge-souple", "Loire"),
  w("bourgueil", "rouge-souple", "Loire", ["saint-nicolas-de-bourgueil"]),
  w("saumur-champigny", "rouge-souple", "Loire"),
  w("côtes-du-rhône", "rouge-souple", "Rhône"),
  w("luberon", "rouge-souple", "Rhône", ["côtes-du-luberon"]),
  w("coteaux-d’aix-en-provence", "rouge-souple", "Provence"),
  w("marcillac", "rouge-souple", "Sud-Ouest"),
  w("bergerac", "rouge-souple", "Sud-Ouest"),
  w("chianti", "rouge-souple", "Italie"),
  w("sangiovese", "rouge-souple", "Italie", ["sangiovese di romagna", "rouge d’émilie-romagne"]),
  w("barbera", "rouge-souple", "Italie"),
  w("montepulciano d’abruzzo", "rouge-souple", "Italie"),

  w("madiran", "rouge-charpente", "Sud-Ouest"),
  w("cahors", "rouge-charpente", "Sud-Ouest"),
  w("irouléguy", "rouge-charpente", "Sud-Ouest", ["irouléguy rouge"]),
  w("minervois", "rouge-charpente", "Languedoc"),
  w("corbières", "rouge-charpente", "Languedoc"),
  w("crozes-hermitage", "rouge-charpente", "Rhône"),
  w("saint-joseph", "rouge-charpente", "Rhône"),
  w("cornas", "rouge-charpente", "Rhône"),
  w("pauillac", "rouge-charpente", "Bordeaux"),
  w("saint-julien", "rouge-charpente", "Bordeaux"),

  w("champagne", "bulles", "Champagne", ["champagne brut"]),
  w("crémant de Loire", "bulles", "Loire"),
  w("crémant d’Alsace", "bulles", "Alsace"),
  w("crémant de Bourgogne", "bulles", "Bourgogne"),

  w("sauternes", "moelleux", "Bordeaux"),
  w("jurançon", "moelleux", "Sud-Ouest", ["jurançon moelleux"]),
  w("coteaux-du-layon", "moelleux", "Loire"),
  w("clairette de Die", "moelleux", "Rhône"),
  w("moscato d’Asti", "moelleux", "Italie"),

  w("banyuls", "doux-naturel", "Roussillon"),
  w("maury", "doux-naturel", "Roussillon"),
  w("muscat de Rivesaltes", "doux-naturel", "Roussillon", ["muscat doux", "un muscat"]),
  w("muscat de Beaumes-de-Venise", "doux-naturel", "Rhône"),
  w("porto tawny", "doux-naturel", "Portugal"),
];

/** Words that name a family without naming a wine. */
const kinds: Array<[RegExp, FamilySlug]> = [
  [/blanc(?: italien)? sec et (?:vif|simple)/, "blanc-vif"],
  [/blanc sec et (?:rond|ample)/, "blanc-ample"],
  [/rosé/, "rose"],
  [/rouge (?:italien )?(?:simple|léger)/, "rouge-leger"],
  [/rouge souple/, "rouge-souple"],
  [/rouge charpenté/, "rouge-charpente"],
  [/liquoreux/, "moelleux"],
  [/vins? doux naturels?/, "doux-naturel"],
];

const forms = wineNames
  .flatMap((wine) => [wine.name.toLowerCase(), ...(wine.also ?? [])].map((form) => ({ form, wine })))
  .sort((a, b) => b.form.length - a.form.length);

const letter = /[a-zà-öø-ÿœ]/;

/** The wines a « À boire avec » text names, in the order it names them. */
export function winesIn(text: string): WineName[] {
  let rest = text.toLowerCase().replaceAll("'", "’");
  const found: Array<{ at: number; wine: WineName }> = [];
  for (const { form, wine } of forms) {
    for (let at = rest.indexOf(form); at >= 0; at = rest.indexOf(form, at + 1)) {
      const before = rest[at - 1] ?? " ";
      const after = rest[at + form.length] ?? " ";
      // Whole words only (a plural « s » aside), and never twice the same letters.
      if (letter.test(before) || (letter.test(after) && after !== "s") || (after === "-" && !form.includes(" ")))
        continue;
      found.push({ at, wine });
      rest = rest.slice(0, at) + "·".repeat(form.length) + rest.slice(at + form.length);
    }
  }
  return [...new Set(found.sort((a, b) => a.at - b.at).map((f) => f.wine))];
}

const alcohol =
  /(?<![a-zà-öø-ÿœ])(?:vins?|bières?|cidres?|pommeau|poiré|kir|rhum|porto|calvados|armagnac|cognac|liqueur|liquoreux|saké|sangria)(?![a-zà-öø-ÿœ])/i;

/** Does a text suggest a drink with alcohol? Then the health notice goes with it. */
export const namesAlcohol = (text: string) => alcohol.test(text) || familiesIn(text).length > 0;

/** The families a « À boire avec » text points to: by the wines it names, then by its own words. */
export function familiesIn(text: string): FamilySlug[] {
  const lower = text.toLowerCase();
  const named = winesIn(text).map((x) => x.family);
  return [...new Set([...named, ...kinds.filter(([re]) => re.test(lower)).map(([, f]) => f)])];
}
