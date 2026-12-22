import { Color, type Object3D, Vector3 } from "three";
import { type P3, grid, roundedRect, tube } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, lerp, noise, seeded, smooth } from "../math";

/** A slice of sandwich bread, 10 cm wide, and what goes between two of them. */
export const BREAD = { hw: 0.5, h: 0.13 };
/** Thickness of a filling once it has melted. */
export const FILLING = 0.13;
const CORNER = 0.13;

/** An outline, walked from 0 to 1, and whether a point of it was cut by the knife. */
export interface Outline {
  at: (v: number) => [number, number];
  cut: (v: number) => number;
  centre: [number, number];
}
export const WHOLE: Outline = {
  at: (v) => roundedRect(v, BREAD.hw, BREAD.hw, CORNER),
  cut: () => 0,
  centre: [0, 0],
};

/** Half a slice, cut along the diagonal: `side` 1 is the one that lies to the right. */
export function half(side: 1 | -1): Outline {
  const n = 400;
  const arc: Array<[number, number]> = [];
  // The part of the outline on this side of the diagonal, then the straight cut.
  const start = side > 0 ? 0.375 : 0.875;
  const from = roundedStart(start);
  for (let i = 0; i <= n; i++) {
    const p = roundedRect(from - (i / n) * 0.5, BREAD.hw, BREAD.hw, CORNER);
    arc.push(p);
  }
  const lengths = [0];
  for (let i = 1; i <= n; i++)
    lengths.push(lengths[i - 1] + Math.hypot(arc[i][0] - arc[i - 1][0], arc[i][1] - arc[i - 1][1]));
  const [a, b] = [arc[n], arc[0]];
  const straight = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const total = lengths[n] + straight;
  const share = lengths[n] / total;
  const centre: [number, number] = [0, 0];
  for (const p of arc) {
    centre[0] += (p[0] / arc.length) * 0.85;
    centre[1] += (p[1] / arc.length) * 0.85;
  }
  return {
    at(v) {
      const s = (((v % 1) + 1) % 1) * total;
      if (s >= lengths[n]) {
        const k = (s - lengths[n]) / straight;
        return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
      }
      const i = Math.min(n - 1, Math.floor((s / lengths[n]) * n));
      return arc[i];
    },
    cut: (v) => (v > share + 0.002 && v < 0.998 ? 1 : 0),
    centre,
  };
}
/** Where the outline crosses the diagonal x = −z, on the back right corner or on the front left one. */
function roundedStart(near: number) {
  let [best, far] = [near, 9];
  for (let i = 0; i <= 400; i++) {
    const v = near - 0.25 + (i / 400) * 0.5;
    const [x, z] = roundedRect(v, BREAD.hw, BREAD.hw, CORNER);
    const d = Math.abs(x + z);
    const right = near < 0.5 ? x > 0 : x < 0;
    if (right && d < far) [best, far] = [v, d];
  }
  return best;
}

const CRUMB = new Color("#f9edd3");
const RIND = new Color("#c4803f");
const BUTTER = new Color("#fbdd7c");
const GOLD = new Color("#dd9c43");
const TOAST = new Color("#9c5a24");
const tone = new Color();

const SIDES = 96;
/** From the middle of the underside to the middle of the top: [share of the outline, height]. */
const PROFILE: Array<[number, number]> = [
  ...[0, 0.08, 0.16, 0.24, 0.32, 0.4, 0.48, 0.56, 0.64, 0.72, 0.8, 0.86, 0.92].map((r): [number, number] => [r, 0]),
  [0.965, 0.008],
  [0.995, 0.03],
  [1, 0.065],
  [0.995, 0.1],
  [0.965, 0.122],
  ...[0.92, 0.86, 0.8, 0.72, 0.64, 0.56, 0.48, 0.4, 0.32, 0.24, 0.16, 0.08, 0].map((r): [number, number] => [r, 0.13]),
];

export interface SliceState {
  /** The butter follows the knife, from left to right: 0 none, 1 everywhere. */
  butter?: number;
  /** Browning of the top and of the underside. */
  top?: number;
  under?: number;
}

/** A slice of bread, its underside at the origin. */
export function slice(kit: Kit, parent: Object3D, outline: Outline, seed: number) {
  const [cx, cz] = outline.centre;
  let state: Required<SliceState> = { butter: 0, top: 0, under: 0 };
  const buttered = (x: number, z: number) =>
    smooth(clamp((lerp(-0.62, 0.62, state.butter) - x + 0.07 * (noise(z * 9 + seed * 3) - 0.5)) / 0.07)) *
    (state.butter > 0 ? 1 : 0);
  const at = (u: number, v: number): P3 => {
    const [r, y] = PROFILE[Math.round(u * (PROFILE.length - 1))];
    const [ox, oz] = outline.at(v);
    const [x, z] = [lerp(cx, ox, r), lerp(cz, oz, r)];
    const top = y > 0.1 ? 1 : 0;
    const ridges = buttered(x, z) * top * (0.008 + 0.006 * Math.sin(z * 34 + x * 5));
    return [x, y + top * 0.012 * (fbm(x * 5 + seed, z * 5) - 0.5) + ridges * smooth(clamp((1 - r) / 0.08)), z];
  };
  const paint = (u: number, v: number, p: P3) => {
    const [r, y] = PROFILE[Math.round(u * (PROFILE.length - 1))];
    const [x, z] = [p[0], p[2]];
    const wall = r > 0.95 && y > 0 && y < BREAD.h ? 1 : 0;
    const pores = noise(x * 30 + seed * 7, z * 30, y * 40);
    tone.copy(CRUMB).multiplyScalar(pores > 0.7 ? 0.93 : 1);
    if (outline.cut(v) && r > 0.9) return tone;
    const rim = outline.cut(v) ? 0 : smooth(clamp((r - 0.93) / 0.05));
    if (wall || rim) tone.lerp(RIND, rim * (wall ? 0.95 : 0.55));
    const up = y > 0.066;
    if (up) tone.lerp(BUTTER, buttered(x, z) * 0.8);
    const k = up ? state.top : state.under;
    if (k > 0) {
      const spots = fbm(x * 7 + seed * 5, z * 7 + (up ? 0 : 9));
      tone.lerp(GOLD, smooth(clamp(k * 1.7 - (0.6 - spots) * 0.9)) * 0.95);
      tone.lerp(TOAST, smooth(clamp((k - 0.35) * 1.3)) * smooth(clamp((spots - 0.36) * 2.6)) * 0.75);
      tone.lerp(TOAST, 0.35 * k * smooth(clamp((r - 0.8) / 0.15)));
    }
    return tone;
  };
  const geometry = grid(PROFILE.length - 1, SIDES, at, { wrap: true, flat: true, paint });
  kit.mesh(geometry, kit.food("toast", { painted: true, rough: 0.72, relief: 1.1, cells: 34 }), parent);
  let known = "";
  return (s: SliceState) => {
    state = { butter: 0, top: 0, under: 0, ...s };
    const key = `${state.butter}/${state.top}/${state.under}`;
    if (key === known) return;
    known = key;
    geometry.reshape(at, paint);
  };
}

/** Béchamel on a slice: a spoonful that spreads, and stops 5 mm from the edge. `spread` from 0 to 1. */
export function bechamel(kit: Kit, parent: Object3D, seed: number) {
  const at =
    (k: number) =>
    (u: number, v: number): P3 => {
      const [x, z] = WHOLE.at(v);
      const a = v * TAU;
      const wide = lerp(0.3, 0.89 + 0.05 * (noise(Math.cos(a) * 2 + seed, Math.sin(a) * 2) - 0.5), k);
      // Round as it leaves the spoon, square once spread.
      const l = Math.hypot(x, z);
      const round = lerp(BREAD.hw / l, 1, smooth(k));
      const [px, pz] = [x * round * wide * u, z * round * wide * u];
      const h = lerp(0.15, 0.045, k) * Math.pow(1 - Math.pow(u, 5), 0.6);
      return [px, h * (1 + 0.22 * Math.sin(px * 20 + 4 * Math.sin(pz * 5 + seed)) * k * (1 - u * u)), pz];
    };
  const geometry = grid(18, 72, at(0), { wrap: true, flat: true });
  const mesh = kit.mesh(
    geometry,
    kit.food("bechamel", { color: "#fbf0d6", rough: 0.32, wet: 0.6, relief: 0.15 }),
    parent,
  );
  let known = 0;
  return (k: number, visible = true) => {
    mesh.visible = visible;
    if (k !== known) geometry.reshape(at((known = k)));
  };
}

/** A slice of ham folded to the size of the bread: two leaves and the fold that joins them. */
export function ham(kit: Kit, parent: Object3D, seed: number) {
  const [pink, fat] = [new Color("#ee9f94"), new Color("#fae3d8")];
  const [w, d] = [0.49, 0.46];
  const geometry = grid(
    44,
    30,
    (u, v) => {
      const s = u * 2;
      const fold = 0.035;
      const z = (v - 0.5) * 2 * d * (1 + 0.04 * Math.sin(u * 13 + seed));
      const wave = 0.022 * Math.sin(z * 9 + seed * 2 + u * 7) + 0.016 * Math.sin(u * 23 + seed);
      if (s < 0.95) return [lerp(-w, w - fold, s / 0.95), 0.016 + wave * 0.5, z];
      if (s > 1.05) return [lerp(w - fold, -w * 0.94, (s - 1.05) / 0.95), 0.016 + fold * 1.5 + wave, z];
      const a = ((s - 0.95) / 0.1) * Math.PI - Math.PI / 2;
      return [w - fold + Math.cos(a) * fold, 0.016 + fold * 0.75 * (1 + Math.sin(a)) + wave * 0.7, z];
    },
    {
      paint: (u, v, p) => {
        tone.copy(pink).lerp(fat, 0.35 * smooth(clamp((fbm(p[0] * 6 + seed * 3, p[2] * 6 + u) - 0.5) * 4)));
        return tone.lerp(fat, smooth(clamp((Math.abs(v - 0.5) * 2 - 0.9) / 0.06)) * 0.9);
      },
    },
  );
  return kit.mesh(geometry, kit.food("ham", { painted: true, rough: 0.38, wet: 0.5, relief: 0.3 }), parent);
}

const SAUCE = new Color("#fbf0d6");
const CHEESE = new Color("#f6cd68");
const CHEESE_DARK = new Color("#d18f38");
const HAM = new Color("#e8948a");

/**
 * What lies between two slices, seen from the side: sauce, cheese, ham, cheese.
 * Melting, the cheese bulges out and runs down the crust.
 */
export function melted(kit: Kit, parent: Object3D, outline: Outline, seed: number) {
  const [cx, cz] = outline.centre;
  const n = 24;
  const rand = seeded(seed * 31 + 7);
  // The runs are set on the whole slice: a croque and its two halves then show the same ones.
  const runs = Array.from({ length: 11 }, (_, i) => {
    const [x, z] = WHOLE.at((i + 0.2 + 0.6 * rand()) / 11);
    return { x, z, wide: 0.05 + 0.035 * rand(), long: 0.25 + 0.75 * rand() * rand() };
  });
  /** How far the cheese has run at this point of the edge: a rounded tongue, joined to its neighbours by a soft hem. */
  const run = (x: number, z: number) => {
    let far = 0.1 * noise(x * 7 + seed, z * 7);
    for (const r of runs) {
      const d = Math.hypot(x - r.x, z - r.z) / r.wide;
      if (d < 1.6)
        far = Math.max(far, r.long * (d < 1 ? 0.25 + 0.75 * Math.sqrt(1 - d * d) : 0.25 * smooth((1.6 - d) / 0.6)));
    }
    return far;
  };
  const at =
    (k: number, over: boolean) =>
    (u: number, v: number): P3 => {
      const [ox, oz] = outline.at(v);
      const cut = outline.cut(v);
      const l = Math.hypot(ox - cx, oz - cz);
      const drip = cut ? 0 : smooth(clamp((k - 0.35) / 0.65)) * run(ox, oz);
      const bulge = cut ? 0.004 : lerp(-0.035, 0.012, k) + 0.022 * drip;
      const y = lerp(FILLING + 0.012, -0.012 - 0.14 * drip, u);
      const belly = Math.sin(Math.PI * clamp((FILLING - y) / (FILLING + 0.15 * drip + 0.001)));
      const out = bulge * (0.45 + 0.55 * belly) + (y < 0 ? 0.012 : 0);
      return [ox + ((ox - cx) / l) * out, over ? FILLING - y : y, oz + ((oz - cz) / l) * out];
    };
  const paint =
    (k: number) =>
    (u: number, v: number, p: P3): Color => {
      const cut = outline.cut(v);
      const y = p[1] / FILLING + (cut ? 0.2 : 0.12) * (fbm(p[0] * 7 + seed, p[2] * 7) - 0.5);
      if (y > 0.86) tone.copy(SAUCE);
      else if (y > 0.62) tone.copy(CHEESE);
      else if (y > 0.36) tone.copy(HAM);
      else if (y > 0.12 || y < 0) tone.copy(CHEESE);
      else tone.copy(SAUCE);
      if (!cut) tone.lerp(CHEESE, 0.8 * k);
      return tone.lerp(
        CHEESE_DARK,
        cut ? 0 : 0.3 * k * smooth(clamp((fbm(p[0] * 11, p[2] * 11, p[1] * 8) - 0.45) * 4)),
      );
    };
  const geometry = grid(n, SIDES * 6, at(0, false), { wrap: true, paint: paint(0) });
  kit.mesh(geometry, kit.food("croque filling", { painted: true, rough: 0.3, wet: 0.6, relief: 0.3 }), parent);
  let known = 0;
  /** `over`: the croque has been turned, so that it runs down the other way. */
  return (k: number, over = false) => {
    if (k !== known) geometry.reshape(at(k, over), paint((known = k)));
  };
}

/** Threads of cheese between two points that part, from `a` to `b`. */
export function threads(kit: Kit, parent: Object3D, ends: Array<{ a: Vector3; b: Vector3; luck: number }>) {
  const material = kit.food("strand", { color: "#fbe0a0", rough: 0.25, wet: 0.8, relief: 0.2 });
  const scratch = {
    p: new Vector3(),
    q: new Vector3(),
    n: new Vector3(),
    b: new Vector3(),
    up: new Vector3(0.1, 1, 0.2).normalize(),
  };
  const items = ends.map((e) => {
    const geometry = grid(24, 8, (u, v) => [u, v, 0], { wrap: true });
    return { ...e, geometry, mesh: kit.mesh(geometry, material, parent) };
  });
  /** `move` takes the far ends along; a thread breaks once it is longer than its luck allows. */
  return (move: (p: Vector3) => Vector3) => {
    for (const { a, b, luck, geometry, mesh } of items) {
      const far = move(b.clone());
      const long = far.distanceTo(a);
      const limit = 0.22 + luck * 0.45;
      mesh.visible = long > 0.02 && long < limit;
      if (!mesh.visible) continue;
      const thin = 0.03 * (0.6 + luck * 0.6) * Math.pow(1 - long / (limit + 0.08), 0.8) + 0.004;
      geometry.reshape(
        tube(
          (u, out) => out.lerpVectors(a, far, u).setY(lerp(a.y, far.y, u) - 0.22 * long * Math.sin(Math.PI * u)),
          (u) => thin * (0.6 + 2 * Math.pow(Math.abs(2 * u - 1), 4)),
          scratch,
        ),
      );
    }
  };
}
