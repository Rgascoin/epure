import { Color, type Group } from "three";
import { type P3, grid } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, lerp, noise, seeded, smooth } from "../math";

/** A blini of 6 cm. */
export const BLINI = { r: 0.32, h: 0.085 };

const [RAW, SET, GOLD, DARK, RIM] = ["#f1dcae", "#e6cd98", "#bb7a35", "#8f5220", "#ecd09a"].map((c) => new Color(c));

export interface BliniState {
  /** From the spoonful (0) to the round it settles in (1). */
  spread: number;
  /** How set the upper face is: matt, and full of burst bubbles. */
  set: number;
  /** Colour of each face, from 0 to 1. */
  under: number;
  over: number;
}

/** One blini, that can be cooked. Its origin is the middle of its foot. */
export function blini(kit: Kit, parent: Group, seed: number) {
  const rand = seeded(seed * 31 + 7);
  const holes = Array.from({ length: 22 }, () => {
    const [a, d] = [rand() * TAU, Math.sqrt(rand()) * 0.84];
    return { x: Math.cos(a) * d, z: Math.sin(a) * d, r: 0.035 + rand() * 0.05, when: rand() * 0.75 };
  });
  const pit = (x: number, z: number, set: number) => {
    let k = 0;
    for (const h of holes) {
      const on = clamp((set - h.when) / 0.2);
      if (on > 0) k = Math.max(k, on * (1 - smooth(clamp(Math.hypot(x - h.x, z - h.z) / h.r - 0.35))));
    }
    return k;
  };
  const at =
    (s: BliniState) =>
    (u: number, v: number): P3 => {
      const top = u < 0.62;
      const e = top ? u / 0.62 : (1 - u) / 0.38;
      const a = v * TAU;
      const edge = 1 + 0.09 * (noise(Math.cos(a) * 1.3 + seed * 5, Math.sin(a) * 1.3) - 0.5) * 2;
      const R = BLINI.r * lerp(0.42, 1, s.spread) * edge;
      const H = BLINI.h * lerp(2.1, 1, s.spread) * lerp(0.8, 1.12, s.set);
      const [x, z] = [Math.cos(a) * e, -Math.sin(a) * e];
      const dome = Math.pow(Math.max(0, 1 - Math.pow(e, lerp(2.4, 5, s.spread))), 0.5);
      const y = top
        ? H * (0.42 + 0.58 * dome) - 0.02 * pit(x, z, s.set) + 0.006 * (fbm(x * 5 + seed, z * 5) - 0.5)
        : H * 0.42 * smooth(clamp((e - 0.72) / 0.28));
      return [x * R, y, z * R];
    };
  const c = new Color();
  const paint =
    (s: BliniState) =>
    (u: number, v: number): Color => {
      const top = u < 0.62;
      const e = top ? u / 0.62 : (1 - u) / 0.38;
      const a = v * TAU;
      const [x, z] = [Math.cos(a) * e, -Math.sin(a) * e];
      c.copy(RAW).lerp(SET, s.set);
      const k = top ? s.over : s.under;
      if (top) c.lerp(DARK, 0.24 * pit(x, z, s.set) * (1 - k));
      if (k > 0) {
        // Even in the middle, with the pale ring of what never touched the iron.
        const spots = fbm(x * 3.4 + seed * 9, z * 3.4 + (top ? 4 : 0));
        const met = smooth(clamp((0.97 - e) / 0.16));
        c.lerp(RIM, k * (1 - met)).lerp(GOLD, k * met * clamp(0.55 + spots * 0.7));
        c.lerp(DARK, k * met * 0.7 * smooth(clamp((spots - 0.5) / 0.3)));
      }
      return c;
    };
  const start: BliniState = { spread: 1, set: 1, under: 1, over: 0 };
  const geometry = grid(30, 44, at(start), { wrap: true, flat: true, paint: paint(start) });
  const mesh = kit.mesh(
    geometry,
    kit.food("blini", { painted: true, rough: 0.55, wet: 0.3, relief: 0.7, cells: 26 }),
    parent,
  );
  return {
    mesh,
    draw: (s: BliniState) => geometry.reshape(at(s), paint(s)),
  };
}

/** A small spoonful of cream, with the curl the spoon leaves. */
export const dollop = (seed: number) =>
  grid(
    22,
    36,
    (u, v) => {
      const a = v * TAU;
      const r = 0.2 * u * (1 + 0.12 * (noise(Math.cos(a) * 1.4 + seed * 3, Math.sin(a) * 1.4) - 0.5) * 2);
      const swirl = 0.016 * Math.sin(u * 17 - a) * Math.sin(Math.PI * u);
      const y = 0.1 * Math.pow(Math.max(0, 1 - Math.pow(u, 2.6)), 0.6) + 0.05 * Math.exp(-Math.pow(u / 0.2, 2)) + swirl;
      return [Math.cos(a) * r + 0.035 * Math.exp(-Math.pow(u / 0.2, 2)), y, -Math.sin(a) * r];
    },
    { wrap: true, flat: true },
  );

/** A slice of smoked salmon, gathered into a loose fold. */
export function fold(seed: number) {
  const [flesh, fat] = [new Color("#ee7a4a"), new Color("#f9bd9d")];
  const c = new Color();
  const T = 0.011;
  return grid(
    110,
    18,
    (u, v) => {
      // Up one face of the ribbon, then down the other.
      const w = v < 0.5 ? v * 2 : (1 - v) * 2;
      const side = v < 0.5 ? 1 : -1;
      const a = u * TAU * 1.55 + seed * 1.7;
      const r = 0.035 + 0.125 * Math.pow(u, 0.8) + 0.018 * Math.sin(a * 2.6 + seed) + 0.045 * w * u;
      const h = (0.21 - 0.09 * u) * (1 + 0.22 * Math.sin(a * 1.9 + seed * 2));
      const thick = side * T * Math.min(1, Math.min(u, 1 - u) * 18);
      return [Math.cos(a) * (r + thick), h * w, -Math.sin(a) * (r + thick)];
    },
    {
      wrap: true,
      paint: (u, v) => {
        const w = v < 0.5 ? v * 2 : (1 - v) * 2;
        const line = Math.pow(0.5 + 0.5 * Math.sin((u * 13 + w * 1.6 + noise(u * 5, w * 2) * 0.8) * TAU * 0.75), 5);
        return c.copy(flesh).lerp(fat, 0.75 * line);
      },
    },
  );
}
export const foldMaterial = (kit: Kit) =>
  kit.food("salmon fold", { painted: true, rough: 0.34, wet: 0.6, relief: 0.25, cells: 14 });
