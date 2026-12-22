import { Color } from "three";
import { type Food, type FoodName, type ModelledShape, type PieceShape, food } from "../foods";
import { grid, type Grid, type P3 } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, lerp, noise, smooth } from "../math";
import { leafGeometry, lardonGeometry, onionSliver, potatoGeometry, roundGeometry } from "./ingredients";
import { LIES, isModelled, modelled } from "./shapes";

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

const BASIC: Record<Exclude<PieceShape, ModelledShape>, Manner> = {
  spaghetti: {
    rough: 0.35,
    wet: 0.5,
    relief: 0.1,
    cells: 10,
    lift: 0.05,
    step: 0.035,
    lean: 0.12,
    margin: 0.62,
    volume: 0.003,
  },
  moule: {
    rough: 0.3,
    wet: 0.7,
    relief: 0.35,
    cells: 16,
    lift: 0.12,
    step: 0.13,
    lean: 0.4,
    margin: 0.42,
    volume: 0.02,
  },
  fuseau: {
    rough: 0.42,
    wet: 0.45,
    relief: 0.4,
    cells: 16,
    lift: 0.17,
    step: 0.24,
    lean: 0.06,
    margin: 0.62,
    volume: 0.06,
  },
  demi: { rough: 0.5, wet: 0.4, relief: 0.5, cells: 18, lift: 0.09, step: 0.12, lean: 0.5, margin: 0.42, volume: 0.02 },
  "oeuf plat": {
    rough: 0.25,
    wet: 0.7,
    relief: 0.1,
    cells: 10,
    lift: 0.04,
    step: 0.03,
    lean: 0.02,
    margin: 0.4,
    volume: 0.005,
  },
  flan: { rough: 0.22, wet: 0.75, relief: 0.05, cells: 8, lift: 0.02, step: 0.1, lean: 0, margin: 0.6, volume: 0.1 },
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
  haricot: {
    rough: 0.32,
    wet: 0.6,
    relief: 0.15,
    cells: 14,
    lift: 0.07,
    step: 0.07,
    lean: 0.5,
    margin: 0.3,
    volume: 0.004,
  },
  crevette: {
    rough: 0.3,
    wet: 0.65,
    relief: 0.2,
    cells: 14,
    lift: 0.1,
    step: 0.09,
    lean: 0.3,
    margin: 0.42,
    volume: 0.008,
  },
  de: { rough: 0.45, wet: 0.4, relief: 0.7, cells: 16, lift: 0.09, step: 0.11, lean: 0.5, margin: 0.34, volume: 0.008 },
  gousse: { rough: 0.5, wet: 0.5, relief: 1, cells: 24, lift: 0.05, step: 0.05, lean: 0.1, margin: 0.6, volume: 0.004 },
  grain: {
    rough: 0.35,
    wet: 0.6,
    relief: 0.1,
    cells: 8,
    lift: 0.045,
    step: 0.045,
    lean: 0.5,
    margin: 0.26,
    volume: 0.0009,
  },
  bouton: {
    rough: 0.45,
    wet: 0.4,
    relief: 0.4,
    cells: 12,
    lift: 0.12,
    step: 0.14,
    lean: 0.9,
    margin: 0.4,
    volume: 0.012,
  },
  fleurette: {
    rough: 0.6,
    wet: 0.2,
    relief: 1.4,
    cells: 26,
    lift: 0.14,
    step: 0.16,
    lean: 0.45,
    margin: 0.44,
    volume: 0.02,
  },
  penne: {
    rough: 0.4,
    wet: 0.5,
    relief: 0.2,
    cells: 12,
    lift: 0.08,
    step: 0.1,
    lean: 0.45,
    margin: 0.36,
    volume: 0.008,
  },
  escalope: {
    rough: 0.4,
    wet: 0.5,
    relief: 1,
    cells: 16,
    lift: 0.1,
    step: 0.02,
    lean: 0.06,
    margin: 0.75,
    volume: 0.03,
  },
  aiguillette: {
    rough: 0.45,
    wet: 0.4,
    relief: 0.8,
    cells: 16,
    lift: 0.1,
    step: 0.08,
    lean: 0.35,
    margin: 0.4,
    volume: 0.02,
  },
  cuisse: {
    rough: 0.38,
    wet: 0.6,
    relief: 1,
    cells: 16,
    lift: 0.17,
    step: 0.02,
    lean: 0.08,
    margin: 0.75,
    volume: 0.04,
  },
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
  petale: {
    rough: 0.42,
    wet: 0.4,
    relief: 0.9,
    cells: 16,
    lift: 0.09,
    step: 0.1,
    lean: 0.75,
    margin: 0.3,
    volume: 0.006,
  },
  noix: {
    rough: 0.42,
    wet: 0.4,
    relief: 0.8,
    cells: 12,
    lift: 0.1,
    step: 0.12,
    lean: 0.5,
    margin: 0.36,
    volume: 0.012,
  },
  oeuf: { rough: 0.5, wet: 0.1, relief: 0.2, cells: 14, lift: 0.22, step: 0.4, lean: 0.12, margin: 0.4, volume: 0.05 },
  brin: {
    rough: 0.6,
    wet: 0.15,
    relief: 0.2,
    cells: 14,
    lift: 0.05,
    step: 0.03,
    lean: 0.35,
    margin: 0.4,
    volume: 0.002,
  },
  patate: { rough: 0.72, wet: 0, relief: 1.6, cells: 22, lift: 0.35, step: 0.44, lean: 0.3, margin: 0.45, volume: 0.2 },
};

/** The modelled ones say how they lie; the rest is common to them. */
export const MANNERS = {
  ...BASIC,
  ...Object.fromEntries(
    Object.entries(LIES).map(([k, o]) => [
      k,
      { rough: 0.55, wet: 0.3, relief: 0.7, cells: 22, lean: 0.03, volume: 0.02, ...o } satisfies Manner,
    ]),
  ),
} as Record<PieceShape, Manner>;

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

/** A sprig: a bent stem and its thread-like leaves, each a thin strip. One surface, folded: no geometry to merge. */
function sprig(seed: number, raw: string) {
  const [leaf, stem] = [new Color(raw), new Color(raw).lerp(new Color("#c9d79a"), 0.45)];
  const n = 46;
  const spine = (k: number): P3 => [
    (k - 0.5) * 0.62,
    0.05 * Math.sin(k * 3 + seed),
    0.09 * Math.sin(k * 2.6 + seed * 2),
  ];
  return grid(
    n * 2 + 1,
    5,
    (u, v) => {
      const row = Math.round(u * (n * 2 + 1));
      const i = Math.floor(row / 2);
      const k = i / n;
      const out = row % 2;
      const c = spine(k);
      if (!out) return [c[0], c[1] + 0.006 * Math.cos(v * TAU), c[2] + 0.006 * Math.sin(v * TAU)];
      const side = i % 2 ? 1 : -1;
      const len = (0.05 + 0.13 * Math.sin(Math.PI * Math.min(1, k * 0.9 + 0.12))) * (0.7 + 0.6 * noise(i * 3.7, seed));
      const lift = (noise(i * 5.1, seed * 3) - 0.35) * 0.09;
      const thin = 0.005;
      return [
        c[0] + len * 0.75 + thin * Math.cos(v * TAU),
        c[1] + lift + thin * Math.sin(v * TAU),
        c[2] + side * len + thin * Math.sin(v * TAU),
      ];
    },
    { wrap: true, paint: (u) => (Math.round(u * (n * 2 + 1)) % 2 ? leaf : stem) },
  );
}

/** Something turned round its axis, standing: `profile` gives [radius, height] from its foot to its top. */
function lathed(
  profile: (u: number) => [number, number],
  bump: (u: number, a: number) => number,
  paint: (u: number, p: P3) => Color,
  rows = 26,
) {
  return grid(
    rows,
    28,
    (u, v) => {
      const [r, y] = profile(u);
      const k = 1 + bump(u, v * TAU);
      return [Math.cos(v * TAU) * r * k, y * (u > 0.4 ? k : 1), Math.sin(v * TAU) * r * k];
    },
    { wrap: true, paint: (u, _v, p) => paint(u, p) },
  );
}

/** One piece of a food, painted with its raw colours. `seed` makes the pieces differ. */
export function pieceGeometry(name: FoodName, seed: number): Grid {
  const f = food(name);
  const [raw, inner] = [new Color(f.raw), new Color(f.inner ?? f.raw)];
  const speck = (p: P3, k = 0.25) => mix(raw, inner, fbm(p[0] * 9 + seed * 3, p[1] * 9, p[2] * 9) * k);
  if (f.piece && isModelled(f.piece)) return modelled(f.piece, f, seed);
  switch (f.piece) {
    case "spaghetti":
      // A long strand, softly coiled.
      return grid(
        44,
        7,
        (u, v) => {
          const a = u * (2.6 + 1.5 * noise(seed * 3.7)) + seed * 2;
          const d = 0.42 + 0.13 * Math.sin(u * 7 + seed * 5);
          const r = 0.02 * (u < 0.01 || u > 0.99 ? 0.3 : 1);
          const w = v * TAU;
          return [
            Math.cos(a) * (d + Math.cos(w) * r) - Math.cos(seed * 2 + 1.6) * 0.2,
            Math.sin(w) * r + 0.045 * Math.sin(u * 9 + seed * 3),
            Math.sin(a) * (d + Math.cos(w) * r) - Math.sin(seed * 2 + 1.6) * 0.2,
          ];
        },
        { wrap: true, paint: (_u, _v, p) => speck(p, 0.4) },
      );
    case "moule": {
      // Two valves in one closed outline: round the outside, then back along the flesh, or the edge when it is shut.
      const gape = f.skin ? 0.62 : 0.06;
      const shell = new Color("#c9ccd8");
      return grid(
        30,
        40,
        (u, v) => {
          const x = (u - 0.5) * 0.52;
          // Pointed at the hinge, round at the other end.
          const w = Math.pow(Math.sin(Math.PI * Math.pow(clamp(0.004 + u * 0.992), 0.72)), 0.7);
          const out = v < 0.6;
          const k = out ? v / 0.6 : (1 - v) / 0.4;
          const a = -Math.PI / 2 + (k - 0.5) * 2 * (Math.PI - gape);
          const r = out ? 1 : f.skin ? 0.8 - 0.24 * Math.exp(-Math.pow((k - 0.5) / 0.2, 2)) : 0.9;
          return [x, Math.sin(a) * r * 0.115 * w, Math.cos(a) * r * 0.125 * w];
        },
        {
          paint: (u, v) => {
            if (v < 0.6) return mix(raw, new Color("#6a708c"), 0.55 * noise(u * 16 + seed, 2) + 0.1);
            const k = Math.abs((1 - v) / 0.4 - 0.5);
            return mix(inner, shell, smooth(clamp((k - 0.27) / 0.06)));
          },
        },
      );
    }
    case "fuseau":
      return grid(
        36,
        28,
        (u, v) => {
          const a = v * TAU;
          const r = 0.17 * Math.pow(Math.sin(Math.PI * clamp(0.01 + 0.98 * Math.pow(u, 0.8))), 0.62);
          // The edges of the leaves, one over the other.
          const fold = 1 + 0.07 * Math.sin(a * 3 + u * 5 + seed) * Math.sin(Math.PI * u);
          return [
            (u - 0.5) * 0.98,
            Math.cos(a) * r * fold * 0.9,
            Math.sin(a) * r * fold + 0.03 * Math.sin(u * 3 + seed),
          ];
        },
        {
          wrap: true,
          paint: (u, v, p) =>
            mix(
              speck(p, 0.12),
              inner,
              0.85 * smooth(clamp((u - 0.62) / 0.3)) + 0.25 * Math.max(0, Math.sin(v * TAU * 3 + u * 5 + seed)),
            ),
        },
      );
    case "demi":
      // The cut side below, with its tight leaves; the dome above.
      return grid(
        26,
        26,
        (u, v) => {
          const a = v * TAU;
          const flat = u < 0.45;
          const b = ((u - 0.45) / 0.55) * (Math.PI / 2);
          const r = flat
            ? (u / 0.45) * 0.15
            : Math.cos(b) * 0.15 * (1 + 0.06 * noise(Math.cos(a) * 2 + seed, Math.sin(a) * 2));
          return [Math.cos(a) * r * 1.15, flat ? -0.05 : -0.05 + Math.sin(b) * 0.15, Math.sin(a) * r];
        },
        {
          wrap: true,
          paint: (u, v) =>
            u < 0.43
              ? mix(inner, raw, 0.5 * Math.pow(Math.abs(Math.sin(u * 34 + Math.sin(v * TAU * 2) * 0.8)), 3))
              : mix(raw, inner, 0.4 * Math.pow(Math.abs(Math.sin(v * TAU * 2.5 + u * 4)), 6)),
        },
      );
    case "oeuf plat":
      return grid(
        24,
        40,
        (u, v) => {
          const a = v * TAU;
          const r = u * 0.27 * (1 + 0.18 * u * (noise(Math.cos(a) * 1.6 + seed * 3, Math.sin(a) * 1.6 + 4) - 0.4));
          const yolk = r < 0.1 ? 0.075 * Math.sqrt(1 - Math.pow(r / 0.1, 2)) : 0;
          return [Math.cos(a) * r, 0.03 * Math.sqrt(1 - Math.pow(u, 4)) + yolk, Math.sin(a) * r];
        },
        { wrap: true, paint: (_u, _v, p) => (Math.hypot(p[0], p[2]) < 0.1 ? inner.clone() : raw.clone()) },
      );
    case "flan":
      return grid(
        36,
        48,
        (u, v) => {
          const a = v * TAU;
          // Up the side, over a soft edge, then to the middle of the top.
          const side = clamp(u / 0.5);
          const edge = clamp((u - 0.5) / 0.15);
          const r =
            u < 0.65
              ? lerp(0.4, 0.34, side) - 0.05 * (1 - Math.cos((edge * Math.PI) / 2))
              : lerp(0.29, 0, (u - 0.65) / 0.35);
          const y = u < 0.5 ? side * 0.26 : 0.26 + 0.05 * Math.sin((edge * Math.PI) / 2);
          return [Math.cos(a) * r, y, Math.sin(a) * r];
        },
        {
          wrap: true,
          paint: (u, _v, p) => (f.skin ? mix(raw, inner, smooth(clamp((u - 0.46) / 0.05))) : speck(p, 0.15)),
        },
      );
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
    case "haricot":
      // A kidney: longer than wide, bent round its middle.
      return grid(
        18,
        16,
        (u, v) => {
          const a = (u - 0.5) * 2.1;
          const r = 0.072 * Math.pow(Math.sin(Math.PI * clamp(0.02 + u * 0.96)), 0.5);
          const d = 0.115 + Math.sin(v * TAU) * r;
          return [Math.sin(a) * d * 1.15, Math.cos(v * TAU) * r * 0.9, Math.cos(a) * d - 0.08];
        },
        { wrap: true, paint: (_u, _v, p) => speck(p, 0.6) },
      );
    case "crevette":
      // A plump C in rings, that thins to its tail, and the tail opens like a fan.
      return grid(
        44,
        16,
        (u, v) => {
          const a = -1.7 + 3.3 * u;
          const body = 0.098 * Math.pow(clamp(u / 0.12), 0.5) * lerp(1, 0.34, smooth(clamp((u - 0.25) / 0.6)));
          const rings = 1 - 0.09 * Math.pow(Math.abs(Math.sin(u * 19)), 8);
          const fan = smooth(clamp((u - 0.86) / 0.13));
          const close = u > 0.995 ? 0.02 : 1;
          const [x, y] = [Math.cos(v * TAU), Math.sin(v * TAU)];
          const d = 0.2 + x * lerp(body * rings, 0.1, fan) * close;
          return [Math.cos(a) * d - 0.08, y * lerp(body * rings, 0.014, fan) * close, Math.sin(a) * d];
        },
        { wrap: true, paint: (_u, _v, p) => speck(p, 0.6) },
      );
    case "petale": {
      // A thin chip, curled along its length, blistered, with a ragged edge.
      const w = 0.15 + 0.05 * noise(seed * 4.1);
      const chip = grid(
        14,
        26,
        (u, v) => {
          // Down one face, then back under the other: a chip has a thickness.
          const under = u > 0.5;
          const s = under ? (1 - u) * 2 : u * 2;
          const a = v * TAU;
          const r = w * s * (0.82 + 0.36 * noise(Math.cos(a) * 1.9 + seed * 7, Math.sin(a) * 1.9));
          const [x, z] = [Math.cos(a) * r * 1.35, Math.sin(a) * r];
          const curl = 1.9 * z * z * (seed % 2 ? 1 : 1.7) + 0.7 * x * x * (seed % 3 ? 1 : -1);
          const blister = 0.035 * (fbm(x * 13 + seed * 3, z * 13) - 0.5);
          return [x, curl + blister - (under ? 0.014 * (1 - s * 0.6) : 0) - 0.02, z];
        },
        { wrap: true, paint: (_u, _v, p) => speck(p, 0.9) },
      );
      return chip;
    }
    case "grain":
      return grid(
        8,
        8,
        (u, v) => {
          const a = u * Math.PI;
          const r = Math.sin(a) * 0.034;
          return [Math.cos(a) * 0.072, Math.cos(v * TAU) * r, Math.sin(v * TAU) * r];
        },
        { wrap: true, paint: (u) => mix(raw, inner, Math.pow(Math.abs(u * 2 - 1), 4)) },
      );
    case "bouton":
      // The foot, the gills under the cap, then the cap.
      return lathed(
        (u) => {
          if (u < 0.1) return [(u / 0.1) * 0.06, -0.13];
          if (u < 0.34)
            return [0.06 - 0.008 * Math.sin(((u - 0.1) / 0.24) * Math.PI), lerp(-0.13, -0.015, (u - 0.1) / 0.24)];
          if (u < 0.5) return [lerp(0.06, 0.165, (u - 0.34) / 0.16), lerp(-0.015, -0.035, (u - 0.34) / 0.16)];
          const a = ((u - 0.5) / 0.5) * (Math.PI / 2 + 0.3) - 0.3;
          return [Math.max(0, Math.cos(a)) * 0.175, Math.sin(a) * 0.14 + 0.01];
        },
        (u, a) => (u > 0.5 ? 0.1 * (noise(Math.cos(a) * 1.4 + seed * 3, Math.sin(a) * 1.4, u * 2) - 0.5) : 0),
        (u, p) =>
          u > 0.34 && u < 0.5 ? mix(inner, new Color("#8a6444"), 0.45) : u < 0.34 ? inner.clone() : speck(p, 0.35),
      );
    case "fleurette":
      return lathed(
        (u) => {
          if (u < 0.08) return [(u / 0.08) * 0.05, -0.17];
          if (u < 0.34) return [lerp(0.05, 0.085, (u - 0.08) / 0.26), lerp(-0.17, -0.03, (u - 0.08) / 0.26)];
          const a = ((u - 0.34) / 0.66) * (Math.PI / 2 + 0.75) - 0.75;
          return [Math.max(0, Math.cos(a)) * 0.19, Math.sin(a) * 0.14 + 0.05];
        },
        (u, a) => {
          if (u < 0.36) return 0;
          // Small domes, one against the other.
          const [x, z] = [Math.cos(a) * (1.1 - u) * 9, Math.sin(a) * (1.1 - u) * 9];
          return 0.3 * (noise(x + seed * 5, z, seed) - 0.5) + 0.14 * (noise(x * 2.4, z * 2.4 + seed, 3) - 0.5);
        },
        (u, p) => (u < 0.36 ? inner.clone() : speck(p, 0.2)),
        40,
      );
    case "penne":
      return grid(
        22,
        20,
        (u, v) => {
          // Out along the tube, then back inside: its ends are cut on the slant.
          const out = u < 0.5;
          const s = out ? u * 2 : (1 - u) * 2;
          const a = v * TAU;
          const r = out ? 0.066 + 0.004 * Math.cos(a * 10) : 0.046;
          return [(s - 0.5) * 0.36 + Math.cos(a) * 0.05, Math.cos(a) * r, Math.sin(a) * r];
        },
        { wrap: true, paint: (u, _v, p) => (u > 0.5 ? mix(raw, inner, 0.9) : speck(p, 0.3)) },
      );
    case "escalope":
      return grid(
        34,
        32,
        (u, v) => {
          const a = u * Math.PI;
          const x = -Math.cos(a) * 0.52;
          // Broad at one end, pointed at the other.
          const w =
            Math.pow(Math.sin(a), 0.75) * (0.3 - 0.13 * (x / 0.52)) * (1 + 0.1 * (noise(x * 4, seed * 3) - 0.5));
          const b = v * TAU;
          const h = Math.pow(Math.sin(a), 0.6) * (0.11 - 0.035 * (x / 0.52));
          const y = Math.cos(b);
          return [x, y > 0 ? y * h : y * h * 0.75, Math.sin(b) * w + 0.05 * Math.sin(x * 3 + seed)];
        },
        { wrap: true, paint: (_u, _v, p) => mix(raw, inner, 0.5 * fbm(p[0] * 3 + seed, p[2] * 14)) },
      );
    case "aiguillette":
      return lump(
        seed,
        0.3,
        0.07,
        0.13,
        (p) =>
          mix(
            mix(raw, new Color("#f3dcc0"), 0.5 * fbm(p[0] * 4, p[2] * 16)),
            inner,
            smooth(clamp((p[2] - 0.075) / 0.03)),
          ),
        0.55,
      );
    case "cuisse":
      return grid(
        40,
        28,
        (u, v) => {
          const x = (u - 0.42) * 1.15;
          // The thigh, the drumstick, then the end of the bone.
          const r =
            u < 0.02
              ? 0
              : 0.2 *
                  Math.pow(Math.sin(Math.PI * clamp(u / 0.92)), 0.55) *
                  (1 - 0.72 * smooth(clamp((u - 0.4) / 0.4))) +
                (u > 0.8 ? 0.045 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.92) / 0.08, 2))) : 0);
          const b = v * TAU;
          const n = 1 + 0.12 * (noise(x * 5 + seed * 3, Math.cos(b) * 1.5, Math.sin(b) * 1.5) - 0.5);
          return [x, Math.cos(b) * r * 0.8 * n, Math.sin(b) * r * n + 0.12 * u * u];
        },
        { wrap: true, paint: (u, _v, p) => mix(speck(p, 0.15), inner, smooth(clamp((u - 0.84) / 0.05))) },
      );
    case "gousse":
      // Long, flat, a little bent, hooked at one end.
      return grid(
        40,
        12,
        (u, v) => {
          const x = (u - 0.5) * 1.25;
          const r = 0.034 * Math.pow(Math.sin(Math.PI * clamp(0.04 + u * 0.92)), 0.35);
          const bend = 0.11 * Math.sin(u * 2.6 + seed) + 0.1 * Math.pow(clamp((u - 0.9) / 0.1), 2);
          return [x, Math.cos(v * TAU) * r * 0.7, bend + Math.sin(v * TAU) * r];
        },
        { wrap: true, paint: (u, v) => mix(raw, inner, 0.6 * noise(u * 40, v * 5)) },
      );
    case "noix":
      return grid(
        18,
        26,
        (u, v) => {
          const [a, b] = [u * Math.PI, v * TAU];
          const d = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)];
          const n = 0.125 * (0.72 + 0.62 * fbm(d[0] * 1.5 + seed * 5, d[1] * 1.5 + 3, d[2] * 1.5));
          return [d[0] * n * 1.12, d[1] * n * 0.86, d[2] * n];
        },
        { wrap: true, paint: (_u, _v, p) => speck(p, 0.8) },
      );
    case "oeuf":
      return grid(
        26,
        32,
        (u, v) => {
          const a = u * Math.PI;
          const r = Math.sin(a) * 0.215 * (1 - 0.14 * Math.cos(a));
          return [Math.cos(a) * 0.29, Math.cos(v * TAU) * r, Math.sin(v * TAU) * r];
        },
        { wrap: true, paint: (_u, _v, p) => mix(raw, inner, fbm(p[0] * 20, p[1] * 20, p[2] * 20) * 0.35) },
      );
    case "brin":
      return sprig(seed, f.raw);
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
      return lump(seed, 0.12, 0.105, 0.115, (p) =>
        f.skin ? mix(raw.clone(), inner, smooth(clamp((p[1] - 0.062) / 0.018))) : speck(p, 0.4),
      );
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
