import { Color } from "three";
import { type Food, type FoodName, type PieceShape, food } from "../foods";
import { grid, type Grid, type P3 } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, noise, smooth } from "../math";
import { leafGeometry, lardonGeometry, onionSliver, potatoGeometry, roundGeometry } from "./ingredients";

/** How a shape behaves: its gloss, and how it lies in a heap. */
interface Manner {
  rough: number;
  wet: number;
  relief: number;
  cells: number;
  /** Height of the first layer, of the next ones, how much it leans, how far from the wall it stays. */
  lift: number;
  step: number;
  lean: number;
  margin: number;
  /** Volume of a piece, to know how high a heap gets. */
  volume: number;
}

export const MANNERS: Record<PieceShape, Manner> = {
  baton: {
    rough: 0.42,
    wet: 0.55,
    relief: 0.8,
    cells: 20,
    lift: 0.07,
    step: 0.05,
    lean: 0.16,
    margin: 0.3,
    volume: 0.007,
  },
  lamelle: {
    rough: 0.3,
    wet: 0.7,
    relief: 0.2,
    cells: 14,
    lift: 0.07,
    step: 0.05,
    lean: 0.4,
    margin: 0.36,
    volume: 0.003,
  },
  rondelle: {
    rough: 0.5,
    wet: 0.35,
    relief: 0.7,
    cells: 18,
    lift: 0.1,
    step: 0.12,
    lean: 0.2,
    margin: 0.48,
    volume: 0.02,
  },
  de: { rough: 0.45, wet: 0.4, relief: 0.7, cells: 16, lift: 0.09, step: 0.11, lean: 0.5, margin: 0.34, volume: 0.008 },
  bille: { rough: 0.3, wet: 0.7, relief: 0.2, cells: 8, lift: 0.09, step: 0.1, lean: 0.5, margin: 0.3, volume: 0.008 },
  feuille: {
    rough: 0.45,
    wet: 0.35,
    relief: 0.6,
    cells: 14,
    lift: 0.08,
    step: 0.05,
    lean: 0.5,
    margin: 0.4,
    volume: 0.004,
  },
  copeau: {
    rough: 0.5,
    wet: 0.25,
    relief: 0.3,
    cells: 10,
    lift: 0.04,
    step: 0.03,
    lean: 0.5,
    margin: 0.25,
    volume: 0.0015,
  },
  quartier: {
    rough: 0.35,
    wet: 0.55,
    relief: 0.4,
    cells: 12,
    lift: 0.12,
    step: 0.13,
    lean: 0.5,
    margin: 0.4,
    volume: 0.02,
  },
  tranche: {
    rough: 0.5,
    wet: 0.3,
    relief: 0.5,
    cells: 14,
    lift: 0.06,
    step: 0.05,
    lean: 0.35,
    margin: 0.36,
    volume: 0.006,
  },
  patate: { rough: 0.72, wet: 0, relief: 1.6, cells: 22, lift: 0.35, step: 0.44, lean: 0.3, margin: 0.45, volume: 0.2 },
};

const mix = (a: Color, b: Color, t: number) => a.clone().lerp(b, clamp(t));

/** A cube with worn edges; `long` stretches it. */
function lump(seed: number, a: number, b: number, c: number, paint: (p: P3) => Color, e = 0.4) {
  const round = (v: number, k: number) => Math.sign(v) * Math.pow(Math.abs(v), k);
  return grid(
    18,
    24,
    (u, v) => {
      const k = -Math.cos(u * Math.PI);
      const girth = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(round(k, 0.5)), 6)), 1 / 6);
      const w = v * TAU;
      const p: P3 = [round(k, 0.5) * a, round(Math.sin(w), e) * b * girth, round(Math.cos(w), e) * c * girth];
      const n = 1 + 0.16 * (noise(p[0] * 9 + seed * 7, p[1] * 9, p[2] * 9) - 0.5);
      return [p[0] * n, p[1] * n, p[2] * n];
    },
    { wrap: true, paint: (_u, _v, p) => paint(p) },
  );
}

/** One piece of a food, painted with its raw colours. `seed` makes the pieces differ. */
export function pieceGeometry(name: FoodName, seed: number): Grid {
  const f = food(name);
  const [raw, inner] = [new Color(f.raw), new Color(f.inner ?? f.raw)];
  const speck = (p: P3, k = 0.25) => mix(raw, inner, fbm(p[0] * 9 + seed * 3, p[1] * 9, p[2] * 9) * k);
  switch (f.piece) {
    case "baton":
      return lardonGeometry(seed, f.raw, f.inner);
    case "lamelle":
      return onionSliver(seed, f.raw);
    case "rondelle":
      return roundGeometry(seed, 0.27, 0.11, f.raw, f.inner);
    case "patate":
      return potatoGeometry(seed, 0.95, 0.33, f.raw, f.inner);
    case "feuille":
      return leafGeometry(seed, f.raw, f.inner);
    case "bille":
      return grid(
        14,
        20,
        (u, v) => {
          const s = Math.sin(u * Math.PI) * 0.12;
          return [Math.cos(v * TAU) * s, Math.cos(u * Math.PI) * 0.115, Math.sin(v * TAU) * s];
        },
        { wrap: true, paint: (_u, _v, p) => speck(p) },
      );
    case "copeau":
      return grid(
        14,
        6,
        (u, v) => {
          const x = (u - 0.5) * (0.26 + 0.1 * noise(seed * 5));
          const w = 0.018 * Math.sqrt(Math.max(0, 1 - Math.pow(2 * u - 1, 4)));
          const bend = 0.05 * Math.sin(u * 4 + seed * 2);
          return [x, Math.sin(v * TAU) * w * 0.7 + bend * 0.5, Math.cos(v * TAU) * w + bend];
        },
        { wrap: true, paint: (_u, _v, p) => speck(p) },
      );
    case "quartier":
      // A wedge: flesh on its two flat sides, skin on the round one.
      return grid(
        18,
        24,
        (u, v) => {
          const along = (u - 0.5) * 2;
          const girth = Math.sqrt(Math.max(0, 1 - along * along));
          const w = v * TAU;
          const back = Math.max(0, Math.cos(w));
          return [along * 0.27, Math.sin(w) * 0.1 * girth * (0.35 + 0.65 * back), (Math.cos(w) * 0.13 - 0.02) * girth];
        },
        {
          wrap: true,
          paint: (_u, v, p) =>
            mix(
              mix(raw, inner, 0.15 * fbm(p[0] * 9, p[2] * 9)),
              inner,
              smooth(clamp((Math.cos(v * TAU) - 0.45) / 0.25)),
            ),
        },
      );
    case "tranche":
      // The outline of a mushroom cut through its middle.
      return grid(
        8,
        40,
        (s, v) => {
          const w = v * TAU;
          const [c, d] = [Math.cos(w), Math.sin(w)];
          const foot = d < -0.25 ? 0.5 + 0.12 * Math.cos(w * 2) : 1;
          const r = 0.21 * foot * s;
          const edge = Math.sqrt(Math.max(0, 1 - Math.pow(s, 6)));
          return [c * r * 1.15, 0.022 * edge, -d * r * (d < 0 ? 1.15 : 0.85)];
        },
        { wrap: true, paint: (s, _v, p) => mix(speck(p, 0.3), inner, smooth(clamp((s - 0.86) / 0.12))) },
      );
    default:
      return lump(seed, 0.12, 0.105, 0.115, (p) => speck(p, 0.4));
  }
}

export function pieceMaterial(kit: Kit, name: FoodName) {
  const m = MANNERS[food(name).piece ?? "de"];
  return kit.food(`piece ${food(name).piece ?? "de"}`, {
    painted: true,
    rough: m.rough,
    wet: m.wet,
    relief: m.relief,
    cells: m.cells,
  });
}

/**
 * The tint that takes a piece from raw to cooked: pieces are painted raw, so it
 * is the ratio of the two colours. Some go faster than others.
 */
export function cookTint(f: Food) {
  const ratio = (to: string | undefined) => {
    const [a, b] = [new Color(f.raw), new Color(to ?? f.raw)];
    return new Color(b.r / Math.max(a.r, 0.02), b.g / Math.max(a.g, 0.02), b.b / Math.max(a.b, 0.02));
  };
  const [cooked, brown] = [ratio(f.cooked), ratio(f.brown ?? f.cooked)];
  return (c: Color, k: number, luck: number) => {
    const d = clamp(k * (0.85 + luck * 0.4));
    c.setRGB(1, 1, 1).lerp(cooked, smooth(d));
    if (d > 0.75) c.lerp(brown, (d - 0.75) * 1.6 * luck);
  };
}
