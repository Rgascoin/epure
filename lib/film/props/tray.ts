import { Color, CylinderGeometry, Group, LatheGeometry, Object3D, TorusGeometry } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { grid, soften, swept, turned, type P3 } from "../geometry";
import { type Kit, lathe2 } from "../kit";
import { TAU, clamp, fbm, lerp, noise, seeded, smooth } from "../math";
import { pieceGeometry } from "./pieces";

/** A baking tray of 40 × 28 cm, and what is set down on it. */
export const TRAY = { hw: 2, hd: 1.4, floor: 0.05 };

export function tray(kit: Kit) {
  const g = new Group();
  const m = kit.mat("tray", () => ({ color: "#83868d", roughness: 0.42, metalness: 0.55, side: 2 }));
  const profile = soften(
    [
      [3, 0],
      [0.1, 0],
      [0.02, 0.15],
      [-0.06, 0.16],
      [0.04, 0.17],
      [0.14, TRAY.floor],
      [3, TRAY.floor],
    ],
    0.03,
    4,
  );
  kit.mesh(swept(profile, TRAY.hw + 0.15, TRAY.hd + 0.15, 0.2), m, g);
  return g;
}

/** Baking paper that unrolls from left to right: `k` from 0 (a roll) to 1 (flat). */
export function paperSheet(kit: Kit, parent: Object3D) {
  const material = kit.mat("baking paper", () => ({ color: "#efe3c8", roughness: 0.8, side: 2 }));
  const [w, d] = [TRAY.hw * 2 - 0.1, TRAY.hd * 2 - 0.08];
  const at =
    (k: number) =>
    (u: number, v: number): P3 => {
      const s = u * w;
      const edge = k * w;
      const z = (v - 0.5) * d;
      const flat = 0.012 + 0.008 * Math.sin(s * 5 + z * 2) + 0.03 * Math.pow(Math.abs(v - 0.5) * 2, 10);
      if (s <= edge) return [s - w / 2, TRAY.floor + flat, z];
      const r = 0.09 + 0.02 * (1 - k);
      const a = (s - edge) / r;
      const rr = r * (1 - 0.0035 * a);
      return [edge - w / 2 + Math.sin(a) * rr, TRAY.floor + flat + r - Math.cos(a) * rr, z];
    };
  const geometry = grid(150, 18, at(1));
  kit.mesh(geometry, material, parent);
  let known = 1;
  return (k: number) => {
    if (k !== known) geometry.reshape(at((known = k)));
  };
}

/** Where `n` things go on the tray: rows, a little out of line. */
export function rows(cols: number, lines: number, seed = 5): Array<[number, number]> {
  const rand = seeded(seed);
  return Array.from({ length: cols * lines }, (_, i) => [
    ((i % cols) - (cols - 1) / 2) * ((TRAY.hw * 2 - 0.45) / cols) + (rand() - 0.5) * 0.07,
    (Math.floor(i / cols) - (lines - 1) / 2) * ((TRAY.hd * 2 - 0.35) / lines) + (rand() - 0.5) * 0.07,
  ]);
}

const GANACHE = new Color("#3d2013");
const GLOSS = new Color("#5a3220");
const COCOA = new Color("#77492f");
const COCOA_DARK = new Color("#3f2316");

/** A truffle, 2.8 cm across. `form` 0: as it leaves the spoon; 1: rolled. `cocoa`: once coated. */
export function truffle(seed: number, form: number, cocoa: boolean) {
  const [raw, tone] = [new Color(), cocoa ? COCOA : GANACHE];
  return grid(
    26,
    34,
    (u, v) => {
      const [a, b] = [u * Math.PI, v * TAU];
      const d: P3 = [Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)];
      const big = fbm(d[0] * 1.3 + seed * 5, d[1] * 1.3 + 2, d[2] * 1.3) - 0.5;
      const fine = noise(d[0] * 9 + seed, d[1] * 9, d[2] * 9) - 0.5;
      const r = 0.145 * (1 + big * lerp(0.7, 0.2, form) + fine * (cocoa ? 0.05 : lerp(0.09, 0.025, form)));
      return [d[0] * r * lerp(1.15, 1, form), d[1] * r * lerp(0.82, 0.97, form), d[2] * r];
    },
    {
      wrap: true,
      paint: (_u, _v, p) => {
        const n = fbm(p[0] * 22 + seed * 3, p[1] * 22, p[2] * 22);
        return cocoa
          ? raw.copy(tone).lerp(COCOA_DARK, smooth(clamp((n - 0.52) * 5)) * 0.75)
          : raw.copy(tone).lerp(GLOSS, n * 0.5);
      },
    },
  );
}
export const truffleMaterial = (kit: Kit, cocoa: boolean) =>
  kit.food(cocoa ? "truffle cocoa" : "truffle", {
    painted: true,
    rough: cocoa ? 1 : 0.42,
    wet: cocoa ? 0 : 0.35,
    relief: cocoa ? 3 : 0.7,
    cells: cocoa ? 40 : 14,
  });

/** A « rose des sables »: a small heap of corn flakes, standing every way, under chocolate. */
export function rose(seed: number) {
  const rand = seeded(seed * 31 + 7);
  const chocolate = new Color("#4b2716");
  const light = new Color("#7a4629");
  const flakes = Array.from({ length: 30 }, (_, i) => {
    const g = pieceGeometry("corn flakes", (i % 7) + 1);
    const k = i / 30;
    const [a, d] = [rand() * TAU, Math.sqrt(rand()) * 0.25 * (1 - k * 0.72)];
    const o = new Object3D();
    o.position.set(Math.cos(a) * d, 0.07 + k * 0.25, Math.sin(a) * d);
    o.rotation.set((rand() - 0.5) * 2.5, rand() * TAU, (rand() - 0.5) * 2.5);
    o.scale.setScalar(0.72 + rand() * 0.25);
    o.updateMatrix();
    g.applyMatrix4(o.matrix);
    const colour = g.getAttribute("color");
    const at = g.getAttribute("position");
    const c = new Color();
    for (let j = 0; j < colour.count; j++) {
      const n = noise(at.getX(j) * 14 + seed, at.getY(j) * 14, at.getZ(j) * 14);
      c.copy(chocolate).lerp(light, n * 0.45);
      colour.setXYZ(j, c.r, c.g, c.b);
    }
    return g;
  });
  const merged = mergeGeometries(flakes);
  for (const f of flakes) f.dispose();
  return merged;
}
export const roseMaterial = (kit: Kit) =>
  kit.food("rose", { painted: true, rough: 0.34, wet: 0.65, relief: 0.6, cells: 18 });

/** The outline of a preserving jar: [radius, height]. */
export const jarOutline = () =>
  soften(
    [
      [0, 0],
      [0.5, 0],
      [0.54, 0.75],
      [0.43, 0.92],
      [0.43, 1.05],
    ],
    0.14,
    8,
  );

/** A preserving jar and its lid, filled up to `level` with something thick. */
export function jar(kit: Kit, colour: string) {
  const g = new Group();
  const outline = jarOutline();
  const inner = outline
    .filter(([, y]) => y < 0.86)
    .map(([r, y]): [number, number] => [Math.max(0, r - 0.04), y + 0.03]);
  const cream = kit.food(`jar of ${colour}`, { color: colour, rough: 0.3, wet: 0.6, relief: 0.2 });
  kit.mesh(new LatheGeometry(lathe2(inner), 56), cream, g);
  // The top: a swirl left by the spoon.
  kit.mesh(
    grid(
      26,
      70,
      (u, v) => {
        const [r, a] = [u * 0.43, v * TAU];
        const swirl = 0.05 * Math.sin(r * 26 - a) * smooth(clamp(r / 0.12)) * (1 - u * 0.6);
        return [Math.cos(a) * r, 0.86 + swirl + 0.07 * (1 - u), -Math.sin(a) * r];
      },
      { wrap: true, flat: true },
    ),
    cream,
    g,
  );
  const glass = kit.mesh(new LatheGeometry(lathe2(outline), 56), kit.glass("#eef3ee", 0.2), g);
  glass.renderOrder = 6;
  const seal = kit.mesh(new TorusGeometry(0.44, 0.03, 10, 56), kit.enamel("#d9622f"), g);
  seal.rotation.x = Math.PI / 2;
  seal.position.y = 1.04;
  const lid = new Group();
  const top = kit.mesh(
    turned(
      soften(
        [
          [0, 0.09],
          [0.4, 0.07],
          [0.46, 0.02],
          [0.44, 0],
          [0, 0.01],
        ],
        0.03,
        4,
      ),
      56,
    ),
    kit.glass("#eef3ee", 0.34),
    lid,
  );
  top.renderOrder = 7;
  const ring = kit.mesh(new CylinderGeometry(0.465, 0.465, 0.05, 56, 1, true), kit.steel(), lid);
  ring.position.y = 0.02;
  lid.position.y = 1.07;
  g.add(lid);
  g.userData.lid = lid;
  return g;
}
