import { describe, expect, it } from "vitest";
import { recipes } from "@/lib/recipes";
import {
  blockedAdditions,
  defaultChoice,
  labHref,
  namedSauces,
  readLabParams,
  resolveLab,
  sanitizeChoice,
} from "@/lib/sauce-lab";
import { dishesFor, labRecipes, pairingProblems, sauces, saucesFor, toLabSauce } from "@/lib/sauces";
import type { IngredientGroup, SauceLab } from "@/lib/types";

/* A small sauce, to test the lab's logic whatever the recipes say. */
const ingredients: IngredientGroup[] = [
  {
    items: [
      { qty: 30, unit: "g", name: "beurre" },
      { qty: 30, unit: "g", name: "farine" },
      { qty: 50, unit: "cl", name: "lait entier" },
      { name: "noix de muscade" },
    ],
  },
];
const lab: SauceLab = {
  makes: "environ 50 cl",
  dial: {
    label: "Épaisseur",
    steps: [
      { id: "legere", label: "légère", set: { beurre: 20, farine: 20 }, effect: "Plus fluide.", use: "lasagnes" },
      { id: "nappante", label: "nappante", base: true, effect: "Elle nappe la cuillère.", use: "gratins" },
    ],
  },
  additions: [
    {
      id: "fromage",
      label: "fromage râpé",
      name: "Béchamel au fromage",
      items: [{ qty: 80, unit: "g", name: "comté râpé" }],
      how: "Hors du feu.",
      effect: "Elle file.",
    },
    {
      id: "jaune",
      label: "jaune d’œuf",
      name: "Béchamel au jaune",
      items: [{ qty: 1, name: "jaune d’œuf" }],
      how: "Hors du feu.",
      effect: "Plus riche.",
    },
    {
      id: "lait-coco",
      label: "lait de coco",
      name: "Béchamel au coco",
      items: [{ qty: 50, unit: "cl", name: "lait de coco" }],
      replaces: ["lait entier"],
      how: "À la place du lait.",
      effect: "Sans lait.",
      excludes: ["fromage"],
    },
    {
      id: "moutarde",
      label: "moutarde",
      name: "Béchamel à la moutarde",
      items: [{ qty: 1, unit: "cas", name: "moutarde" }],
      how: "Hors du feu.",
      effect: "Plus vive.",
      caution: "Ne plus faire bouillir.",
    },
  ],
  blends: [{ with: ["fromage", "jaune"], name: "Sauce Mornay", text: "Pour les gratins." }],
};
lab.additions[0].excludes = ["lait-coco"];
const sauce = { title: "Béchamel", ingredients, lab };

describe("le labo des sauces", () => {
  it("part de la recette telle quelle", () => {
    const r = resolveLab(sauce, defaultChoice(lab));
    expect(r.name).toBe("Béchamel");
    expect(r.named).toBe(true);
    expect(r.changes).toEqual([]);
    expect(r.groups).toHaveLength(1);
    expect(r.groups[0].lines.every((l) => l.state === "same")).toBe(true);
  });

  it("applique le réglage aux quantités", () => {
    const r = resolveLab(sauce, { dial: "legere", additions: [] });
    const butter = r.groups[0].lines.find((l) => l.ing.name === "beurre")!;
    expect(butter).toMatchObject({ state: "changed", ing: { qty: 20 } });
    expect(r.groups[0].lines.find((l) => l.ing.name === "lait entier")!.state).toBe("same");
    expect(r.changes[0].label).toBe("Épaisseur : légère");
  });

  it("nomme un ajout seul, un mélange connu, et le reste honnêtement", () => {
    expect(resolveLab(sauce, { dial: "nappante", additions: ["fromage"] }).name).toBe("Béchamel au fromage");
    const mornay = resolveLab(sauce, { dial: "nappante", additions: ["jaune", "fromage"] });
    expect(mornay).toMatchObject({ name: "Sauce Mornay", named: true, extras: [], text: "Pour les gratins." });
    const more = resolveLab(sauce, { dial: "nappante", additions: ["fromage", "jaune", "moutarde"] });
    expect(more).toMatchObject({ name: "Sauce Mornay", extras: ["moutarde"] });
    const unnamed = resolveLab(sauce, { dial: "nappante", additions: ["jaune", "moutarde"] });
    expect(unnamed).toMatchObject({ name: "Béchamel", named: false, extras: ["jaune d’œuf", "moutarde"] });
  });

  it("ajoute, remplace et prévient", () => {
    const r = resolveLab(sauce, { dial: "nappante", additions: ["lait-coco", "moutarde"] });
    expect(r.removed).toEqual(["lait entier"]);
    expect(r.groups[0].lines.some((l) => l.ing.name === "lait entier")).toBe(false);
    expect(r.groups.at(-1)).toMatchObject({ title: "Ce qu’on ajoute" });
    expect(r.groups.at(-1)!.lines.map((l) => l.ing.name)).toEqual(["lait de coco", "moutarde"]);
    expect(r.cautions).toEqual(["Ne plus faire bouillir."]);
  });

  it("écarte les choix impossibles", () => {
    expect(sanitizeChoice(lab, { dial: "inconnu", additions: ["rien", "jaune"] })).toEqual({
      dial: "nappante",
      additions: ["jaune"],
    });
    // Two additions that exclude each other: the first one declared wins.
    expect(sanitizeChoice(lab, { additions: ["lait-coco", "fromage"] }).additions).toEqual(["fromage"]);
    expect([...blockedAdditions(lab, ["fromage"])]).toEqual(["lait-coco"]);
  });

  it("tient dans une adresse", () => {
    const href = labHref("bechamel", { dial: "legere", additions: ["fromage", "jaune"] }, 6);
    expect(href).toBe("/outils/sauces?sauce=bechamel&reglage=legere&plus=fromage%2Cjaune&pour=6");
    expect(readLabParams(new URLSearchParams(href.split("?")[1]))).toEqual({
      slug: "bechamel",
      choice: { dial: "legere", additions: ["fromage", "jaune"] },
      servings: 6,
    });
    expect(labHref()).toBe("/outils/sauces");
    expect(readLabParams(new URLSearchParams("pour=400")).servings).toBeUndefined();
  });

  it("liste les sauces qu’il sait nommer", () => {
    expect(namedSauces(lab).map((n) => n.name)).toEqual([
      "Béchamel au fromage",
      "Béchamel au jaune",
      "Béchamel au coco",
      "Béchamel à la moutarde",
      "Sauce Mornay",
    ]);
  });
});

describe("les sauces du carnet", () => {
  it("ne citent que des plats qui existent", () => {
    expect(pairingProblems()).toEqual([]);
  });

  it("se retrouvent sur leurs plats, la base du plat en premier", () => {
    for (const s of sauces)
      for (const { dish, pairing } of dishesFor(s)) {
        const found = saucesFor(dish.slug);
        expect(found.some((f) => f.sauce.slug === s.slug && f.pairing === pairing)).toBe(true);
        const roles = found.map((f) => f.pairing.role);
        expect(roles.lastIndexOf("base")).toBeLessThan(roles.includes("with") ? roles.indexOf("with") : roles.length);
      }
  });

  it("ne sont recommandées sur aucune sauce", () => {
    for (const s of sauces) expect(saucesFor(s.slug)).toEqual([]);
  });

  it.each(labRecipes.map((r) => [r.slug, r] as const))("%s : chaque combinaison du labo se résout", (_, recipe) => {
    const s = toLabSauce(recipe);
    const base = resolveLab(s, defaultChoice(s.lab));
    expect(base.name).toBe(recipe.title);
    for (const d of s.lab.dial.steps) {
      const r = resolveLab(s, { dial: d.id, additions: [] });
      // A dial position that is not the recipe changes at least one quantity or says what to do.
      if (!d.base) expect(r.changes).toHaveLength(1);
    }
    for (const n of namedSauces(s.lab)) {
      const r = resolveLab(s, { additions: n.with });
      expect(r.name, n.with.join("+")).toBe(n.name);
      expect(r.extras).toEqual([]);
    }
    // A sauce published in the lab is a published recipe.
    expect(recipes.some((r) => r.slug === recipe.slug)).toBe(true);
  });
});
