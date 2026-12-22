#!/usr/bin/env node
/**
 * Writes a first draft of a film from the recipe: its scenes are guessed from
 * the titles and texts of the steps, its foods from the ingredients. What is
 * left to do is said in the file (« À REVOIR ») and at the end of the command.
 *
 *   pnpm film:new gratin-dauphinois
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const slug = process.argv[2];
const dir = join("content/recipes", slug ?? "");
if (!slug || !existsSync(join(dir, "index.ts"))) {
  console.error("Usage : pnpm film:new <recette>");
  process.exit(1);
}
const file = join(dir, "film.ts");
if (existsSync(file)) {
  console.error(`${file} existe déjà.`);
  process.exit(1);
}

/* The recipe and the catalogue are data: node (22) reads the values without building the site. */
const source = readFileSync(join(dir, "index.ts"), "utf8").replace(/^import .*$/gm, "");
const recipe = new Function("defineRecipe", "hero", "detail", source.replace("export default", "return"))((r) => r);
const catalogue = [
  ...readFileSync("lib/film/foods.ts", "utf8").matchAll(/^ {2}(?:"([^"]+)"|([\p{L}]+)): \{([^]*?)\n? ?\},?$/gmu),
].map((m) => ({
  name: m[1] ?? m[2],
  piece: /piece:/.test(m[3]),
  liquid: /liquid:/.test(m[3]),
  powder: /whole: "poudre"/.test(m[3]),
}));

const plain = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe");
/** The name of a food in a text, singular or plural: « pommes de terre » for « pomme de terre ». */
const mention = (name) =>
  new RegExp(
    `\\b${plain(name)
      .split(" ")
      .map((w) => (w.length > 2 ? `${w.replace(/s$/, "")}(?:s|x)?` : w))
      .join(" ")}\\b`,
  );
const ALIAS = {
  "pommes de terre": "pomme de terre",
  lardon: "lardons",
  "creme fraiche": "crème",
  emmental: "gruyère",
  "vin de savoie": "vin blanc",
  "blanc d": "œuf",
  "jaune d": "œuf",
};
const foodOf = (name) => {
  const n = plain(name);
  for (const [k, v] of Object.entries(ALIAS)) if (n.includes(k)) return catalogue.find((f) => f.name === v);
  return [...catalogue].sort((a, b) => b.name.length - a.name.length).find((f) => mention(f.name).test(n));
};

const UNITS = {
  g: "g",
  kg: "kg",
  ml: "ml",
  cl: "cl",
  l: "l",
  cas: "c. à soupe",
  cac: "c. à café",
  pincee: "pincée",
  sachet: "sachet",
  gousse: "gousse",
};
const items = recipe.ingredients.flatMap((g) => g.items);
const unknown = [];
const foods = new Map();
for (const i of items) {
  const f = foodOf(i.name);
  if (!f) unknown.push(i.name);
  else if (!foods.has(f.name)) foods.set(f.name, { f, i });
}
const quote = (s) => JSON.stringify(s);
const label = ({ i }) => {
  if (i.qty === undefined) return null;
  const big = i.unit === "g" && i.qty >= 1000;
  const n = String(big ? i.qty / 1000 : i.qty).replace(".", ",");
  const one = big ? "kg" : UNITS[i.unit];
  const unit = i.qty >= 2 && /^(gousse|pincée|sachet)$/.test(one ?? "") ? `${one}s` : one;
  const name = (!unit && i.qty > 1 ? (i.plural ?? i.name) : i.name).split(",")[0];
  const text = unit ? `${n} ${unit} ${/^[aeiouhéèêœ]/i.test(name) ? "d’" : "de "}${name}` : `${n} ${name}`;
  return text.length <= 38 ? text : null;
};

/* ------------------------------- the scenes ------------------------------- */
const steps = recipe.method.flatMap((p) => p.steps);
const oven = steps.some((s) => /four|enfourn/i.test(s.title + s.text));
const sweet = recipe.category === "Dessert" || /goûter/i.test(recipe.category);
const cake = sweet && oven && /moule|gâteau|cake|quatre/i.test(source);
const guess = (s) => {
  const t = plain(`${s.title} ${s.title} ${s.text}`);
  const title = plain(s.title);
  if (/enfourn|au four|gratiner|cuire le gateau/.test(title)) return "four";
  if (/repos|demoul|servir|refroid|dresser/.test(title)) return "service";
  if (/moule/.test(title) && cake) return "moule";
  if (/monter le plat|remplir le plat|garnir le plat|etages/.test(title)) return "plat";
  if (/epluch|tranch|couper|emincer|tailler/.test(title)) return "planche";
  if (/saladier|fouett|melang|incorpor|pate/.test(title) || (sweet && /saladier|fouet/.test(t))) return "saladier";
  if (/casserole|cocotte|ebullition|fremir|marmite|bouillir|eau froide/.test(t)) return "casserole";
  return "sauteuse";
};
const line = (s) => {
  const first = s.text.split(/(?<=[.:!?])\s/)[0].replace(/\s*\([^)]*\)/g, "");
  return first.length <= 90 ? first : `À REVOIR ${first.slice(0, 74).replace(/\s\S*$/, "")}`;
};
const inStep = (s) => [...foods.values()].filter(({ f }) => mention(f.name).test(plain(s.text)));
const seen = new Set();
const beats = (s, set) => {
  const out = [];
  for (const { f } of inStep(s)) {
    if (seen.has(f.name)) continue;
    if (f.liquid) out.push(`{ pour: ${quote(f.name)}, level: ${set === "saladier" ? 0.2 : 0.8} }`);
    else if (f.name === "sel" || f.name === "poivre") out.push(`{ sprinkle: ${quote(f.name)} }`);
    else if (f.piece || (f.powder && set === "saladier")) out.push(`{ add: ${quote(f.name)} }`);
    else continue;
    seen.add(f.name);
  }
  if (set === "saladier") out.push(`{ blend: "#f8e6ae"${s.timer ? ", cook: 1" : ""} }`);
  else out.push(`{ cook: 1${/remu|melang/.test(plain(s.text)) ? ", stir: 1.5" : ""} }`);
  return out;
};

const groups = [];
for (const s of steps) {
  const set = guess(s);
  const last = groups.at(-1);
  const vessel = ["sauteuse", "casserole", "saladier"].includes(set);
  if (last && vessel && last.set === set) last.steps.push(s);
  else if (last?.set === "service" && set === "service") continue;
  else groups.push({ set, steps: [s] });
}
const chapter = (s, extra = "") => `{ step: ${quote(s.title)}, line: ${quote(line(s))}${extra} }`;
const body = groups.map(({ set, steps }) => {
  const [s] = steps;
  if (["sauteuse", "casserole", "saladier"].includes(set))
    return `{ set: "${set}", chapters: [${steps.map((x) => chapter(x, `, do: [${beats(x, set).join(", ")}]`)).join(", ")}] }`;
  if (set === "planche") {
    const what = inStep(s).find(({ f }) => f.piece)?.f.name ?? "oignon";
    return `{ set: "planche", food: ${quote(what)}${/epluch|pel/.test(plain(s.title)) ? ", peel: true" : ""}, chapters: [${chapter(s)}] }`;
  }
  if (set === "service")
    return `{ set: "service", contents, chapters: [${chapter(s)}, { title: "À table", line: "À REVOIR" }] }`;
  if (set === "plat") return `{ set: "plat", prepare: ["beurre"], contents, chapters: [${chapter(s)}] }`;
  return `{ set: "${set}", contents, chapters: [${chapter(s)}] }`;
});
const bed = [...foods.values()]
  .filter(({ f }) => f.piece && !["beurre", "œuf", "ail", "persil"].includes(f.name))
  .slice(0, 3);
const contents = cake
  ? `{ cover: "gateau", colour: "#f8e6ae" }`
  : `{ under: [${bed.map(({ f }, i) => quote(`${f.name}*${i ? 40 : 78}`)).join(", ")}], cover: "gratin" }`;
const table = [...foods.values()]
  .filter(({ f }) => !["sel", "poivre", "eau"].includes(f.name))
  .slice(0, 8)
  .map((x) => {
    const text = label(x);
    const n =
      ["oignon", "œuf", "tomate", "carotte", "pomme", "citron"].includes(x.f.name) && x.i.qty > 1
        ? `, n: ${Math.min(4, x.i.qty)}`
        : "";
    return text ? `{ food: ${quote(x.f.name)}${n}, label: ${quote(text)} }` : quote(x.f.name);
  });
const uses = body.some((b) => b.includes("contents"));
writeFileSync(
  file,
  `import { defineFilm } from "@/lib/film/script";
${uses ? `\nconst contents = ${contents} as const;\n` : ""}
export default defineFilm({
  draft: true,
  scenes: [
    { set: "table",${oven ? ` dish: "${cake ? "moule" : "plat"}",` : ""} items: [${table.join(", ")}], chapters: [{ title: ${quote(recipe.title)}, line: "À REVOIR" }] },
    ${body.join(",\n    ")},
  ],
});
`,
);
const { execFileSync } = await import("node:child_process");
execFileSync("node", ["node_modules/prettier/bin/prettier.cjs", "--write", file], { stdio: "ignore" });
execFileSync("node", ["scripts/generate-recipe-index.mjs"], { stdio: "ignore" });
console.log(`${file} : ${groups.length + 1} scènes.`);
const todo = (readFileSync(file, "utf8").match(/À REVOIR/g) ?? []).length;
if (todo) console.log(`${todo} textes marqués « À REVOIR ».`);
if (unknown.length) console.log(`Sans équivalent dans lib/film/foods.ts : ${unknown.join(", ")}.`);
console.log(`Ensuite : pnpm film:check ${slug}, puis pnpm film:sheet ${slug}.`);
