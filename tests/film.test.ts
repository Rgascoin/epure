import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { filmSlugs, loadFilm } from "@/lib/film/films";
import { fall, noise, seeded } from "@/lib/film/math";
import { timeline } from "@/lib/film/timeline";
import { getRecipe } from "@/lib/recipes";

/** The recipe films (experiment): what they say comes from the recipe, and they stay out of the public site. */
describe.each(filmSlugs)("film de %s", (slug) => {
  const steps = getRecipe(slug)!.method.flatMap((part) => part.steps);

  it("montre toutes les étapes de la recette, dans l’ordre", async () => {
    const { chapters } = timeline(await loadFilm(slug));
    expect(chapters.flatMap((c) => c.step ?? [])).toEqual(steps.map((s) => s.title));
  });

  it("ne compte que des minutes que la recette donne", async () => {
    const { chapters } = timeline(await loadFilm(slug));
    for (const c of chapters) {
      if (c.clock) expect(steps.find((s) => s.title === c.step)?.timer?.minutes, c.id).toBeGreaterThan(0);
    }
  });

  it("a des textes courts, et des repères qui tiennent dans leur chapitre", async () => {
    const { chapters } = timeline(await loadFilm(slug));
    for (const c of chapters) {
      expect(c.line.length, c.id).toBeLessThanOrEqual(90);
      if (c.clock) expect(c.clock.to, c.id).toBeLessThanOrEqual(c.duration);
      if (c.sign) expect(c.duration - c.sign.at, c.id).toBeGreaterThanOrEqual(1.4);
      for (const n of c.notes ?? []) expect(n.to, `${c.id} ${n.id}`).toBeLessThanOrEqual(c.duration);
    }
  });
});

describe("moteur des films", () => {
  it("retrouve le chapitre de chaque instant", async () => {
    const line = timeline(await loadFilm("tartiflette"));
    line.chapters.forEach((c, i) => {
      expect(line.at(c.start).chapter).toBe(i);
      expect(line.at(c.end - 0.001).chapter).toBe(i);
    });
    expect(line.at(line.duration + 5).chapter).toBe(line.chapters.length - 1);
  });

  it("donne toujours la même image au même instant", () => {
    const [a, b] = [seeded(4), seeded(4)];
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(noise(1.3, 2.7, 0.4)).toBe(noise(1.3, 2.7, 0.4));
    expect(fall(0, 1, 3)).toBe(3);
    expect(fall(9, 1, 3)).toBe(0);
  });

  it("reste hors du site public", () => {
    expect(sitemap().some((e) => e.url.includes("/experiences"))).toBe(false);
    const page = readFileSync("app/experiences/film/[slug]/page.tsx", "utf8");
    expect(page).toContain('process.env.VERCEL_ENV === "production"');
    expect(page).toContain("index: false");
  });
});
