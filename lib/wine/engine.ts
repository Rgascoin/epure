import { families, family } from "./families";
import type { DishProfile, DishTrait, FamilySlug, Level, Tweak, WineDish, WineProfile, WineTrait } from "./types";

/**
 * How a dish and a family of wines meet. Pure, and free of the recipes, so
 * that the browser can run it. Eight rules, each about one trait of the dish
 * and one of the wine; a rule that has nothing to say stays silent.
 *
 * The points only rank the families. They are never shown: a mark out of ten
 * would claim a precision nobody has.
 */

export type Verdict = "porte" | "tient" | "gene";

export interface Thread {
  id: string;
  dish: DishTrait;
  wine: WineTrait;
  verdict: Verdict;
  points: number;
  /** What happens in the mouth. */
  text: string;
}

export interface Match {
  family: FamilySlug;
  verdict: Verdict;
  points: number;
  threads: Thread[];
}

const clamp = (n: number) => Math.max(0, Math.min(4, n)) as Level;

export function applyTweaks(profile: DishProfile, tweaks: Tweak[]): DishProfile {
  const next = { ...profile };
  for (const t of tweaks)
    for (const [trait, by] of Object.entries(t.set) as Array<[DishTrait, number]>)
      next[trait] = clamp(next[trait] + by);
  return next;
}

type Rule = (d: DishProfile, w: WineProfile) => Thread | undefined;
const thread = (
  id: string,
  dish: DishTrait,
  wine: WineTrait,
  verdict: Verdict,
  points: number,
  text: string,
): Thread => ({ id, dish, wine, verdict, points, text });

const rules: Rule[] = [
  // Sweet with sweet: the wine must be at least as sweet as the dish.
  (d, w) => {
    if (d.sucre >= 2) {
      const gap = d.sucre - w.sucre;
      if (gap < 0 && d.viande > 0)
        return thread(
          "sucre",
          "sucre",
          "sucre",
          "tient",
          -3,
          "Plus sucré que le plat : sur du salé, un fond de verre suffit.",
        );
      if (gap <= 0)
        return thread(
          "sucre",
          "sucre",
          "sucre",
          "porte",
          4,
          "Le vin est au moins aussi sucré que le plat : son fruit reste lisible.",
        );
      if (gap === 1)
        return thread(
          "sucre",
          "sucre",
          "sucre",
          "tient",
          0,
          "Le vin est un peu moins sucré que le plat. Ça passe, à condition de ne pas en rajouter.",
        );
      return thread(
        "sucre",
        "sucre",
        "sucre",
        "gene",
        -2 * gap,
        "Le plat est plus sucré que le vin, qui paraît maigre et acide à côté.",
      );
    }
    if (w.sucre < 3) return undefined;
    if (d.sel >= 2 && d.gras >= 4 && d.force >= 3 && d.viande === 0)
      return thread(
        "sucre-sale",
        "sel",
        "sucre",
        "porte",
        5,
        "Le sucre du vin contre le sel et le gras : le contraste du melon et du jambon.",
      );
    return thread(
      "sucre",
      "sucre",
      "sucre",
      "gene",
      -5,
      "Rien de sucré dans l’assiette pour répondre au vin : c’est lui qu’on goûte, et il pèse.",
    );
  },
  // Fat with acidity (and bubbles).
  (d, w) => {
    if (d.gras < 2) return undefined;
    const fresh = w.acidite + (w.bubbles ? 1 : 0);
    if (fresh >= d.gras)
      return thread(
        "gras",
        "gras",
        "acidite",
        "porte",
        d.sucre >= 2 ? 1 : (d.gras >= 3 ? 3 : 1) + (fresh > d.gras ? 1 : 0),
        w.bubbles
          ? "Le gras tapisse la bouche. L’acidité et les bulles la nettoient entre deux bouchées."
          : "Le gras tapisse la bouche, l’acidité la rince : on a envie de la bouchée suivante.",
      );
    if (fresh >= d.gras - 1)
      return thread("gras", "gras", "acidite", "tient", 1, "L’acidité suffit à alléger le gras, sans plus.");
    if (fresh === d.gras - 2 && w.corps >= 3)
      return thread(
        "gras",
        "gras",
        "acidite",
        "tient",
        0,
        "Peu d’acidité face au gras. Le vin suit par sa matière plutôt que par sa fraîcheur.",
      );
    return thread("gras", "gras", "acidite", "gene", -2, "Pas assez d’acidité pour ce gras : la bouche s’alourdit.");
  },
  // Meat with tannins.
  (d, w) => {
    if (w.tanin >= 2) {
      const gap = w.tanin - d.viande;
      if (gap <= 0)
        return thread(
          "viande",
          "viande",
          "tanin",
          "porte",
          w.tanin,
          "Les protéines et le gras de la viande accrochent les tanins : le vin s’assouplit.",
        );
      if (gap === 1)
        return d.gras >= 3 && d.viande <= 1
          ? thread(
              "viande",
              "viande",
              "tanin",
              "tient",
              -1,
              "Peu de viande, beaucoup de crème ou de fromage : les tanins se sentent un peu.",
            )
          : thread("viande", "viande", "tanin", "tient", 0, "Il y a juste assez de viande pour occuper les tanins.");
      return thread(
        "viande",
        "viande",
        "tanin",
        "gene",
        -1.5 * gap,
        "Trop peu de viande pour ces tanins : ils restent sur la langue, secs et râpeux.",
      );
    }
    if (d.viande >= 3)
      return thread(
        "viande",
        "viande",
        "tanin",
        "tient",
        -1,
        "Une viande pareille supporterait plus de tanins. Le vin passe, un peu en retrait.",
      );
    return undefined;
  },
  // Seafood with tannins.
  (d, w) => {
    if (d.iode < 2) return undefined;
    if (w.tanin === 0)
      return thread("iode", "iode", "tanin", "porte", 1, "Pas de tanins : rien ne vient durcir le goût de la mer.");
    return thread(
      "iode",
      "iode",
      "tanin",
      "gene",
      -2 - w.tanin,
      "Un rouge avec ce qui vient de la mer laisse souvent un goût de métal. Le fer du vin y est pour beaucoup.",
    );
  },
  // Salt rounds off a very sharp wine.
  (d, w) => {
    if (d.sel < 3 || w.acidite < 4) return undefined;
    return thread(
      "sel",
      "sel",
      "acidite",
      "porte",
      1,
      "Le sel adoucit l’acidité du vin, qui paraît plus rond qu’au premier verre.",
    );
  },
  // Sour dishes flatten a soft wine, and harden a tannic one.
  (d, w) => {
    if (d.acide < 2) return undefined;
    if (d.acide >= 3 && w.tanin >= 2)
      return thread(
        "acide",
        "acide",
        "tanin",
        w.tanin >= 3 ? "gene" : "tient",
        -w.tanin,
        "L’acidité du plat fait ressortir les tanins, qui paraissent plus secs.",
      );
    if (w.acidite >= d.acide)
      return thread(
        "acide",
        "acide",
        "acidite",
        "porte",
        1,
        "Le vin est au moins aussi vif que le plat, il ne s’éteint pas.",
      );
    if (w.acidite === d.acide - 1)
      return thread("acide", "acide", "acidite", "tient", 0, "Le plat est un peu plus vif que le vin. Ça tient.");
    return thread(
      "acide",
      "acide",
      "acidite",
      "gene",
      -2,
      "Le plat est plus acide que le vin, qui paraît plat et mou.",
    );
  },
  // Heat.
  (d, w) => {
    if (d.piquant < 2) return undefined;
    if (w.tanin >= 2)
      return thread(
        "piquant",
        "piquant",
        "tanin",
        "gene",
        -2,
        "Le piment durcit les tanins et réveille l’alcool : tout brûle un peu plus.",
      );
    if (w.sucre >= 1)
      return thread("piquant", "piquant", "sucre", "porte", 2, "Un reste de douceur dans le vin calme le piment.");
    return thread(
      "piquant",
      "piquant",
      "sucre",
      "tient",
      -1,
      "Un vin très sec n’aide pas contre le piment. Servez-le bien frais.",
    );
  },
  // Weight with weight: always worth saying.
  (d, w) => {
    const gap = w.corps - d.force;
    if (gap === 0)
      return thread("force", "force", "corps", "porte", 2, "Même puissance des deux côtés : aucun ne couvre l’autre.");
    if (Math.abs(gap) === 1)
      return thread(
        "force",
        "force",
        "corps",
        "tient",
        1,
        gap > 0
          ? "Le vin est un peu plus puissant que le plat, sans l’écraser."
          : "Le plat parle un peu plus fort que le vin. C’est lui la vedette.",
      );
    return thread(
      "force",
      "force",
      "corps",
      "gene",
      gap > 0 ? -3 : -2,
      gap > 0
        ? "Le vin est bien plus puissant que le plat : on ne goûte plus que lui."
        : "Le plat couvre le vin, qui n’a plus rien à dire.",
    );
  },
];

export function match(profile: DishProfile, slug: FamilySlug): Match {
  const wine = family(slug).profile;
  const threads = rules.map((rule) => rule(profile, wine)).filter((t) => t !== undefined);
  const points = threads.reduce((sum, t) => sum + t.points, 0);
  const clash = threads.some((t) => t.verdict === "gene");
  const carries = threads.some((t) => t.verdict === "porte");
  return { family: slug, verdict: clash ? "gene" : carries && points >= 3 ? "porte" : "tient", points, threads };
}

const rank: Record<Verdict, number> = { porte: 0, tient: 1, gene: 2 };

/** Every family against a dish, the best first. */
export function matches(profile: DishProfile): Match[] {
  return families
    .map((f) => match(profile, f.slug))
    .sort((a, b) => rank[a.verdict] - rank[b.verdict] || b.points - a.points);
}

export const verdictLabel: Record<Verdict, string> = { porte: "Ça marche", tient: "Ça se tient", gene: "Ça coince" };

export const dishTraits: Record<DishTrait, string> = {
  gras: "Gras",
  acide: "Acidité",
  sucre: "Sucre",
  sel: "Sel",
  force: "Puissance",
  viande: "Viande",
  iode: "Iode",
  piquant: "Piment",
};
export const wineTraits: Record<WineTrait, string> = {
  acidite: "Acidité",
  tanin: "Tanins",
  sucre: "Sucre",
  corps: "Corps",
};

/* The choice lives in the address: ?plat=…&verre=…&avec=a,b or ?bouteille=… */
export interface WineChoice {
  dish?: string;
  glass?: string;
  tweaks: string[];
  bottle?: string;
}
export const WINE_PATH = "/outils/vins";
export function wineHref({ dish, glass, tweaks, bottle }: Partial<WineChoice>): string {
  const q = new URLSearchParams();
  if (bottle) q.set("bouteille", bottle);
  else if (dish) {
    q.set("plat", dish);
    if (glass) q.set("verre", glass);
    if (tweaks?.length) q.set("avec", tweaks.join(","));
  }
  const s = q.toString().replaceAll("%2C", ",");
  return s ? `${WINE_PATH}?${s}` : WINE_PATH;
}
export function readWineParams(q: URLSearchParams): WineChoice {
  return {
    dish: q.get("plat") ?? undefined,
    glass: q.get("verre") ?? undefined,
    tweaks: q.get("avec")?.split(",").filter(Boolean) ?? [],
    bottle: q.get("bouteille") ?? undefined,
  };
}

export const activeTweaks = (dish: Pick<WineDish, "tweaks">, ids: string[]) =>
  dish.tweaks.filter((t) => ids.includes(t.id));
