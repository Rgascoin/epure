import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { filmRecords, filmScripts } from "@/content/recipes/films";
import { FOODS, type Food, isFood } from "@/lib/film/foods";
import { fall, noise, seeded } from "@/lib/film/math";
import { FILMS_URL, filmFile, trackAt } from "@/lib/film/record";
import { absoluteUrl } from "@/lib/site";
import { type Beat, chaptersOf, isBowl, isVessel, piecesOf, type Pieces } from "@/lib/film/script";
import { getRecipe } from "@/lib/recipes";

/**
 * The recipe films. `pnpm film:check <slug>` runs what concerns one film: each
 * message says what to change in content/recipes/<slug>/film.ts.
 */
const slugs = Object.keys(filmScripts);
const list = (p: Pieces | readonly Pieces[] | undefined): readonly Pieces[] =>
  p === undefined ? [] : typeof p === "string" ? [p] : p;

describe.each(slugs)("film de %s", (slug) => {
  const steps = getRecipe(slug)!.method.flatMap((part) => part.steps);
  const titles = steps.map((s) => s.title);
  const load = async () => {
    const script = await filmScripts[slug]();
    return { script, chapters: script.scenes.flatMap((s, i) => chaptersOf(s, i)) };
  };

  it("suit les étapes de la recette, dans l’ordre", async () => {
    const { chapters } = await load();
    const shown = chapters.flatMap((c) => c.step ?? []);
    for (const s of shown) expect(titles, `« ${s} » n’est pas un titre d’étape`).toContain(s);
    const order = shown.map((s) => titles.indexOf(s));
    expect(order, "les étapes ne sont pas dans l’ordre de la recette").toEqual([...order].sort((a, b) => a - b));
    const missing = titles.filter((s) => !shown.includes(s));
    if (missing.length) console.warn(`${slug} : étapes sans image : ${missing.join(" · ")}`);
    expect(new Set(shown).size, "moins des deux tiers des étapes sont montrées").toBeGreaterThanOrEqual(
      (titles.length * 2) / 3,
    );
  });

  it("a des textes courts, sans tiret cadratin", async () => {
    const { chapters } = await load();
    for (const c of chapters) {
      const at = c.step ?? c.title;
      expect(Boolean(c.step) !== Boolean(c.title), `${at} : un titre OU une étape`).toBe(true);
      expect(c.line, `${at} : texte à écrire`).not.toMatch(/À REVOIR/);
      expect(c.line.length, `${at} : line de 90 caractères au plus`).toBeLessThanOrEqual(90);
      if (c.sign) expect(c.sign.text.length, `${at} : sign de 45 caractères au plus`).toBeLessThanOrEqual(45);
      for (const n of c.notes ?? []) {
        expect(n.text.length, `${at} : note de 38 caractères au plus`).toBeLessThanOrEqual(38);
        expect(n.to, `${at} : la note « ${n.text} » finit après son chapitre`).toBeLessThanOrEqual(c.duration);
      }
      for (const t of [c.line, c.sign?.text ?? "", ...(c.notes ?? []).map((n) => n.text)])
        expect(t, at).not.toMatch(/—|\.\.\.|'/);
    }
  });

  it("tient en moins de deux minutes, et chaque chapitre se lit", async () => {
    const { chapters } = await load();
    expect(chapters.reduce((s, c) => s + c.duration, 0)).toBeLessThanOrEqual(120);
    for (const c of chapters) expect(c.duration, c.step ?? c.title).toBeGreaterThanOrEqual(4);
  });

  it("n’emploie que des aliments du catalogue, sous une forme qui existe", async () => {
    const { script } = await load();
    const check = (p: Pieces, powder: boolean) => {
      const { food } = piecesOf(p);
      expect(isFood(food), `« ${food} » manque dans lib/film/foods.ts`).toBe(true);
      const f: Food = FOODS[food];
      expect(
        f.piece !== undefined || (powder && f.whole === "poudre"),
        `« ${food} » n’a pas de morceaux (piece) : versez-le, ou complétez lib/film/foods.ts`,
      ).toBe(true);
    };
    for (const s of script.scenes) {
      if (isVessel(s)) {
        const beats: Beat[] = s.chapters.flatMap((c) => c.do);
        for (const b of beats) {
          for (const p of list(b.add)) check(p, isBowl(s.set) || s.set === "casserole");
          if (b.pour) expect("liquid" in FOODS[b.pour], `« ${b.pour} » ne se verse pas (liquid)`).toBe(true);
          if (b.blend) expect(s.set, "blend : seulement dans un saladier ou une casserole").not.toBe("sauteuse");
        }
      } else if ("contents" in s) for (const p of list(s.contents.under)) check(p, false);
    }
  });

  it("a des vidéos à jour si le site la montre", () => {
    const record = filmRecords[slug];
    if (!record) return;
    // A film in R2 has no file here: `pnpm film:publish` checked them online.
    const local = [
      "wide.mp4",
      "tall.mp4",
      "wide.av1.mp4",
      "tall.av1.mp4",
      "wide.webp",
      "tall.webp",
      "video.jpg",
      "etape-0.webp",
    ];
    for (const f of record.hosted ? [] : local)
      expect(existsSync(`public/films/${slug}/${f}`), `public/films/${slug}/${f} manque : pnpm film:export`).toBe(true);
    for (const c of record.chapters)
      if (c.step) expect(titles, "la recette a changé : pnpm film:export").toContain(c.step);
    record.chapters.forEach((c, i) => {
      for (const n of c.notes)
        for (const shape of ["wide", "tall"] as const)
          expect(record.tracks[shape][`${i}-${n.id}`]?.length, `${n.text} (${shape})`).toBeGreaterThan(2);
    });
  });
});

describe("adresses des films", () => {
  it("lit un film sur le site, ou dans R2 une fois publié", () => {
    expect(filmFile("tartiflette", { version: "abc" }, "wide.mp4")).toBe("/films/tartiflette/wide.mp4?v=abc");
    const hosted = filmFile("tartiflette", { version: "abc", hosted: true }, "wide.mp4");
    expect(hosted).toBe(`${FILMS_URL}/tartiflette/abc/wide.mp4`);
    expect(absoluteUrl(hosted)).toBe(hosted);
  });
});

describe("moteur des films", () => {
  it("donne toujours la même image au même instant", () => {
    const [a, b] = [seeded(4), seeded(4)];
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    expect(noise(1.3, 2.7, 0.4)).toBe(noise(1.3, 2.7, 0.4));
    expect(fall(0, 1, 3)).toBe(3);
    expect(fall(9, 1, 3)).toBe(0);
  });

  it("lit une piste entre deux points, et reste au bout", () => {
    expect(trackAt([0, 0, 600, 300], 1 / 12)).toEqual([0.3, 0.15]);
    expect(trackAt([0, 0, 600, 300], 9)).toEqual([0.6, 0.3]);
  });

  it("garde l’atelier hors du site public", () => {
    const page = readFileSync("app/experiences/film/[slug]/page.tsx", "utf8");
    expect(page).toContain('process.env.VERCEL_ENV === "production"');
    expect(page).toContain("index: false");
  });
});
