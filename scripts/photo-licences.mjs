#!/usr/bin/env node
/**
 * Counts the photos by licence and lists the ones under a « non commercial »
 * Creative Commons licence.
 *
 *   pnpm recipes:licences
 *
 * The site may use those only while it earns nothing (no advertising, no
 * affiliate links, nothing for sale). Before any of that changes, every photo
 * listed here has to be replaced.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), "content/recipes");
const counts = new Map();
const nonCommercial = [];

for (const slug of readdirSync(dir)) {
  const file = join(dir, slug, "index.ts");
  if (!existsSync(file)) continue;
  const source = readFileSync(file, "utf8");
  // Only the two credit objects are written `hero: { … }` / `detail: { … }`.
  for (const [, kind, body] of source.matchAll(/\b(hero|detail):\s*\{([^}]*)\}/g)) {
    if (!/photographer:/.test(body)) continue;
    const licence = body.match(/license:\s*"([^"]+)"/)?.[1];
    const from = body.match(/source:\s*"([^"]+)"/)?.[1] ?? "Pexels";
    const label = licence ?? `licence ${from}`;
    counts.set(label, (counts.get(label) ?? 0) + 1);
    if (licence && /-NC/i.test(licence))
      nonCommercial.push(`${slug} · ${kind === "hero" ? "principale" : "détail"} · ${licence}`);
  }
}

console.log("Photos par licence :");
for (const [label, n] of [...counts].sort((a, b) => b[1] - a[1])) console.log(`${String(n).padStart(5)}  ${label}`);
console.log(
  nonCommercial.length
    ? `\n${nonCommercial.length} photo(s) « non commercial », à remplacer avant toute publicité, affiliation ou vente :`
    : "\nAucune photo sous licence « non commercial ».",
);
for (const line of nonCommercial) console.log(`  - ${line}`);
