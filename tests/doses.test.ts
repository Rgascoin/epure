import { describe, expect, it } from "vitest";
import { allRecipes } from "@/content/recipes";
import { plainDoses, scaleDoses, unmarkedDoses, unreadableDoses } from "@/lib/doses";

describe("les doses citées dans les étapes", () => {
  it("suivent les portions", () => {
    const text = "Ajoutez {80 g} de sucre aux {4 jaunes} et {1 cuillère à soupe} d’eau.";
    expect(scaleDoses(text, 1)).toBe("Ajoutez 80 g de sucre aux 4 jaunes et 1 cuillère à soupe d’eau.");
    expect(scaleDoses(text, 2)).toBe("Ajoutez 160 g de sucre aux 8 jaunes et 2 cuillères à soupe d’eau.");
    expect(scaleDoses(text, 0.25)).toBe("Ajoutez 20 g de sucre aux 1 jaune et ½ cuillère à soupe d’eau.");
  });

  it("changent d’unité comme dans la liste, et lisent les nombres en lettres", () => {
    expect(scaleDoses("{600 g}", 2)).toBe("1,2 kg");
    expect(scaleDoses("{60 cl}", 2)).toBe("1,2 l");
    expect(scaleDoses("{1,2 l}", 1.5)).toBe("1,8 l");
    expect(scaleDoses("{deux brins} de thym", 2)).toBe("4 brins de thym");
    expect(scaleDoses("{4 morceaux}", 0.25)).toBe("1 morceau");
    expect(scaleDoses("{330 et 370 g}", 2)).toBe("660 et 740 g");
  });

  it("restent fixes quand elles sont marquées {=…}", () => {
    expect(scaleDoses("{4 boules} de {=125 g}", 2)).toBe("8 boules de 125 g");
    expect(plainDoses("{4 boules} de {=125 g}")).toBe("4 boules de 125 g");
  });

  it("sont signalées quand les accolades manquent", () => {
    expect(unmarkedDoses("Versez 20 cl d’eau à 180 °C, sur 3 cm.")).toEqual(["20 cl"]);
    expect(unmarkedDoses("Versez {20 cl} d’eau.")).toEqual([]);
    expect(unreadableDoses("{quelques grains}")).toEqual(["quelques grains"]);
  });

  it("le tiramisu pour 16 demande autant de sucre dans les étapes que dans la liste", () => {
    const steps = allRecipes.find((r) => r.slug === "tiramisu")!.method.flatMap((s) => s.steps);
    const text = steps.map((s) => scaleDoses(s.textDoses ?? s.text, 2)).join(" ");
    expect(text).toContain("160 g de sucre");
    expect(text).toContain("40 g de sucre restants");
  });

  it("aucune accolade n’arrive dans un texte affiché", () => {
    for (const r of allRecipes) {
      for (const s of [...r.method, ...(r.easy?.method ?? [])].flatMap((m) => m.steps))
        expect(`${s.text} ${s.tip ?? ""}`, r.slug).not.toMatch(/[{}]/);
      for (const i of [...r.ingredients, ...(r.easy?.ingredients ?? [])].flatMap((g) => g.items))
        expect(i.note ?? "", r.slug).not.toMatch(/[{}]/);
    }
  });
});
