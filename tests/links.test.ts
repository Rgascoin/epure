import { describe, expect, it } from "vitest";
import { mentionedBy, mentionsOf } from "@/lib/mentions";
import { getNeighbours, getRecipe, recipes } from "@/lib/recipes";
import { relatedRecipes } from "@/lib/related";

describe("liens entre recettes", () => {
  it("relie les recettes nommées dans les textes", () => {
    expect(mentionedBy(getRecipe("ratatouille")!)).toContain("tian-provencal");
    expect(mentionedBy(getRecipe("sauce-hollandaise")!)).toEqual(
      expect.arrayContaining(["financiers", "ile-flottante", "sauce-bearnaise"]),
    );
  });

  it("ne prend pas un geste ou un fromage pour une recette", () => {
    expect(mentionedBy(getRecipe("churros")!)).not.toContain("frites-maison");
    expect(mentionedBy(getRecipe("burger-maison")!)).not.toContain("raclette");
  });

  it("ne perd pas un mot, et ne relie jamais deux fois la même recette ni la page elle-même", () => {
    for (const r of recipes) {
      const linked = mentionedBy(r);
      expect(new Set(linked).size, r.slug).toBe(linked.length);
      expect(linked, r.slug).not.toContain(r.slug);
      for (const [text, pieces] of mentionsOf(r)) {
        const back = pieces.map((p) => (typeof p === "string" ? p : p.text)).join("");
        expect(back.replace(/\s/g, "")).toBe(text.replace(/\s/g, "").replaceAll("'", "’"));
      }
    }
  });

  it("aucune recette n’est oubliée : trois liens au moins depuis les autres fiches", () => {
    const links = new Map(recipes.map((r) => [r.slug, 0]));
    for (const r of recipes) {
      const to = [getNeighbours(r.slug).next.slug, ...mentionedBy(r), ...relatedRecipes(r.slug).map((x) => x.slug)];
      for (const slug of new Set(to)) links.set(slug, links.get(slug)! + 1);
    }
    expect([...links].filter(([, n]) => n < 3)).toEqual([]);
  });

  it("propose des recettes de la même catégorie, à de rares exceptions près", () => {
    const pairs = recipes.flatMap((r) => relatedRecipes(r.slug).map((x) => x.category === r.category));
    expect(pairs.filter(Boolean).length / pairs.length).toBeGreaterThan(0.85);
  });
});
