import { type BufferAttribute, Color, CylinderGeometry, Group, SphereGeometry, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { grid, soften, type P3 } from "../geometry";
import type { Kit } from "../kit";
import { CHEESE } from "./reblochon";
import { TAU, clamp, fbm, lerp, noise, smooth } from "../math";

const mix = (a: Color, b: Color, t: number) => a.clone().lerp(b, clamp(t));

/* -------------------------------- potatoes -------------------------------- */

const SKIN = new Color("#dcb273");
const SKIN_DARK = new Color("#a9773f");
const FLESH = new Color("#f8dd93");
const FLESH_PALE = new Color("#fdefc4");
const EDGE = new Color("#f0c874");

/** The body of a potato lying along x: `u` from one end to the other, `v` round it. */
export function potatoPoint(u: number, v: number, seed: number, L: number, R: number): P3 {
  const k = Math.abs(2 * u - 1);
  const r = R * Math.sqrt(Math.max(0, 1 - Math.pow(k, 2.5)));
  const a = v * TAU;
  const lump = 1 + 0.13 * (noise(u * 2.6 + seed, Math.cos(a) * 1.1 + 4, Math.sin(a) * 1.1 + 4) - 0.5) * 2;
  const bow = 0.05 * R * Math.sin(u * Math.PI);
  return [(u - 0.5) * L, Math.cos(a) * r * lump * 0.94 + bow, Math.sin(a) * r * lump];
}

const skinPaint =
  (seed: number, skin = SKIN, dark = SKIN_DARK) =>
  (u: number, v: number, p: P3) => {
    const patch = fbm(p[0] * 5 + seed, p[1] * 5, p[2] * 5);
    const eye = noise(p[0] * 13 + seed * 3, p[1] * 13, p[2] * 13);
    return mix(mix(skin, dark, smooth(clamp((patch - 0.42) * 2.4)) * 0.55), dark, eye > 0.83 ? 0.7 : 0);
  };

export function potato(kit: Kit, seed: number, L = 0.95, R = 0.33) {
  return kit.mesh(
    grid(34, 40, (u, v) => potatoPoint(u, v, seed, L, R), { wrap: true, paint: skinPaint(seed) }),
    kit.food("potato skin", { painted: true, rough: 0.72, relief: 1.6, cells: 22 }),
  );
}
export const potatoGeometry = (seed: number, L = 0.95, R = 0.33, skin?: string, dark?: string) =>
  grid(26, 30, (u, v) => potatoPoint(u, v, seed, L, R), {
    wrap: true,
    paint: skinPaint(seed, skin ? new Color(skin) : SKIN, dark ? new Color(dark) : SKIN_DARK),
  });
export const potatoSkinMaterial = (kit: Kit) =>
  kit.food("potato skin", { painted: true, rough: 0.72, relief: 1.6, cells: 22 });
export const potatoFleshMaterial = (kit: Kit) =>
  kit.food("potato flesh", { painted: true, rough: 0.5, wet: 0.35, relief: 0.7, cells: 18 });

/** One round of a peeled potato, cut between `u0` and `u1`: side and two faces. */
export function potatoRound(
  seed: number,
  u0: number,
  u1: number,
  L: number,
  R: number,
  steps = 6,
  look?: { pale: string; flesh: string; side?: string },
) {
  const [pale, inside] = [look ? new Color(look.pale) : FLESH_PALE, look ? new Color(look.flesh) : FLESH];
  const edge = look ? inside.clone().multiplyScalar(0.9) : EDGE;
  const coat = look?.side ? new Color(look.side) : inside;
  const at = (u: number, v: number) => potatoPoint(u, v, seed, L, R);
  const side = grid(steps, 40, (u, v) => at(lerp(u0, u1, u), v), {
    wrap: true,
    paint: (_u, _v, p) =>
      mix(coat, look?.side ? coat.clone().multiplyScalar(0.8) : edge, fbm(p[0] * 6 + seed, p[1] * 6, p[2] * 6) * 0.55),
  });
  // Its normals are those of the whole potato: before the cut, the rounds must not show.
  const normal = side.getAttribute("normal") as BufferAttribute;
  for (let i = 0; i <= steps; i++) {
    for (let j = 0; j <= 40; j++) {
      const [u, v] = [lerp(u0, u1, i / steps), (j % 40) / 40];
      const [a, b, c, d] = [
        at(Math.max(0, u - 0.004), v),
        at(Math.min(1, u + 0.004), v),
        at(u, v - 0.004),
        at(u, v + 0.004),
      ];
      const [e, f] = [new Vector3(...b).sub(new Vector3(...a)), new Vector3(...d).sub(new Vector3(...c))];
      e.cross(f).normalize();
      const k = i * 41 + j;
      if (e.x * normal.getX(k) + e.y * normal.getY(k) + e.z * normal.getZ(k) < 0) e.negate();
      normal.setXYZ(k, e.x, e.y, e.z);
    }
  }
  const face = (u: number, flip: boolean) =>
    grid(
      9,
      40,
      (s, v) => {
        const p = at(u, v);
        const c = at(u, 0)[1] - Math.hypot(at(u, 0)[1], 0);
        return [p[0], lerp(c, p[1], s), p[2] * s];
      },
      {
        wrap: true,
        flip,
        paint: (s, _v, p) =>
          mix(
            mix(pale, inside, smooth(clamp((s - 0.62) / 0.3))),
            edge,
            0.35 * fbm(p[1] * 9 + seed, p[2] * 9) + (s > 0.97 ? 0.3 : 0),
          ),
      },
    );
  return mergeGeometries([side, face(u0, true), face(u1, false)]);
}

/** A ready-made round of potato, about 1 cm thick, lying flat (its axis is y). */
export function roundGeometry(seed: number, r = 0.27, h = 0.11, centre?: string, edge?: string) {
  const [pale, flesh] = [centre ? new Color(centre) : FLESH_PALE, edge ? new Color(edge) : FLESH];
  const rim = edge ? flesh.clone().multiplyScalar(0.86) : EDGE;
  const profile = soften(
    [
      [0, -h / 2],
      [r, -h / 2],
      [r, h / 2],
      [0, h / 2],
    ],
    0.03,
    3,
  );
  const n = profile.length - 1;
  return grid(
    n,
    30,
    (u, v) => {
      const [pr, y] = profile[Math.round(u * n)];
      const a = v * TAU;
      const k = 1 + 0.16 * (noise(Math.cos(a) + seed * 7, Math.sin(a) + 3) - 0.5) * 2;
      return [Math.cos(a) * pr * k, y, -Math.sin(a) * pr * k];
    },
    {
      wrap: true,
      flat: true,
      paint: (_u, _v, p) => {
        const d = Math.hypot(p[0], p[2]) / r;
        return mix(
          mix(pale, flesh, smooth(clamp((d - 0.55) / 0.4))),
          rim,
          0.45 * fbm(p[0] * 7 + seed, p[2] * 7) + (d > 0.9 ? 0.25 : 0),
        );
      },
    },
  );
}

/**
 * A strip of skin that comes off as `progress` goes from 0 to 1: the part behind
 * the blade curls up. `v0`–`v1` is the slice of the potato it covers.
 */
export function peelStrip(
  seed: number,
  L: number,
  R: number,
  v0: number,
  v1: number,
  look?: { skin: string; dark: string },
) {
  const tint = look ? skinPaint(seed, new Color(look.skin), new Color(look.dark)) : skinPaint(seed);
  const rho = 0.17;
  const at =
    (progress: number) =>
    (u: number, w: number): P3 => {
      const v = lerp(v0, v1, w);
      const grown = (q: number): P3 => {
        const p = potatoPoint(clamp(q, 0.02, 0.98), v, seed, L, R);
        return [p[0] * 1.02, p[1] * 1.045, p[2] * 1.045];
      };
      const q = lerp(0.02, 0.98, u);
      if (q >= progress) return grown(q);
      const base = grown(progress);
      const a = v * TAU;
      const s = (progress - q) * L;
      const r = rho + s * 0.045;
      const turn = s / r;
      const out = r * (1 - Math.cos(turn)) + 0.012;
      return [base[0] - Math.sin(turn) * r, base[1] + Math.cos(a) * out, base[2] + Math.sin(a) * out];
    };
  const geometry = grid(46, 10, at(0), {
    paint: (u, w) => tint(u, w, potatoPoint(lerp(0.02, 0.98, u), lerp(v0, v1, w), seed, L, R)),
  });
  return { geometry, peel: (progress: number) => geometry.reshape(at(progress)) };
}

/* --------------------------------- lardons -------------------------------- */

/** A small stick of smoked bacon: rounded edges, layers of lean and fat along its length. */
export function lardonGeometry(seed: number, raw = "#e88f84", inner?: string) {
  const lean0 = new Color(raw);
  const deep = lean0.clone().multiplyScalar(0.72);
  const fat = inner ? new Color(inner) : lean0;
  const [a, b, c] = [0.19, 0.062, 0.072];
  const round = (v: number, e: number) => Math.sign(v) * Math.pow(Math.abs(v), e);
  return grid(
    26,
    32,
    (u, v) => {
      const k = -Math.cos(u * Math.PI);
      const x = round(k, 0.45) * a;
      const girth = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x / a), 7)), 1 / 7);
      const w = v * TAU;
      const y = round(Math.sin(w), 0.42) * b * girth;
      const z = round(Math.cos(w), 0.42) * c * girth;
      const lump = 1 + 0.22 * (noise(x * 14 + seed * 7, y * 14, z * 14) - 0.5);
      return [x, y * lump + 0.03 * Math.sin(x * 10 + seed * 4), z * lump + 0.018 * Math.sin(x * 8 + seed)];
    },
    {
      wrap: true,
      paint: (_u, _v, p) => {
        const y = p[1] - 0.03 * Math.sin(p[0] * 10 + seed * 4);
        const wave = (fbm(p[0] * 7 + seed * 5, p[2] * 5 + 3) - 0.5) * 0.07;
        const layer = Math.abs(((y + wave + 0.02 * (seed % 3) + 0.2) % 0.068) - 0.034);
        const lean = mix(lean0, deep, fbm(p[0] * 12, y * 20, p[2] * 12 + seed) * 1.2 - 0.1);
        return mix(lean, fat, 1 - smooth(clamp((layer - 0.009) / 0.008)));
      },
    },
  );
}
export const lardonMaterial = (kit: Kit) =>
  kit.food("lardon", { painted: true, rough: 0.42, wet: 0.55, relief: 0.8, cells: 20 });

/* --------------------------------- onions --------------------------------- */

const ONION = new Color("#d58a3c");
const ONION_LINE = new Color("#9c5520");

export function onion(kit: Kit, r = 0.42) {
  const g = new Group();
  kit.mesh(
    grid(
      40,
      64,
      (u, v) => {
        const a = u * Math.PI;
        const neck = Math.exp(-Math.pow(u / 0.1, 2)) * 0.3 * r;
        const s = Math.pow(Math.sin(a), 0.82) * r + (u < 0.03 ? 0 : neck * 0.25);
        const rib = 1 + 0.012 * Math.sin(v * TAU * 14);
        return [Math.cos(v * TAU) * s * rib, Math.cos(a) * r * 0.86 + neck + r * 0.86, Math.sin(v * TAU) * s * rib];
      },
      {
        wrap: true,
        paint: (u, v) => {
          const vein = Math.pow(Math.abs(Math.sin(v * TAU * 13 + noise(v * 20, u * 3))), 7);
          return mix(mix(ONION, ONION_LINE, vein * 0.55), ONION_LINE, u < 0.09 || u > 0.95 ? 0.55 : 0);
        },
      },
    ),
    kit.food("onion skin", { painted: true, rough: 0.34, wet: 0.5, relief: 0.3 }),
    g,
  );
  return g;
}

/** A thin slice of onion: an arc, thicker in its middle. */
export function onionSliver(seed: number, raw = "#ffffff") {
  const colour = new Color(raw);
  const r = 0.27 + 0.1 * noise(seed * 3.3);
  const sweep = 2 + noise(seed * 7.7) * 0.9;
  return grid(
    24,
    8,
    (u, v) => {
      const a = (u - 0.5) * sweep;
      const w = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), 3)));
      const c = v * TAU;
      const rr = r + Math.cos(c) * 0.02 * w;
      return [Math.cos(a) * rr - r * 0.8, Math.sin(c) * 0.048 * w + 0.03 * Math.sin(a * 2 + seed), Math.sin(a) * rr];
    },
    { wrap: true, paint: () => colour },
  );
}
export const onionMaterial = (kit: Kit) =>
  kit.mat("onion slivers", () => ({
    color: "#ffffff",
    roughness: 0.3,
    clearcoat: 0.7,
    clearcoatRoughness: 0.2,
    transparent: false,
    side: 2,
  }));

/* ----------------------------- garlic and butter --------------------------- */

export function garlicHalf(kit: Kit) {
  const g = new Group();
  const m = kit.food("garlic", { color: "#f7efd9", rough: 0.4, wet: 0.5, relief: 0.3 });
  const half = kit.mesh(new SphereGeometry(0.17, 28, 16, 0, TAU, 0, Math.PI / 2), m, g);
  half.scale.set(1.45, 0.8, 0.85);
  const face = kit.mesh(
    new CylinderGeometry(0.17, 0.17, 0.01, 28),
    kit.food("garlic cut", { color: "#fffbe9", rough: 0.25, wet: 0.8 }),
    g,
  );
  face.scale.set(1.42, 1, 0.82);
  return g;
}

export function garlicBulb(kit: Kit) {
  const g = new Group();
  kit.mesh(
    grid(
      30,
      60,
      (u, v) => {
        const a = u * Math.PI;
        const lobes = 1 + 0.09 * Math.abs(Math.sin(v * TAU * 3.5)) * Math.sin(a);
        const s = Math.pow(Math.sin(a), 0.75) * 0.3 * lobes;
        return [
          Math.cos(v * TAU) * s,
          0.24 + Math.cos(a) * 0.24 + Math.exp(-Math.pow(u / 0.09, 2)) * 0.2,
          Math.sin(v * TAU) * s,
        ];
      },
      {
        wrap: true,
        paint: (u, v) =>
          mix(new Color("#f5ecdf"), new Color("#c9a0a8"), Math.pow(Math.abs(Math.sin(v * TAU * 12)), 8) * 0.5),
      },
    ),
    kit.food("garlic skin", { painted: true, rough: 0.55, relief: 0.4 }),
    g,
  );
  return g;
}

export function butter(kit: Kit, w = 0.5, h = 0.2, d = 0.3) {
  return kit.mesh(
    new RoundedBoxGeometry(w, h, d, 4, 0.03),
    kit.food("butter", { color: "#f9dc78", rough: 0.38, wet: 0.3, relief: 0.4, cells: 8 }),
  );
}

/* -------------------------------- reblochon ------------------------------- */

export const CRUST = new Color("#e6ac6c");
const CRUST_DEEP = new Color("#cd8548");
const BLOOM = new Color("#f8ecd8");
export const PASTE = new Color("#fef3d3");
const PASTE_DEEP = new Color("#f6dfa6");

/** The washed rind: orange, dusted with a white bloom, marked by the cloth. */
export function rindTint(x: number, z: number, seed: number) {
  const bloom = smooth(clamp((fbm(x * 3.2 + seed, z * 3.2 + 4) - 0.36) * 3.1));
  const weave = 0.5 + 0.25 * (Math.sin(x * 74) + Math.sin(z * 74));
  return mix(mix(CRUST, CRUST_DEEP, fbm(x * 6, z * 6 + seed) * 0.8), BLOOM, bloom * 0.62 + (weave > 0.86 ? 0.12 : 0));
}

/**
 * Half of a reblochon cut in its thickness: rind on one side (up) and round the
 * edge, paste under it. Its origin is the centre of the cut face.
 */
export function cheeseHalf(kit: Kit, seed: number) {
  const g = new Group();
  const { r, h } = CHEESE;
  const t = h / 2;
  const profile = soften(
    [
      [r - 0.02, 0],
      [r, 0.03],
      [r - 0.015, t],
      [0, t + 0.012],
    ],
    0.075,
    7,
  );
  const n = profile.length - 1;
  const rind = grid(
    n + 26,
    84,
    (u, v) => {
      const i = Math.min(n, Math.round(u * (n + 26)));
      const over = Math.max(0, Math.round(u * (n + 26)) - (n - 1)) / 27;
      const [pr, y] = i < n ? profile[i] : [lerp(profile[n - 1][0], 0, over), t + 0.012 * over];
      const a = v * TAU;
      const [x, z] = [Math.cos(a) * pr, -Math.sin(a) * pr];
      return [x, y + 0.014 * (fbm(x * 5 + seed, z * 5) - 0.5), z];
    },
    {
      wrap: true,
      flat: true,
      paint: (_u, _v, p) => mix(rindTint(p[0], p[2], seed), CRUST_DEEP, p[1] < t * 0.6 ? 0.22 : 0),
    },
  );
  kit.mesh(rind, kit.food("rind", { painted: true, rough: 0.74, relief: 1.5, cells: 34 }), g);
  const cut = grid(
    16,
    84,
    (u, v) => {
      const a = v * TAU;
      const [x, z] = [Math.cos(a) * u * (r - 0.02), -Math.sin(a) * u * (r - 0.02)];
      return [x, 0.004 * (fbm(x * 9, z * 9) - 0.5), z];
    },
    {
      wrap: true,
      flat: true,
      paint: (u, _v, p) => {
        const hole = noise(p[0] * 11 + seed * 3, p[2] * 11);
        return mix(
          mix(PASTE, PASTE_DEEP, 0.4 * fbm(p[0] * 4, p[2] * 4) + (u > 0.93 ? 0.5 : 0)),
          PASTE_DEEP,
          hole > 0.84 ? 0.75 : 0,
        );
      },
    },
  );
  kit.mesh(cut, kit.food("paste", { painted: true, rough: 0.4, wet: 0.35, relief: 0.5, cells: 9 }), g);
  return g;
}

/** The green pastille of a « fermier » reblochon. */
export function pastille(kit: Kit) {
  const m = kit.mesh(
    new CylinderGeometry(0.17, 0.17, 0.012, 32),
    kit.mat("pastille", () => ({ color: "#4c8a4f", roughness: 0.7 })),
  );
  m.position.y = CHEESE.h / 2 + 0.018;
  return m;
}

/* ---------------------------------- salad --------------------------------- */

export function leafGeometry(seed: number, raw = "#9abf58", vein = "#dfe9a4") {
  const [a, b] = [new Color(raw), new Color(vein)];
  return grid(
    16,
    12,
    (u, v) => {
      const w = 0.24 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.05)), 0.7);
      const x = (v - 0.5) * 2;
      const frill = 0.05 * Math.sin(u * 26 + seed * 5 + x * 3) * Math.abs(x);
      return [x * w, 0.3 * u * u + 0.12 * x * x + frill, u * 0.62];
    },
    { paint: (u, v) => mix(a, b, Math.exp(-Math.pow((v - 0.5) * 9, 2)) * 0.9 + (1 - u) * 0.3) },
  );
}
export const leafMaterial = (kit: Kit) => kit.food("leaf", { painted: true, rough: 0.45, wet: 0.35, relief: 0.6 });

export const crystal = (kit: Kit) => kit.mat("salt", () => ({ color: "#ffffff", roughness: 0.25, clearcoat: 0.6 }));
export const pepperMaterial = (kit: Kit) => kit.mat("pepper", () => ({ color: "#3a2c22", roughness: 0.8 }));
