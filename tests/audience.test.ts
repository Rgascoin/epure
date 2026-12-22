import { describe, expect, it } from "vitest";
import { withoutQuery } from "@/lib/audience";

describe("mesure d’audience", () => {
  it("n’envoie jamais les mots cherchés", () => {
    const event = {
      type: "pageview" as const,
      url: "https://www.epure-cuisine.fr/recettes?q=chocolat&categorie=desserts",
    };
    expect(withoutQuery(event)).toEqual({ type: "pageview", url: "https://www.epure-cuisine.fr/recettes" });
  });

  it("garde l’adresse de la page telle quelle", () => {
    const url = "https://www.epure-cuisine.fr/recettes/tartiflette";
    expect(withoutQuery({ url }).url).toBe(url);
    expect(withoutQuery({ url: `${url}#cuisiner` }).url).toBe(url);
  });
});
