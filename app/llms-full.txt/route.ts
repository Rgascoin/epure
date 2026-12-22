import { allGuides, guidePath } from "@/lib/gestures";
import type { GestureGuide } from "@/lib/gestures/guide";
import { recipes } from "@/lib/recipes";
import { recipeToMarkdown } from "@/lib/markdown";
import { absoluteUrl, site } from "@/lib/site";

/** A « geste » of the tools section, in the same Markdown voice as the recipes. */
function guideToMarkdown(g: GestureGuide): string {
  return [
    `# ${g.title}`,
    "",
    `> ${g.summary}`,
    "",
    `- Adresse : ${absoluteUrl(guidePath(g))}`,
    `- Pour : ${g.supply}`,
    `- Durée : ${g.minutes} min · Niveau : ${g.level.toLowerCase()}`,
    `- Outils : ${g.tools.join(", ").toLowerCase()}`,
    "",
    "## Étapes",
    "",
    ...g.steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}${s.tip ? ` *Astuce : ${s.tip}*` : ""}`),
    "",
    "## Questions fréquentes",
    "",
    ...g.faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ].join("\n");
}

/** Every recipe, in full, in one Markdown document — the llms-full.txt convention. */
export function GET() {
  const body = [
    `# ${site.name} : toutes les recettes`,
    "",
    `> ${site.description}`,
    "",
    ...recipes.map((r) => recipeToMarkdown(r)),
    ...allGuides.map(guideToMarkdown),
  ].join("\n\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
