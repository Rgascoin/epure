import { recipes } from "@/lib/recipes";
import { cardTime } from "@/lib/recipe-time";
import type { NotebookCard } from "@/lib/notebook";

/** What « Mon carnet » and « Vues récemment » need to draw a card: the browser only remembers slugs. */
export function GET() {
  const cards: Record<string, NotebookCard> = Object.fromEntries(
    recipes.map((r) => [
      r.slug,
      { title: r.title, category: r.category, time: cardTime(r), photo: r.hero.src, focus: r.theme.focus },
    ]),
  );
  return Response.json(cards, { headers: { "X-Robots-Tag": "noindex" } });
}
