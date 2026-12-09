import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { fishGuidePath, fishGuides, gesturesForRecipe } from "@/lib/fish/guide";
import { fishPlate } from "@/lib/fish/plate";
import { bar } from "@/lib/fish/species/bar";
import { recipes } from "@/lib/recipes";
import { absoluteUrl, shownTitle } from "@/lib/site";
import { timerFaq } from "@/lib/timer-faq";
import { EGG_PRESETS, recipePresets, recipePresetSources } from "@/lib/timer-presets";
import { cutSections } from "@/lib/cuts";
import { cutCategories, getTool, hub, inTools, tools } from "@/lib/tools";

/**
 * The « Outils » section: every page it declares exists, is in the sitemap,
 * and carries search metadata of the right size.
 */
const root = process.cwd();
const pagePath = (path: string) => join(root, "app", path, "page.tsx");

const seoPages = [
  { name: "hub", seoTitle: hub.seoTitle, description: hub.description },
  ...tools.map((t) => ({ name: t.slug, seoTitle: t.seoTitle, description: t.description })),
  ...cutCategories.map((c) => ({ name: c.slug, seoTitle: c.seoTitle, description: c.description })),
  ...fishGuides.map((g) => ({ name: g.slug, seoTitle: g.seoTitle, description: g.description })),
];

describe.each(seoPages.map((p) => [p.name, p] as const))("métadonnées de %s", (_, page) => {
  it("a un titre affiché de 60 caractères au plus, nom du site compris", () => {
    expect(shownTitle(page.seoTitle).length).toBeLessThanOrEqual(60);
    expect(page.seoTitle.length).toBeGreaterThanOrEqual(30);
  });
  it("a une description de 120 à 165 caractères", () => {
    expect(page.description.length).toBeGreaterThanOrEqual(120);
    expect(page.description.length).toBeLessThanOrEqual(165);
  });
});

describe("les outils", () => {
  it("ont chacun leur page, sous /outils", () => {
    expect(existsSync(pagePath(hub.path))).toBe(true);
    for (const t of tools) {
      expect(t.path).toBe(`${hub.path}/${t.slug}`);
      expect(existsSync(pagePath(t.path)), t.path).toBe(true);
      expect(inTools(t.path)).toBe(true);
    }
    expect(new Set(tools.map((t) => t.path)).size).toBe(tools.length);
    // « Découpe » : each category has its page under the tool, and its gestures under it.
    for (const { category, gestures } of cutSections) {
      expect(category.path).toBe(`${getTool("decoupe").path}/${category.slug}`);
      expect(existsSync(pagePath(category.path)), category.path).toBe(true);
      expect(gestures.length).toBeGreaterThan(0);
      for (const g of gestures) expect(g.path).toBe(`${category.path}/${g.slug}`);
    }
    expect(inTools("/outilsX")).toBe(false);
  });

  it("sont tous dans le plan du site, guides compris", () => {
    const urls = new Set(sitemap().map((e) => e.url));
    for (const path of [
      hub.path,
      ...tools.map((t) => t.path),
      ...cutCategories.map((c) => c.path),
      ...fishGuides.map(fishGuidePath),
    ])
      expect(urls.has(absoluteUrl(path)), path).toBe(true);
    expect(urls.size).toBe(sitemap().length);
  });
});

describe.each(fishGuides.map((g) => [g.slug, g] as const))("geste %s", (_, guide) => {
  it("a un slug d’adresse, des étapes et des questions", () => {
    expect(guide.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(guide.steps.length).toBeGreaterThanOrEqual(3);
    expect(new Set(guide.steps.map((s) => s.title)).size).toBe(guide.steps.length);
    expect(guide.faq.length).toBeGreaterThanOrEqual(3);
    expect(guide.summary.length).toBeGreaterThanOrEqual(150);
    expect(guide.dateModified >= guide.datePublished).toBe(true);
  });

  it("n’envoie que vers des recettes et des étapes qui existent", () => {
    for (const r of guide.recipes) {
      expect(
        recipes.some((x) => x.slug === r.slug),
        r.slug,
      ).toBe(true);
      expect(r.step).toBeGreaterThanOrEqual(1);
      expect(r.step).toBeLessThanOrEqual(guide.steps.length);
      expect(gesturesForRecipe(r.slug).some((g) => g.guide === guide)).toBe(true);
      // The link sits in a step of the recipe: a step renamed there must not lose it silently.
      const titles = recipes.find((x) => x.slug === r.slug)?.method.flatMap((m) => m.steps.map((s) => s.title));
      if (r.at) expect(titles, `${r.slug} · ${r.at}`).toContain(r.at);
    }
  });
});

describe("le minuteur", () => {
  it("retrouve chacune de ses cuissons dans les recettes", () => {
    const presets = recipePresets();
    // A step timer renamed in a recipe would silently drop its preset: name the missing one.
    const found = new Set(presets.map((p) => p.recipe?.href));
    for (const s of recipePresetSources) expect(found.has(`/recettes/${s.slug}`), `${s.slug} · ${s.timer}`).toBe(true);
    expect(presets).toHaveLength(recipePresetSources.length);
    for (const p of [...presets, ...EGG_PRESETS]) expect(p.minutes).toBeGreaterThan(0);
  });

  it("donne pour l’œuf dur le temps de la recette des œufs mimosa", () => {
    const mimosa = recipes.find((r) => r.slug === "oeufs-mimosa");
    const timer = mimosa?.method.flatMap((m) => m.steps).find((s) => s.timer?.label === "Œufs durs")?.timer;
    expect(EGG_PRESETS.find((p) => p.label === "Œuf dur")?.minutes).toBe(timer?.minutes);
  });

  it("a des questions distinctes", () => {
    expect(new Set(timerFaq.map((f) => f.q)).size).toBe(timerFaq.length);
  });
});

describe("le dessin du bar", () => {
  it("ne contient que des tracés valides", () => {
    const plate = fishPlate(bar);
    for (const d of [plate.body, ...plate.fins, ...plate.marks, ...plate.cuts]) {
      expect(d.startsWith("M")).toBe(true);
      expect(d).not.toMatch(/NaN|undefined|Infinity/);
    }
    expect(plate.width).toBeGreaterThan(plate.height);
  });
});
