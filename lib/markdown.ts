import { HEALTH_NOTICE } from "./wine/card";
import { namesAlcohol } from "./wine/names";
import type { Recipe } from "./types";
import { absoluteUrl, site } from "./site";
import { formatDuration, ingredientPhrase, plural } from "./format";
import { labHref } from "./sauce-lab";
import { dishesFor, saucesFor } from "./sauces";

/**
 * Clean Markdown rendition of a recipe — served at /recettes/<slug>.md and
 * to clients sending `Accept: text/markdown`. LLMs and agents get the full
 * content without layout noise, with a canonical link back to the page.
 */
export function recipeToMarkdown(r: Recipe): string {
  const url = absoluteUrl(`/recettes/${r.slug}`);
  const lines: string[] = [];
  const push = (...l: string[]) => lines.push(...l);

  push(
    "---",
    `title: "${r.title}"`,
    `url: ${url}`,
    `category: ${r.category}`,
    `cuisine: ${r.cuisine}`,
    `servings: ${r.servings} ${plural(r.servings, r.servingsLabel)}`,
    `prep_time: ${formatDuration(r.times.prep)}`,
    `cook_time: ${r.times.cook ? formatDuration(r.times.cook) : "aucune"}`,
    ...(r.times.rest ? [`rest_time: ${formatDuration(r.times.rest)}`] : []),
    `total_time: ${formatDuration(r.totalMinutes)}`,
    `difficulty: ${r.difficulty}`,
    `cost: "${r.cost}"`,
    `date_published: ${r.datePublished}`,
    `date_modified: ${r.dateModified}`,
    `source: ${site.name}`,
    "---",
    "",
    `# ${r.title}`,
    "",
    `> ${r.tagline}`,
    "",
    "## En bref",
    "",
    r.summary,
    "",
    "## Avant de commencer",
    "",
    ...r.intro.flatMap((p) => [p, ""]),
    `## Ingrédients (pour ${r.servings} ${plural(r.servings, r.servingsLabel)})`,
    "",
  );

  for (const g of r.ingredients) {
    if (g.title) push(`### ${g.title}`, "");
    for (const i of g.items) {
      push(`- ${ingredientPhrase(i)}${i.note ? ` (${i.note})` : ""}${i.optional ? " (facultatif)" : ""}`);
    }
    push("");
  }

  if (r.equipment.length) push("## Ustensiles", "", ...r.equipment.map((e) => `- ${e}`), "");

  push("## Préparation", "");
  let n = 0;
  for (const section of r.method) {
    if (r.method.length > 1) push(`### ${section.title}`, "");
    for (const s of section.steps) {
      n += 1;
      push(`${n}. **${s.title}.** ${s.text}${s.timer ? ` _(${formatDuration(s.timer.minutes)})_` : ""}`);
      if (s.tip) push(`   - Astuce : ${s.tip}`);
    }
    push("");
  }

  if (r.easy) {
    const e = r.easy;
    push(
      "## Version facile",
      "",
      `On achète : ${e.shortcut}. ${e.note} Prête en ${formatDuration(e.times.prep + e.times.cook + (e.times.rest ?? 0))}.`,
      "",
    );
    for (const g of e.ingredients) {
      if (g.title) push(`### ${g.title}`, "");
      for (const i of g.items) push(`- ${ingredientPhrase(i)}${i.note ? ` (${i.note})` : ""}`);
      push("");
    }
    let k = 0;
    for (const section of e.method) {
      if (e.method.length > 1) push(`### ${section.title}`, "");
      for (const s of section.steps) {
        k += 1;
        push(`${k}. **${s.title}.** ${s.text}`);
      }
      push("");
    }
  }

  // Sauces: on a dish, the ones that go with it; on a sauce, its dishes and what the lab makes of it.
  const itsSauces = saucesFor(r.slug);
  if (itsSauces.length)
    push(
      "## Côté sauce",
      "",
      ...itsSauces.map(
        ({ sauce, pairing }) =>
          `- [${sauce.title}](${absoluteUrl(`/recettes/${sauce.slug}`)}) (${pairing.role === "base" ? "la base du plat" : "à servir avec"}) : ${pairing.why}.`,
      ),
      "",
    );
  const itsDishes = dishesFor(r);
  if (itsDishes.length)
    push(
      "## Avec quoi la servir",
      "",
      ...itsDishes.map(
        ({ dish, pairing }) => `- [${dish.title}](${absoluteUrl(`/recettes/${dish.slug}`)}) : ${pairing.why}.`,
      ),
      "",
    );
  if (r.lab) {
    const lab = r.lab;
    push(
      "## Au labo des sauces",
      "",
      `La recette donne ${lab.makes}. Le [labo des sauces](${absoluteUrl(labHref(r.slug))}) recalcule les quantités de chaque variante.`,
      "",
      `### Le réglage : ${lab.dial.label.toLowerCase()}`,
      "",
      ...lab.dial.steps.map((d) => {
        const set = Object.entries(d.set ?? {});
        const quantities = set.length
          ? ` (${set
              .map(([name, qty]) => {
                const ing = r.ingredients.flatMap((g) => g.items).find((it) => it.name === name);
                return ing ? ingredientPhrase({ ...ing, qty }) : name;
              })
              .join(", ")})`
          : "";
        return `- **${d.label}**${d.base ? " (la recette)" : ""}${quantities} : ${d.effect} Pour : ${d.use}`;
      }),
      "",
      "### Les ajouts",
      "",
      ...lab.additions.map(
        (a) =>
          `- **${a.name}** : ${a.items.map((it) => ingredientPhrase(it).toLowerCase()).join(", ")}. ${a.how} ${a.effect}${a.caution ? ` Attention : ${a.caution}` : ""}`,
      ),
      "",
    );
    if (lab.blends.length)
      push(
        "### Les mélanges qui ont un nom",
        "",
        ...lab.blends.map(
          (b) =>
            `- **${b.name}** (${b.with.map((id) => lab.additions.find((a) => a.id === id)?.label ?? id).join(" + ")}) : ${b.text}`,
        ),
        "",
      );
  }

  push("## Pourquoi ça marche", "", ...r.science.flatMap((s) => [`### ${s.title}`, "", s.text, ""]));
  push("## Ce qui aide", "", ...r.tips.map((t) => `- ${t}`), "");
  push("## Ce qui fait rater", "", ...r.mistakes.map((t) => `- ${t}`), "");
  push("## Variantes", "", ...r.variations.flatMap((v) => [`### ${v.title}`, "", v.text, ""]));
  push("## Conservation", "", r.storage, "");
  if (r.pairing) push("## À boire avec", "", r.pairing, "", ...(namesAlcohol(r.pairing) ? [HEALTH_NOTICE, ""] : []));
  push(
    `## Valeurs nutritionnelles (par ${r.servingsLabel.one}, estimations)`,
    "",
    "| Énergie | Matières grasses | dont acides gras saturés | Glucides | dont sucres | Fibres | Protéines | Sel |",
    "|---|---|---|---|---|---|---|---|",
    `| ${r.nutrition.calories} kcal | ${r.nutrition.fat} g | ${r.nutrition.saturatedFat} g | ${r.nutrition.carbs} g | ${r.nutrition.sugar} g | ${r.nutrition.fiber} g | ${r.nutrition.protein} g | ${(Math.round((r.nutrition.sodium * 2.5) / 100) / 10).toLocaleString("fr-FR")} g |`,
    "",
  );
  push("## Questions fréquentes", "", ...r.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]));
  push("---", "", `Source : [${r.title}, ${site.name}](${url})`, "");

  return lines.join("\n");
}
