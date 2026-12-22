import { Color } from "three";
import type { Food, ModelledShape, PieceShape } from "../foods";
import { grid, type Grid, type P3 } from "../geometry";
import { TAU, clamp, fbm, lerp, noise, smooth } from "../math";

/**
 * The shapes of baked, roasted and turned-out things. Two families, one
 * function each: pucks (anything flat with an outline: a crêpe, a cookie, half
 * an avocado) and sticks (anything long: an éclair, a roast, a churro). Most
 * shapes are one line of data.
 */

interface Tones {
  raw: Color;
  inner: Color;
  seed: number;
}
type Paint = (p: P3, k: Tones, side: number) => Color;

interface Puck {
  /** Radius and thickness. */
  r: number;
  h: number;
  /** Stretch along x. */
  sx?: number;
  /** Outline: share of the radius at an angle. */
  out?: (a: number, seed: number) => number;
  /** How much the top swells, and the bottom. */
  dome?: number;
  belly?: number;
  /** Folds, small bumps. */
  wave?: number;
  bump?: number;
  /** Drawn in the top (`side` 1) or the bottom (-1); `d` goes from the middle (0) to the edge (1). */
  relief?: (x: number, z: number, side: number, d: number, seed: number) => number;
  paint?: Paint;
}

const square = (n: number) => (a: number) =>
  Math.pow(Math.pow(Math.abs(Math.cos(a)), n) + Math.pow(Math.abs(Math.sin(a)), n), -1 / n);
const uneven =
  (k: number, f = 1.6) =>
  (a: number, seed: number) =>
    1 + k * (noise(Math.cos(a) * f + seed * 5, Math.sin(a) * f + 3) - 0.5) * 2;
const pear = (a: number) => 0.78 + 0.3 * Math.pow(Math.max(0, Math.cos(a)), 3) + 0.06 * Math.cos(2 * a);
const lobe = (a: number, at: number, w: number, h: number) => {
  let d = Math.abs(a - at) % TAU;
  if (d > Math.PI) d = TAU - d;
  return h * Math.exp(-Math.pow(d / w, 2));
};
const mix = (a: Color, b: Color, k: number) => a.clone().lerp(b, clamp(k));
const blotch: Paint = (p, { raw, inner, seed }) =>
  mix(raw, inner, smooth(clamp((fbm(p[0] * 5 + seed * 3, p[2] * 5 + 2) - 0.42) * 4)));
/** The edge, or what is under, in the second colour. */
const rimmed =
  (from: number): Paint =>
  (p, { raw, inner, seed }) =>
    mix(
      mix(raw, inner, 0.25 * fbm(p[0] * 8 + seed, p[2] * 8)),
      inner,
      smooth(clamp((Math.hypot(p[0], p[2]) - from) / 0.06)),
    );
const spiralOf = (x: number, z: number, turns: number) => Math.sin(Math.hypot(x, z) * turns - Math.atan2(z, x));

const PUCKS: Partial<Record<PieceShape, Puck>> = {
  crepe: { r: 1, h: 0.03, out: uneven(0.03, 2), wave: 0.05, paint: blotch },
  pliee: {
    r: 0.62,
    h: 0.1,
    out: (a) => 0.62 + lobe(a, 0.4, 0.5, 0.42) + lobe(a, -0.4, 0.5, 0.42),
    wave: 0.08,
    paint: blotch,
  },
  pancake: {
    r: 0.5,
    h: 0.11,
    out: uneven(0.03),
    dome: 0.02,
    wave: 0.02,
    paint: (p, k) => mix(blotch(p, k, 1), new Color("#f6e0a8"), smooth(clamp((Math.hypot(p[0], p[2]) - 0.44) / 0.05))),
  },
  gaufre: {
    r: 0.56,
    h: 0.16,
    sx: 1.25,
    out: square(9),
    relief: (x, z, side, d) =>
      d > 0.93
        ? 0
        : -side *
          0.055 *
          smooth(clamp((Math.min(Math.abs(Math.sin(x * 12.5)), Math.abs(Math.sin(z * 12.5))) - 0.32) * 5)),
    paint: (p, { raw, inner }) => mix(raw, inner, smooth(clamp((p[1] - 0.03) / 0.05)) * 0.8),
  },
  steak: {
    r: 0.5,
    h: 0.17,
    out: uneven(0.05, 3),
    bump: 0.05,
    paint: (p, k) => mix(k.raw, k.inner, 0.7 * fbm(p[0] * 9 + k.seed, p[1] * 9, p[2] * 9)),
  },
  "bun bas": {
    r: 0.52,
    h: 0.15,
    dome: 0.01,
    paint: (p, { raw, inner }) => mix(inner, raw, smooth(clamp((0.045 - p[1]) / 0.03))),
  },
  bun: {
    r: 0.54,
    h: 0.14,
    dome: 0.26,
    relief: (x, z, side, d) => (side > 0 && d < 0.8 ? 0.02 * smooth(clamp((noise(x * 26, z * 26) - 0.74) * 9)) : 0),
    paint: (p, { raw, inner }) =>
      Math.hypot(p[0], p[2]) < 0.42 && p[1] > 0 && noise(p[0] * 26, p[2] * 26) > 0.76
        ? new Color("#f8ebc8")
        : mix(raw, inner, smooth(clamp((-0.01 - p[1]) / 0.05))),
  },
  carre: { r: 0.5, h: 0.035, out: square(12), relief: (_x, _z, _s, d) => -0.09 * Math.pow(d, 5) },
  cookie: {
    r: 0.36,
    h: 0.1,
    out: uneven(0.05, 2.4),
    dome: 0.05,
    bump: 0.03,
    relief: (x, z, side, _d, s) => (side > 0 ? 0.035 * smooth(clamp((noise(x * 17 + s * 7, z * 17) - 0.7) * 8)) : 0),
    paint: (p, { raw, inner, seed }) =>
      mix(
        mix(raw, inner, 0),
        inner,
        smooth(clamp((noise(p[0] * 17 + seed * 7, p[2] * 17) - 0.7) * 9)) * (p[1] > 0 ? 1 : 0),
      ),
  },
  sable: {
    r: 0.33,
    h: 0.13,
    out: (a) => 1 + 0.02 * Math.cos(20 * a),
    relief: (x, z, side, d) =>
      side > 0 && d < 0.95
        ? -0.012 *
          smooth(clamp((Math.max(Math.abs(Math.sin((x + z) * 14)), Math.abs(Math.sin((x - z) * 14))) - 0.93) * 20))
        : 0,
    paint: (p, { raw, inner }) =>
      mix(
        raw,
        inner,
        p[1] > 0.02
          ? 0.3 +
              0.7 *
                smooth(
                  clamp(
                    (Math.max(Math.abs(Math.sin((p[0] + p[2]) * 14)), Math.abs(Math.sin((p[0] - p[2]) * 14))) - 0.93) *
                      20,
                  ),
                )
          : 0,
      ),
  },
  etoile: {
    r: 0.33,
    h: 0.07,
    out: (a) => 0.76 + 0.24 * Math.pow(Math.abs(Math.cos(2.5 * a)), 1.6),
    paint: (p, { raw, inner }) => mix(raw, inner, p[1] > 0.025 && Math.hypot(p[0], p[2]) < 0.24 ? 1 : 0),
  },
  mendiant: {
    r: 0.3,
    h: 0.045,
    out: uneven(0.025),
    relief: (x, z, side, d) =>
      side > 0 && d < 0.75 ? 0.075 * smooth(clamp((noise(x * 11 + 2, z * 11 + 5) - 0.58) * 7)) : 0,
    paint: (p, { raw, inner, seed }) => {
      if (p[1] < 0.035) return raw.clone();
      const n = noise(Math.floor(p[0] * 7) + seed, Math.floor(p[2] * 7));
      return n < 0.4 ? inner.clone() : new Color(n < 0.6 ? "#8fa04a" : n < 0.8 ? "#d8762c" : "#a8282e");
    },
  },
  timbale: {
    r: 0.46,
    h: 0.42,
    bump: 0.09,
    paint: (p, k) =>
      mix(k.raw, k.inner, smooth(clamp((noise(p[0] * 11 + k.seed, p[1] * 11, p[2] * 11) - 0.45) * 4)) * 0.8),
  },
  galet: {
    r: 0.23,
    h: 0.2,
    out: uneven(0.04),
    dome: 0.015,
    paint: (p, k) => mix(k.raw, k.inner, smooth(clamp((Math.abs(p[1]) - 0.075) / 0.03)) * 0.85),
  },
  "tranche fine": {
    r: 0.42,
    h: 0.025,
    sx: 1.15,
    out: uneven(0.09, 2),
    wave: 0.05,
    paint: (p, k) => mix(k.raw, k.inner, 0.65 * smooth(clamp((fbm(p[0] * 4 + k.seed * 3, p[2] * 9) - 0.5) * 6))),
  },
  "tranche ronde": { r: 0.36, h: 0.09, sx: 1.12, out: uneven(0.05, 2), paint: rimmed(0.32) },
  "tranche carrée": {
    r: 0.36,
    h: 0.13,
    sx: 1.25,
    out: square(5),
    bump: 0.015,
    paint: (p, k) =>
      mix(
        mix(k.raw, k.inner, 0.9 * smooth(clamp((noise(p[0] * 10 + k.seed * 3, p[2] * 10) - 0.6) * 6))),
        new Color("#a8623a"),
        smooth(clamp((Math.max(Math.abs(p[0]) / 1.25, Math.abs(p[2])) - 0.325) / 0.03)) * 0.55,
      ),
  },
  tartine: {
    r: 0.42,
    h: 0.12,
    sx: 1.35,
    out: square(3.2),
    bump: 0.02,
    paint: (p, k) =>
      mix(
        mix(k.raw, k.inner, 0.12 * fbm(p[0] * 12, p[2] * 12)),
        k.inner,
        smooth(clamp((Math.hypot(p[0] / 1.35, p[2]) - 0.4) / 0.04)),
      ),
  },
  financier: {
    r: 0.26,
    h: 0.13,
    sx: 1.7,
    out: square(8),
    dome: 0.045,
    paint: (p, k) =>
      mix(k.raw, k.inner, smooth(clamp((Math.max(Math.abs(p[0]) / 1.7, Math.abs(p[2])) - 0.2) / 0.05)) * 0.7),
  },
  madeleine: {
    r: 0.27,
    h: 0.1,
    sx: 1.45,
    out: (a) => pear(a + Math.PI) * 1.02,
    dome: 0.12,
    relief: (x, z, side, d) =>
      side > 0 ? 0.02 * Math.cos(Math.atan2(z, x - 0.45) * 22) * smooth(clamp(d * 1.6)) * (1 - Math.pow(d, 6)) : 0,
    paint: (p, k) => mix(k.raw, k.inner, 0.55 * smooth(clamp((Math.hypot(p[0] / 1.45, p[2]) - 0.12) / 0.12))),
  },
  escargot: {
    r: 0.27,
    h: 0.13,
    relief: (x, z, side) => side * 0.022 * spiralOf(x, z, 62),
    paint: (p, k) =>
      mix(k.raw, k.inner, Math.hypot(p[0], p[2]) > 0.25 ? 0 : smooth(clamp(-spiralOf(p[0], p[2], 62) * 1.6))),
  },
  bugne: {
    r: 0.3,
    h: 0.05,
    sx: 1.7,
    out: (a) => 1 / (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a))) + 0.12,
    wave: 0.2,
    bump: 0.05,
    paint: blotch,
  },
  manala: {
    r: 0.42,
    h: 0.15,
    out: (a) =>
      0.4 +
      lobe(a, 0, 0.3, 0.62) -
      lobe(a, 0.62, 0.2, 0.12) -
      lobe(a, -0.62, 0.2, 0.12) +
      lobe(a, 1.35, 0.2, 0.3) +
      lobe(a, -1.35, 0.2, 0.3) +
      lobe(a, 2.72, 0.2, 0.72) +
      lobe(a, -2.72, 0.2, 0.72),
    dome: 0.11,
    paint: (p, k) =>
      p[1] > 0.02 && Math.hypot(p[0] - 0.32, Math.abs(p[2]) - 0.05) < 0.028 ? k.inner.clone() : k.raw.clone(),
  },
  "demi avocat": {
    r: 0.44,
    h: 0.08,
    sx: 1.25,
    out: pear,
    belly: 0.27,
    relief: (x, z, side) =>
      side > 0 ? -0.2 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.hypot(x + 0.09, z) / 0.18, 2))) : 0,
    paint: (p, { raw, inner }) => {
      const d = Math.hypot(p[0] / 1.25, p[2]);
      return p[1] < 0.01 && d > 0.2 ? inner.clone() : mix(new Color("#f1e48e"), raw, smooth(clamp((d - 0.17) / 0.2)));
    },
  },
  "demi poire": {
    r: 0.4,
    h: 0.06,
    sx: 1.35,
    out: pear,
    dome: 0.24,
    paint: (p, k) => mix(k.raw, k.inner, 0.5 * fbm(p[0] * 4 + k.seed, p[2] * 4)),
  },
  "demi pomme": {
    r: 0.33,
    h: 0.1,
    out: uneven(0.03),
    dome: 0.22,
    paint: (p, k) => mix(k.raw, k.inner, 0.8 * fbm(p[0] * 5 + k.seed, p[2] * 5)),
  },
  croissant: {
    r: 0.24,
    h: 0.035,
    sx: 1.5,
    out: (a) => (Math.sin(a) > 0 ? 1 : 0.42),
    paint: (p, k) => mix(k.raw, k.inner, p[2] > 0.17 ? 0.8 : 0),
  },
  "œuf farci": {
    r: 0.25,
    h: 0.08,
    sx: 1.32,
    out: () => 1,
    belly: 0.13,
    relief: (x, z, side, _d, s) =>
      side > 0
        ? 0.13 *
          Math.sqrt(Math.max(0, 1 - Math.pow(Math.hypot(x / 1.3, z) / 0.17, 2))) *
          (1 + 0.5 * (noise(x * 24 + s, z * 24) - 0.5))
        : 0,
    paint: (p, { raw, inner }) => (p[1] > 0.02 && Math.hypot(p[0] / 1.3, p[2]) < 0.175 ? inner.clone() : raw.clone()),
  },
  "feuille d’endive": {
    r: 0.23,
    h: 0.04,
    sx: 2.1,
    out: (a) => 0.9 + 0.1 * Math.cos(a),
    relief: (_x, z) => 1.9 * z * z,
    paint: (p, k) =>
      mix(k.raw, k.inner, smooth(clamp((Math.abs(p[2]) - 0.1) / 0.1)) * 0.6 + smooth(clamp((p[0] - 0.2) / 0.25)) * 0.6),
  },
  pave: {
    r: 0.34,
    h: 0.27,
    sx: 1.6,
    out: square(4),
    dome: 0.05,
    relief: (x, _z, side) => (side > 0 ? 0.012 * Math.sin(x * 26) : 0),
    paint: (p, k) => mix(k.raw, k.inner, 0.75 * Math.pow(Math.abs(Math.sin(p[0] * 13 + p[2] * 3)), 9)),
  },
  omelette: {
    r: 0.42,
    h: 0.12,
    sx: 2,
    out: (a) => 0.94 + 0.06 * Math.cos(2 * a),
    dome: 0.24,
    wave: 0.03,
    paint: (p, k) => mix(k.raw, k.inner, 0.6 * smooth(clamp((fbm(p[0] * 3, p[2] * 6) - 0.5) * 5))),
  },
  magret: {
    r: 0.42,
    h: 0.17,
    sx: 1.75,
    out: (a) => 0.92 + 0.12 * Math.cos(a),
    dome: 0.07,
    relief: (x, z, side, d) =>
      side > 0 && d < 0.9
        ? -0.03 *
          smooth(clamp((Math.max(Math.abs(Math.sin((x + z) * 13)), Math.abs(Math.sin((x - z) * 13))) - 0.9) * 12))
        : 0,
    paint: (p, k) => mix(k.inner, k.raw, smooth(clamp((p[1] - 0.02) / 0.03))),
  },
  cote: {
    r: 0.6,
    h: 0.3,
    sx: 1.35,
    out: (a, s) => uneven(0.05)(a, s) + lobe(a, 0, 0.13, 0.42),
    dome: 0.03,
    bump: 0.02,
    paint: (p, { raw, inner, seed }) => {
      if (p[0] > 0.8) return new Color("#efe2c8");
      const d = Math.hypot(p[0] / 1.35, p[2]);
      return mix(
        mix(raw, inner, 0.7 * smooth(clamp((fbm(p[0] * 5 + seed, p[2] * 7) - 0.52) * 6))),
        inner,
        smooth(clamp((d - 0.52) / 0.05)) * 0.9,
      );
    },
  },
  dome: { r: 0.44, h: 0.1, out: uneven(0.05), dome: 0.36, wave: 0.03 },
  boule: { r: 0.3, h: 0.24, dome: 0.17, belly: 0.03, out: uneven(0.02) },
  chou: {
    r: 0.3,
    h: 0.16,
    dome: 0.24,
    out: uneven(0.05, 2.4),
    bump: 0.09,
    paint: (p, k) =>
      mix(k.raw, k.inner, smooth(clamp((fbm(p[0] * 6 + k.seed * 3, p[1] * 6, p[2] * 6) - 0.5) * 5)) * 0.6),
  },
  pavlova: { r: 0.4, h: 0.13, out: uneven(0.02), relief: (x, z, side) => (side > 0 ? 0.022 * spiralOf(x, z, 48) : 0) },
};

interface Stick {
  /** Half its length, and its radius. */
  l: number;
  r: number;
  /** Share of the radius along it (`u` 0 to 1) and round it. */
  out?: (u: number, a: number, seed: number) => number;
  /** Bluntness of its ends: 0.5 is round, 0.1 is cut straight. */
  end?: number;
  bend?: number;
  /** Lower than wide. */
  flat?: number;
  bump?: number;
  paint?: (u: number, a: number, p: P3, k: Tones) => Color;
}
const TOP = (a: number) => Math.cos(a);

const STICKS: Partial<Record<PieceShape, Stick>> = {
  eclair: { l: 0.62, r: 0.15, end: 0.4, flat: 0.85, bump: 0.05 },
  "éclair glacé": {
    l: 0.62,
    r: 0.16,
    end: 0.4,
    flat: 0.9,
    paint: (_u, a, _p, k) => mix(k.raw, k.inner, smooth(clamp((TOP(a) - 0.35) * 14))),
  },
  churro: {
    l: 0.62,
    r: 0.095,
    end: 0.2,
    bend: 0.12,
    out: (_u, a) => 1 + 0.17 * Math.cos(a * 7),
    paint: (_u, a, _p, k) => mix(k.raw, k.inner, 0.5 * smooth(clamp(Math.cos(a * 7)))),
  },
  torsade: {
    l: 0.8,
    r: 0.095,
    end: 0.2,
    out: (u, a) => 1 + 0.32 * Math.cos(2 * (a - u * 26)),
    paint: (u, a, _p, k) => mix(k.raw, k.inner, smooth(clamp(-Math.cos(2 * (a - u * 26)) * 1.5))),
  },
  biscuit: { l: 0.5, r: 0.14, end: 0.35, flat: 0.55, bump: 0.05 },
  gnocchi: { l: 0.14, r: 0.085, end: 0.4, out: (u) => 1 + 0.07 * Math.sin(u * 40) },
  frite: {
    l: 0.4,
    r: 0.062,
    end: 0.07,
    bend: 0.03,
    // Cut with a knife: a square section, with soft edges.
    out: (_u, a) => Math.pow(Math.pow(Math.abs(Math.cos(a)), 6) + Math.pow(Math.abs(Math.sin(a)), 6), -1 / 6),
  },
  "saucisse entière": { l: 0.55, r: 0.13, end: 0.3, bend: 0.18 },
  "poireau entier": {
    l: 1,
    r: 0.12,
    end: 0.1,
    out: (_u, a) => 1 + 0.03 * Math.cos(a * 9),
    paint: (u, _a, _p, k) => mix(k.raw, k.inner, smooth(clamp((u - 0.35) / 0.5))),
  },
  roti: {
    l: 0.95,
    r: 0.38,
    end: 0.28,
    out: (u) => 1 - 0.09 * Math.pow(Math.abs(Math.cos(u * Math.PI * 6)), 14),
    paint: (u, a, p, k) =>
      Math.pow(Math.abs(Math.cos(u * Math.PI * 6)), 14) > 0.6
        ? new Color("#f0e4cc")
        : mix(k.raw, k.inner, 0.65 * smooth(clamp((fbm(p[0] * 3 + 4, Math.cos(a) * 2, Math.sin(a) * 2) - 0.45) * 5))),
  },
  buche: {
    l: 1.15,
    r: 0.36,
    end: 0.06,
    out: (u, a) =>
      1 +
      (u > 0.02 && u < 0.98
        ? 0.06 * Math.sin(a * 15 + 2.2 * noise(u * 7, a * 1.2)) + 0.05 * (noise(u * 9, a * 2) - 0.5)
        : 0),
    paint: (u, a, p, k) => {
      if (u > 0.012 && u < 0.988)
        return mix(k.raw, new Color("#8a5638"), 0.5 * smooth(clamp(Math.sin(a * 15 + 2.2 * noise(u * 7, a * 1.2)))));
      return mix(k.inner, k.raw, smooth(clamp(spiralOf(p[1], p[2], 36) * 3)));
    },
  },
  brochette: {
    l: 0.95,
    r: 0.17,
    end: 0.1,
    out: (u, a) => {
      const k = Math.abs(((u * 7) % 1) - 0.5) * 2;
      return u < 0.07 || u > 0.95 ? 0.13 : (1 - 0.5 * Math.pow(k, 7)) * (1 + 0.1 * Math.cos(a * 4));
    },
    paint: (u, _a, _p, k) => {
      if (u < 0.075 || u > 0.945) return new Color("#c99a5e");
      const i = Math.floor(u * 7);
      return i % 3 === 1 ? new Color("#c9402a") : i % 3 === 2 && i > 3 ? new Color("#7fa04a") : k.raw.clone();
    },
  },
  fraise: {
    l: 0.19,
    r: 0.15,
    end: 0.5,
    out: (u, a) => (1.15 - 0.55 * u) * (1 + 0.03 * Math.sin(u * 60) * Math.sin(a * 9)),
    paint: (u, a, _p, k) =>
      u < 0.05 ? new Color("#f7d9c4") : mix(k.raw, k.inner, Math.sin(u * 44) * Math.sin(a * 8) > 0.72 ? 0.9 : 0),
  },
};

/** Turned shapes: [share of the radius, height] from the foot to the top. */
interface Pot {
  r: number;
  h: number;
  profile: (u: number) => [number, number];
  flute?: (u: number, a: number) => number;
  paint?: (u: number, p: P3, k: Tones) => Color;
}
const LATHES: Partial<Record<PieceShape, Pot>> = {
  cannele: {
    r: 0.25,
    h: 0.46,
    profile: (u) =>
      u < 0.15
        ? [(u / 0.15) * 1.08, 0]
        : u < 0.75
          ? [lerp(1.08, 0.88, (u - 0.15) / 0.6), (u - 0.15) / 0.6]
          : [0.88 * (1 - (u - 0.75) / 0.25), 1 - 0.14 * Math.sin(((u - 0.75) / 0.25) * 1.57)],
    flute: (u, a) => (u > 0.12 && u < 0.8 ? 0.07 * Math.cos(a * 12) : 0),
  },
  // A ring: the profile goes all the way round its own section.
  couronne: {
    r: 0.86,
    h: 0.44,
    profile: (u) => [0.7 - 0.31 * Math.cos(u * TAU), 0.5 - 0.5 * Math.sin(u * TAU)],
    flute: (u, a) => 0.05 * (noise(Math.cos(a) * 2 + 3, Math.sin(a) * 2, u * 3) - 0.5),
  },
  muffin: {
    r: 0.33,
    h: 0.5,
    profile: (u) =>
      u < 0.1
        ? [(u / 0.1) * 0.74, 0]
        : u < 0.45
          ? [lerp(0.74, 0.98, (u - 0.1) / 0.35), ((u - 0.1) / 0.35) * 0.55]
          : [1.12 * Math.cos(((u - 0.45) / 0.55) * 1.57), 0.55 + 0.45 * Math.sin(((u - 0.45) / 0.55) * 1.57)],
    flute: (u, a) =>
      u > 0.1 && u < 0.45
        ? 0.035 * Math.cos(a * 26)
        : u > 0.45
          ? 0.07 * (noise(Math.cos(a) * 2 + 3, Math.sin(a) * 2, u * 4) - 0.5)
          : 0,
    paint: (u, p, k) =>
      u < 0.44
        ? new Color("#f3e9d6")
        : mix(k.raw, k.inner, smooth(clamp((noise(p[0] * 11 + k.seed * 3, p[2] * 11, 2) - 0.66) * 9))),
  },
  rosette: {
    r: 0.25,
    h: 0.42,
    profile: (u) => (u < 0.12 ? [u / 0.12, 0] : [Math.pow(1 - (u - 0.12) / 0.88, 0.8), (u - 0.12) / 0.88]),
    flute: (u, a) => 0.17 * Math.cos(6 * a + u * 7) * (1 - 0.5 * u),
    paint: (u, _p, k) => mix(k.raw, k.inner, smooth(clamp((u - 0.55) / 0.4)) * 0.4),
  },
  "mont-blanc": {
    r: 0.44,
    h: 0.55,
    profile: (u) =>
      u < 0.1
        ? [(u / 0.1) * 1, 0]
        : [Math.cos(((u - 0.1) / 0.9) * 1.57), 0.05 + 0.95 * Math.sin(((u - 0.1) / 0.9) * 1.57)],
    flute: (u, a) => (u > 0.1 ? 0.075 * Math.sin(u * 62 + 3 * Math.sin(a * 3) + a) : 0),
    paint: (u, p, k) =>
      mix(k.raw, k.inner, smooth(clamp((u - 0.7) / 0.2)) * smooth(clamp((noise(p[0] * 20, p[2] * 20) - 0.35) * 4))),
  },
  poire: {
    r: 0.36,
    h: 1.02,
    profile: (u) => {
      const a = u * Math.PI;
      return [Math.sin(a) * (1 - 0.5 * smooth(clamp((u - 0.42) / 0.35))), (1 - Math.cos(a)) / 2 + 0.04 * Math.sin(a)];
    },
    paint: (u, _p, k) => (u > 0.97 ? new Color("#6b4a2a") : k.raw.clone()),
  },
};

export const isModelled = (s: PieceShape): s is ModelledShape => s in LIES;

/** One piece of one of these shapes, painted with the raw colours of its food. */
export function modelled(shape: PieceShape, f: Food, seed: number): Grid {
  const tones: Tones = { raw: new Color(f.raw), inner: new Color(f.inner ?? f.raw), seed };
  const pot = LATHES[shape];
  if (pot)
    return grid(
      44,
      64,
      (u, v) => {
        const [r, y] = pot.profile(u);
        const a = v * TAU;
        const k = pot.r * r * (1 + (pot.flute?.(u, a) ?? 0));
        return [Math.cos(a) * k, (y - 0.5) * pot.h, -Math.sin(a) * k];
      },
      { wrap: true, paint: (u, _v, p) => pot.paint?.(u, p, tones) ?? tones.raw.clone() },
    );
  const s = STICKS[shape];
  if (s)
    return grid(
      72,
      40,
      (u, v) => {
        const a = v * TAU;
        // From one end to the other, slower where it closes.
        const w = (1 - Math.cos(u * Math.PI)) / 2;
        const close = Math.pow(Math.max(0, 4 * w * (1 - w)), s.end ?? 0.5);
        const n = 1 + (s.bump ?? 0) * 2 * (noise(w * 9 + seed * 5, Math.cos(a) * 2, Math.sin(a) * 2) - 0.5);
        const r = s.r * close * (s.out?.(w, a, seed) ?? 1) * n;
        return [
          (w - 0.5) * 2 * s.l,
          Math.cos(a) * r * (s.flat ?? 1),
          Math.sin(a) * r + (s.bend ?? 0) * Math.sin(w * Math.PI) * (seed % 2 ? 1 : -1),
        ];
      },
      {
        wrap: true,
        paint: (u, v, p) =>
          s.paint?.((1 - Math.cos(u * Math.PI)) / 2, v * TAU, p, tones) ??
          mix(tones.raw, tones.inner, 0.5 * fbm(p[0] * 6 + seed, p[1] * 6, p[2] * 6)),
      },
    );
  const k = PUCKS[shape]!;
  const e = Math.min(k.h / 2, 0.09);
  return grid(
    shape === "gaufre" || shape === "escargot" || shape === "sable" || shape === "magret" || shape === "madeleine"
      ? 90
      : 46,
    72,
    (u, v) => {
      const a = v * TAU;
      const full = k.r * (k.out?.(a, seed) ?? 1);
      // The bottom, from its middle; the edge; the top, back to the middle.
      const side = u < 0.5 ? -1 : 1;
      const flat = u < 0.4 ? u / 0.4 : u > 0.6 ? (1 - u) / 0.4 : 1;
      const turn = clamp((u - 0.4) / 0.2);
      const r = flat * (full - e) + (u >= 0.4 && u <= 0.6 ? Math.sin(turn * Math.PI) * e : 0);
      const [x, z] = [Math.cos(a) * r * (k.sx ?? 1), Math.sin(a) * r];
      const d = r / full;
      let y = -Math.cos(turn * Math.PI) * (k.h / 2);
      const swell = Math.sqrt(Math.max(0, 1 - d * d));
      y += side > 0 ? (k.dome ?? 0) * swell : -(k.belly ?? 0) * swell;
      y += k.relief?.(x, z, side, d, seed) ?? 0;
      y += (k.wave ?? 0) * (fbm(x * 2.6 + seed * 7, z * 2.6) - 0.5) * 2;
      const n = 1 + (k.bump ?? 0) * 2 * (noise(x * 8 + seed * 5, y * 8, z * 8) - 0.5);
      return [x * n, y * n, z * n];
    },
    {
      wrap: true,
      paint: (u, _v, p) =>
        k.paint?.(p, tones, u < 0.5 ? -1 : 1) ?? mix(tones.raw, tones.inner, 0.3 * fbm(p[0] * 7 + seed, p[2] * 7)),
    },
  );
}

/** How they lie: half their thickness, the height they add to a stack, how far from the wall they stay. */
export const LIES: Record<ModelledShape, { lift: number; step: number; margin: number; rough?: number; wet?: number }> =
  {
    crepe: { lift: 0.03, step: 0.035, margin: 1 },
    couronne: { lift: 0.21, step: 0.4, margin: 0.95, wet: 0.35 },
    frite: { lift: 0.06, step: 0.09, margin: 0.4, wet: 0.3 },
    pliee: { lift: 0.07, step: 0.07, margin: 0.6 },
    pancake: { lift: 0.06, step: 0.12, margin: 0.62 },
    gaufre: { lift: 0.09, step: 0.15, margin: 0.75 },
    steak: { lift: 0.09, step: 0.16, margin: 0.62, wet: 0.4 },
    "bun bas": { lift: 0.08, step: 0.15, margin: 0.6, wet: 0 },
    bun: { lift: 0.08, step: 0.3, margin: 0.6, wet: 0.35 },
    carre: { lift: 0.03, step: 0.035, margin: 0.6, wet: 0.7, rough: 0.3 },
    cookie: { lift: 0.06, step: 0.09, margin: 0.5, wet: 0.1 },
    sable: { lift: 0.07, step: 0.12, margin: 0.45, wet: 0.35 },
    etoile: { lift: 0.04, step: 0.07, margin: 0.45, wet: 0.2 },
    mendiant: { lift: 0.03, step: 0.06, margin: 0.42, wet: 0.7, rough: 0.28 },
    timbale: { lift: 0.21, step: 0.42, margin: 0.6, wet: 0.7, rough: 0.3 },
    galet: { lift: 0.1, step: 0.1, margin: 0.4 },
    "tranche fine": { lift: 0.03, step: 0.02, margin: 0.4, wet: 0.7, rough: 0.35 },
    "tranche ronde": { lift: 0.06, step: 0.05, margin: 0.5, wet: 0.5 },
    "tranche carrée": { lift: 0.07, step: 0.07, margin: 0.55, wet: 0.35 },
    tartine: { lift: 0.07, step: 0.1, margin: 0.62, wet: 0 },
    financier: { lift: 0.07, step: 0.13, margin: 0.55, wet: 0.2 },
    madeleine: { lift: 0.06, step: 0.12, margin: 0.5, wet: 0.2 },
    escargot: { lift: 0.07, step: 0.12, margin: 0.42, wet: 0.35 },
    bugne: { lift: 0.09, step: 0.12, margin: 0.55, wet: 0.1 },
    manala: { lift: 0.08, step: 0.12, margin: 0.55, wet: 0.45 },
    "demi avocat": { lift: 0.28, step: 0.2, margin: 0.65 },
    "demi poire": { lift: 0.04, step: 0.2, margin: 0.6, wet: 0.6, rough: 0.3 },
    "demi pomme": { lift: 0.06, step: 0.15, margin: 0.45, wet: 0.6 },
    croissant: { lift: 0.03, step: 0.03, margin: 0.4, wet: 0.5 },
    "œuf farci": { lift: 0.15, step: 0.12, margin: 0.42, rough: 0.35, wet: 0.5 },
    "feuille d’endive": { lift: 0.05, step: 0.07, margin: 0.5 },
    pave: { lift: 0.14, step: 0.1, margin: 0.68, wet: 0.5 },
    omelette: { lift: 0.07, step: 0.2, margin: 0.9, wet: 0.5 },
    magret: { lift: 0.09, step: 0.1, margin: 0.75, wet: 0.5 },
    cote: { lift: 0.16, step: 0.1, margin: 1, wet: 0.45 },
    dome: { lift: 0.06, step: 0.2, margin: 0.55, rough: 0.7, wet: 0.1 },
    boule: { lift: 0.14, step: 0.3, margin: 0.45 },
    chou: { lift: 0.08, step: 0.28, margin: 0.42, wet: 0.2 },
    pavlova: { lift: 0.07, step: 0.13, margin: 0.5, rough: 0.8, wet: 0 },
    eclair: { lift: 0.13, step: 0.2, margin: 0.68, wet: 0.2 },
    "éclair glacé": { lift: 0.15, step: 0.2, margin: 0.72, rough: 0.3, wet: 0.7 },
    churro: { lift: 0.1, step: 0.12, margin: 0.6, wet: 0.1 },
    torsade: { lift: 0.1, step: 0.14, margin: 0.7, wet: 0.3 },
    biscuit: { lift: 0.08, step: 0.1, margin: 0.5, wet: 0 },
    gnocchi: { lift: 0.08, step: 0.09, margin: 0.34 },
    "saucisse entière": { lift: 0.13, step: 0.16, margin: 0.65, wet: 0.6, rough: 0.35 },
    "poireau entier": { lift: 0.12, step: 0.14, margin: 0.95, wet: 0.5 },
    roti: { lift: 0.37, step: 0.3, margin: 1.1, wet: 0.45 },
    buche: { lift: 0.36, step: 0.3, margin: 1.3, wet: 0.35 },
    brochette: { lift: 0.16, step: 0.12, margin: 0.95, wet: 0.5 },
    fraise: { lift: 0.13, step: 0.16, margin: 0.4, rough: 0.3, wet: 0.7 },
    cannele: { lift: 0.23, step: 0.4, margin: 0.42, wet: 0.5, rough: 0.35 },
    muffin: { lift: 0.25, step: 0.4, margin: 0.45, wet: 0.1 },
    rosette: { lift: 0.21, step: 0.3, margin: 0.42, wet: 0.2 },
    "mont-blanc": { lift: 0.28, step: 0.3, margin: 0.55, wet: 0.15 },
    poire: { lift: 0.5, step: 0.4, margin: 0.5, wet: 0.7, rough: 0.3 },
  };
