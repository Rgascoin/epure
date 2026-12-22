import { describe, expect, it } from "vitest";
import { categoryOf, recipes } from "@/lib/recipes";
import { dietsOf, recipeIndex, searchRecipes, type Searchable } from "@/lib/search";

const items: Searchable[] = recipes.map((r) => ({
  slug: r.slug,
  title: r.title,
  index: recipeIndex(r, categoryOf(r).label),
  minutes: r.totalMinutes,
  diets: dietsOf(r),
}));
const find = (q: string) => searchRecipes(items, q);
const slugs = (q: string) => find(q).hits.map((r) => r.slug);

describe("la recherche", () => {
  it("compare des mots entiers", () => {
    expect(slugs("poire")[0]).toMatch(/poire|bourdaloue/);
    expect(slugs("poire").join()).not.toMatch(/poireau/);
    expect(slugs("pois").length).toBeLessThan(20);
    expect(slugs("noix").length).toBeLessThan(25);
    expect(slugs("pomme").slice(0, 3).join()).not.toMatch(/pommes-de-terre|frites|raclette/);
    expect(slugs("pommes de terre")).toContain("frites-maison");
  });

  it("complète un mot en cours de frappe", () => {
    expect(slugs("tirami")).toContain("tiramisu");
    expect(slugs("choco").length).toBeGreaterThan(5);
  });

  it("lit les régimes", () => {
    const vegetarian = items.filter((i) => i.diets.includes("vegetarian")).length;
    const glutenFree = items.filter((i) => i.diets.includes("glutenFree")).length;
    expect(slugs("végétarien")).toHaveLength(vegetarian);
    expect(slugs("sans gluten")).toHaveLength(glutenFree);
    expect(slugs("dessert sans gluten")).toContain("creme-brulee");
  });

  it("lit les durées, de la plus courte à la plus longue", () => {
    const hits = find("30 minutes").hits;
    expect(hits.length).toBeGreaterThan(3);
    expect(hits.every((r) => r.minutes <= 30)).toBe(true);
  });

  it("« sans œuf » écarte les plats aux œufs", () => {
    const list = slugs("sans œuf");
    expect(list.length).toBeGreaterThan(10);
    for (const bad of ["quiche-lorraine", "mayonnaise", "tiramisu", "spaghetti-carbonara", "crepes", "aioli"])
      expect(list).not.toContain(bad);
  });

  it("propose une orthographe proche", () => {
    expect(find("tiramissu")).toMatchObject({ kind: "spelling", corrected: "tiramisu" });
    expect(find("bœuf bourgignon").hits[0].slug).toBe("boeuf-bourguignon");
    expect(find("bœuf bourgignon").corrected).toBe("bœuf bourguignon");
  });

  it("montre ce qui s’approche le plus quand rien n’a tout", () => {
    const r = find("poulet courgette chocolat");
    expect(r.kind).toBe("some");
    expect(r.hits.length).toBeGreaterThan(0);
  });

  it("ne trouve rien quand il n’y a rien", () => {
    expect(find("xyzxyz").hits).toHaveLength(0);
  });
});
