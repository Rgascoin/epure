import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { GET as llms } from "@/app/llms.txt/route";
import { recipes } from "@/lib/recipes";
import { absoluteUrl, shownTitle } from "@/lib/site";
import { tools } from "@/lib/tools";
import { allDishWines, mentions } from "@/lib/wine";
import { dishPathOf, familyPathOf, HEALTH_NOTICE } from "@/lib/wine/card";
import { wineDishes } from "@/lib/wine/dishes";
import { applyTweaks, match, matches, readWineParams, wineHref } from "@/lib/wine/engine";
import { families } from "@/lib/wine/families";
import { familiesIn, namesAlcohol, winesIn, wineNames } from "@/lib/wine/names";

describe("l’accordeur de vins", () => {
  it("est déclaré, et toutes ses pages sont dans le plan du site", async () => {
    const urls = new Set(sitemap().map((e) => e.url));
    expect(tools.some((t) => t.slug === "vins")).toBe(true);
    for (const d of wineDishes) expect(urls.has(absoluteUrl(dishPathOf(d.slug))), d.slug).toBe(true);
    for (const f of families) expect(urls.has(absoluteUrl(familyPathOf(f.slug))), f.slug).toBe(true);
    expect(await llms().text()).toContain("/outils/vins");
  });
});

/*
 * Loi Évin (docs/accordeur-de-vins.md, section 4): these texts inform about
 * taste. They never invite to drink, praise, celebrate, or sell.
 */
describe("la retenue sur l’alcool", () => {
  const banned =
    /(?<![a-zà-öø-ÿœ])(?:f[êe]te|festi|convivi|trinqu|santé !|ivre|soirée|apéro|apéritif|entre amis|séduc|plaisir|savour|dégust|déguste|irrésist|sublime|exception|meilleur|incontourn|à boire|verre suffit|petit verre|buvez|profitez|offr(?:ez|ir)|achet|acheter|prix|promo|euros?|domaine|château|bienfait|digest|détend|réchauff|euphor)|€/i;
  const texts: Array<[string, string]> = [
    ...["dishes", "families", "engine", "content"].map(
      (f) => [f, readFileSync(join(process.cwd(), `lib/wine/${f}.ts`), "utf8")] as [string, string],
    ),
    ["outil", JSON.stringify(tools.find((t) => t.slug === "vins"))],
  ];
  it.each(texts)("%s : aucun mot qui invite, vante ou vend", (_, text) => {
    // Comments quote the recipes' « À boire avec »; readers never see them.
    const shown = text.replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*/g, "");
    expect(shown.match(banned)?.[0]).toBeUndefined();
  });
  it("chaque page porte le message sanitaire et une boisson sans alcool", () => {
    expect(HEALTH_NOTICE).toBe("L’abus d’alcool est dangereux pour la santé, à consommer avec modération.");
    for (const page of ["page.tsx", "avec/[plat]/page.tsx", "familles/[famille]/page.tsx"])
      expect(readFileSync(join(process.cwd(), "app/outils/vins", page), "utf8"), page).toContain("<Moderation");
    for (const x of [...wineDishes, ...families]) {
      expect(x.zero.name.length).toBeGreaterThan(5);
      expect(namesAlcohol(x.zero.name), x.zero.name).toBe(false);
    }
  });
  it("aucun goûter n’est relié à un vin", () => {
    const snacks = new Set(recipes.filter((r) => r.category === "Goûter").map((r) => r.slug));
    expect(snacks.size).toBeGreaterThan(20);
    for (const m of [...mentions(), ...wineDishes]) expect(snacks.has(m.slug), m.slug).toBe(false);
  });
  it("reconnaît une boisson alcoolisée dans le conseil d’une recette", () => {
    expect(namesAlcohol("Un cidre brut ou un café.")).toBe(true);
    expect(namesAlcohol("une bière blonde")).toBe(true);
    expect(namesAlcohol("Un beaujolais")).toBe(true);
    expect(namesAlcohol("Un thé noir, ou un verre de lait froid.")).toBe(false);
  });
});

describe("les vins nommés par les recettes", () => {
  it("se lisent dans la phrase, du plus long au plus court", () => {
    expect(winesIn("un jurançon sec ou un mâcon-villages").map((x) => x.name)).toEqual(["jurançon sec", "mâcon"]);
    expect(winesIn("un jurançon moelleux").map((x) => x.family)).toEqual(["moelleux"]);
    expect(winesIn("Un saint-nicolas-de-bourgueil").map((x) => x.name)).toEqual(["bourgueil"]);
    expect(winesIn("un café serré")).toEqual([]);
    expect(familiesIn("Un rouge souple, servi frais")).toEqual(["rouge-souple"]);
  });
  it("sont tous connus : aucune recette ne parle de vin sans être comprise", () => {
    // Cooking wine and mulled wine are not a pairing.
    const left = recipes.filter((r) => {
      const t = (r.pairing ?? "").replace(/vin chaud|vins? (?:blanc )?(?:de la cuisson|qui a servi)/gi, "");
      return (
        /\bvins?\b|\b(?:blanc|rouge)s? (?:sec|léger|souple|du|de|d’|italien|charpenté|fruité)/i.test(t) &&
        !familiesIn(t).length
      );
    });
    // « Le vin sera celui du plat qu’elles accompagnent »: nothing to read.
    expect(left.map((r) => r.slug)).toEqual(["pommes-de-terre-duchesse"]);
  });
  it("n’ont chacun qu’une entrée", () => {
    const forms = wineNames.flatMap((n) => [n.name.toLowerCase(), ...(n.also ?? [])]);
    expect(new Set(forms).size).toBe(forms.length);
  });
});

describe.each(allDishWines().map((d) => [d.dish.slug, d] as const))("accord : %s", (_, d) => {
  it("ne contredit pas la recette", () => {
    for (const f of d.told) expect(match(d.dish.profile, f).verdict, f).not.toBe("gene");
    expect(d.told).not.toContain(d.dish.avoid.family);
    if (d.told.length) expect(d.told).toContain(d.pick);
  });
  it("propose une famille qui marche et en écarte une qui coince", () => {
    expect(match(d.dish.profile, d.pick).verdict).not.toBe("gene");
    expect(match(d.dish.profile, d.dish.avoid.family).verdict).toBe("gene");
    expect(d.dish.zero.name.length).toBeGreaterThan(5);
  });
  it("dit d’où vient chaque trait dont on parle", () => {
    for (const m of matches(d.dish.profile))
      for (const t of m.threads) if (d.dish.profile[t.dish] >= 2) expect(d.dish.from[t.dish], t.dish).toBeTruthy();
  });
  it("a des réglages qui changent quelque chose", () => {
    const base = JSON.stringify(matches(d.dish.profile));
    for (const t of d.dish.tweaks)
      expect(JSON.stringify(matches(applyTweaks(d.dish.profile, [t]))), t.id).not.toBe(base);
  });
});

describe("les familles", () => {
  it.each(families.map((f) => [f.slug, f] as const))("%s : arômes sourcés, métadonnées à la bonne taille", (_, f) => {
    expect(shownTitle(f.seoTitle).length).toBeLessThanOrEqual(60);
    expect(f.description.length).toBeGreaterThanOrEqual(120);
    expect(f.description.length).toBeLessThanOrEqual(165);
    for (const e of f.examples) expect(e.source.url).toMatch(/^https:\/\/www\.hachette-vins\.com\//);
    const known = f.examples.flatMap((e) => e.aromas).join(" ");
    for (const a of f.aromas) expect(known, a).toContain(a);
  });
});

it("l’adresse garde le choix", () => {
  const href = wineHref({ dish: "tartiflette", glass: "rose", tweaks: ["salade"] });
  expect(readWineParams(new URLSearchParams(href.split("?")[1]))).toEqual({
    dish: "tartiflette",
    glass: "rose",
    tweaks: ["salade"],
    bottle: undefined,
  });
});

it("chaque plat est une recette", () => {
  for (const d of wineDishes)
    expect(
      recipes.some((r) => r.slug === d.slug),
      d.slug,
    ).toBe(true);
  expect(mentions().length).toBeGreaterThan(80);
});
