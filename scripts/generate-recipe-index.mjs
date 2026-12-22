#!/usr/bin/env node
/**
 * Regenerates content/recipes/index.ts from the folders in content/recipes.
 * Every folder containing an index.ts is a recipe. Runs before dev/build.
 *
 *   pnpm recipes:index                 every recipe, drafts included (dev, checks)
 *   pnpm recipes:index --skip-drafts   what ships (production build)
 *
 * A recipe with a `.draft` file in its folder is a draft: it is written and
 * checked like any other, but stays off the production site until the file
 * is deleted.
 */
import { readdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), "content/recipes");
const skipDrafts = process.argv.includes("--skip-drafts");
const folders = readdirSync(dir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, "index.ts")))
  .map((d) => d.name)
  .sort();
const drafts = folders.filter((s) => existsSync(join(dir, s, ".draft")));
const slugs = skipDrafts ? folders.filter((s) => !drafts.includes(s)) : folders;

const id = (slug) => slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^[0-9]/, "_$&");

const out = `// Généré par scripts/generate-recipe-index.mjs. Ne pas modifier à la main.
// Pour ajouter une recette : créez content/recipes/<slug>/index.ts (voir docs/guide-redaction-recettes.md).
${slugs.map((s) => `import ${id(s)} from "./${s}";`).join("\n")}

export const allRecipes = [${slugs.map(id).join(", ")}];

/** Drafts (folders with a .draft file) are left out of production builds. */
export const draftsIncluded = ${!skipDrafts};
`;

writeFileSync(join(dir, "index.ts"), out);
/*
 * The films (docs/films-3d.md): film.ts is the script, read in development and by
 * the exporter; film.json is what an export leaves, and what the site shows.
 */
const scripts = slugs.filter((s) => existsSync(join(dir, s, "film.ts")));
const isDraft = (s) => /^\s*draft: true/m.test(readFileSync(join(dir, s, "film.ts"), "utf8"));
const shown = scripts.filter((s) => existsSync(join(dir, s, "film.json")) && !(skipDrafts && isDraft(s)));
writeFileSync(
  join(dir, "films.ts"),
  `// Généré par scripts/generate-recipe-index.mjs. Ne pas modifier à la main.
import type { FilmScript } from "@/lib/film/script";
import type { FilmRecord } from "@/lib/film/record";
${shown.map((s) => `import ${id(s)} from "./${s}/film.json";`).join("\n")}

export const filmScripts: Record<string, () => Promise<FilmScript>> = {
${scripts.map((s) => `  "${s}": () => import("./${s}/film").then((m) => m.default),`).join("\n")}
};

export const filmRecords: Record<string, FilmRecord> = {
${shown.map((s) => `  "${s}": ${id(s)} as unknown as FilmRecord,`).join("\n")}
};
`,
);

const plural = drafts.length > 1 ? "s" : "";
const note = drafts.length ? ` (${drafts.length} brouillon${plural} ${skipDrafts ? `écarté${plural}` : "inclus"})` : "";
console.log(`content/recipes/index.ts : ${slugs.length} recettes${note}`);
