import { describe, expect, it } from "vitest";
import { getRecipe } from "@/lib/recipes";
import { spoken } from "@/lib/speech";
import { dosesByStep } from "@/lib/step-doses";

const doses = (slug: string) => {
  const r = getRecipe(slug)!;
  const steps = r.method.flatMap((m) => m.steps.map((s) => ({ ...s, section: m.title })));
  return dosesByStep(steps, r.ingredients).map((list) => list.map((i) => i.name));
};

describe("doses d’une étape, en mode cuisine", () => {
  it("donne le poids d’un ingrédient à l’étape qui le met en œuvre", () => {
    expect(doses("tartiflette")[1]).toEqual(["lardons fumés"]);
    expect(doses("hachis-parmentier")[2]).toContain("bœuf haché");
  });

  it("ne donne jamais deux fois le même ingrédient", () => {
    for (const slug of ["tartiflette", "boeuf-bourguignon", "pain-d-epices", "tiramisu"]) {
      const all = doses(slug).flat();
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it("se tait quand le texte répartit l’ingrédient entre deux étapes", () => {
    // « Ajoutez 80 g de sucre », puis « les 20 g de sucre restants ».
    expect(doses("tiramisu").flat()).not.toContain("sucre");
  });
});

describe("lecture à voix haute", () => {
  it("dit les unités en entier", () => {
    expect(spoken("Versez 80 g de sucre à 180 °C, 1 h, avec 2 c. à s. d’eau")).toBe(
      "Versez 80 grammes de sucre à 180 degrés, 1 heure, avec 2 cuillère à soupe d’eau",
    );
    expect(spoken("15 cl de lait")).toBe("15 centilitres de lait");
  });
});
