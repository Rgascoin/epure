import { BoxGeometry, CylinderGeometry, Group, TorusGeometry } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { grid, soften, swept, turned, roundedRect } from "../geometry";
import type { Kit } from "../kit";
import { TAU, lerp } from "../math";

/** 1 unit = 10 cm: every prop has its real size, from the recipe when it gives one. */

export const PAN = { radius: 1.3, floor: 0.07, wall: 0.5 };

/** Sauteuse de 28 cm: black iron, a long handle. */
export function pan(kit: Kit) {
  const g = new Group();
  const { radius: r, wall } = PAN;
  const profile = soften(
    [
      [0, 0],
      [r - 0.12, 0],
      [r + 0.1, wall],
      [r + 0.06, wall + 0.02],
      [r - 0.15, 0.07],
      [0, 0.07],
    ],
    0.08,
  );
  kit.mesh(turned(profile, 96), kit.iron(), g);
  const handle = new Group();
  const stem = kit.mesh(new RoundedBoxGeometry(1.5, 0.09, 0.2, 4, 0.045), kit.wood("walnut"), handle);
  stem.position.x = 0.95;
  const neck = kit.mesh(new RoundedBoxGeometry(0.42, 0.06, 0.13, 3, 0.03), kit.steel(), handle);
  neck.position.x = 0.05;
  handle.position.set(r + 0.12, wall - 0.05, 0);
  handle.rotation.z = 0.16;
  const turn = new Group();
  turn.add(handle);
  turn.rotation.y = -0.55;
  g.add(turn);
  return g;
}

export const POT = { radius: 1.15, height: 1.25 };

/** Grande casserole: enamel outside, cream inside. */
export function pot(kit: Kit, colour = "#b8402a") {
  const g = new Group();
  const { radius: r, height: h } = POT;
  const outer = soften(
    [
      [0, 0],
      [r, 0],
      [r + 0.04, h],
      [r, h + 0.03],
    ],
    0.16,
  );
  const inner = soften(
    [
      [r + 0.005, h + 0.03],
      [r - 0.05, h],
      [r - 0.07, 0.06],
      [0, 0.06],
    ],
    0.14,
  );
  kit.mesh(turned(outer, 96), kit.enamel(colour), g);
  kit.mesh(turned(inner, 96), kit.enamel("#f1e7d3"), g);
  const rim = kit.mesh(new TorusGeometry(r + 0.012, 0.022, 10, 96), kit.steel(), g);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = h + 0.02;
  for (const side of [1, -1]) {
    const ear = kit.mesh(new TorusGeometry(0.25, 0.055, 12, 28, Math.PI), kit.enamel(colour), g);
    ear.position.set(side * (r + 0.02), h - 0.24, 0);
    ear.rotation.set(-Math.PI / 2, 0, side > 0 ? -Math.PI / 2 : Math.PI / 2);
  }
  return g;
}

/** A gas ring on its cast-iron stand: whatever cooks stands on it. */
export const RING = 0.42;
export function burner(kit: Kit) {
  const g = new Group();
  const base = kit.mesh(
    turned(
      soften(
        [
          [0, 0],
          [1.3, 0],
          [1.26, 0.12],
          [0.7, 0.16],
          [0, 0.16],
        ],
        0.05,
      ),
      72,
    ),
    kit.enamel("#efe6d6"),
    g,
  );
  base.receiveShadow = true;
  const crown = kit.mesh(new CylinderGeometry(0.44, 0.5, 0.12, 40), kit.iron(), g);
  crown.position.y = 0.2;
  const cap = kit.mesh(new CylinderGeometry(0.36, 0.4, 0.05, 40), kit.brass(), g);
  cap.position.y = 0.28;
  for (let i = 0; i < 4; i++) {
    const arm = new Group();
    const bar = kit.mesh(new BoxGeometry(0.85, 0.05, 0.07), kit.iron(), arm);
    bar.position.set(0.72, RING - 0.03, 0);
    const foot = kit.mesh(new BoxGeometry(0.07, RING - 0.12, 0.07), kit.iron(), arm);
    foot.position.set(1.12, 0.1 + (RING - 0.12) / 2, 0);
    arm.rotation.y = (i / 4) * TAU + TAU / 8;
    g.add(arm);
  }
  return g;
}

/** Plat à gratin de 30 × 22 cm. */
export const DISH = { hw: 1.62, hd: 1.2, corner: 0.42, height: 0.62, floor: 0.08, innerW: 1.46, innerD: 1.04 };

export function dish(kit: Kit, colour = "#b8402a") {
  const g = new Group();
  const { hw, hd, corner, height: h } = DISH;
  const outer = soften(
    [
      [2, 0],
      [0.14, 0],
      [0.02, h - 0.08],
      [-0.05, h - 0.02],
      [-0.04, h + 0.02],
    ],
    0.08,
  );
  const inner = soften(
    [
      [-0.04, h + 0.02],
      [0.05, h],
      [0.17, DISH.floor],
      [2, DISH.floor],
    ],
    0.12,
  );
  kit.mesh(swept(outer, hw, hd, corner), kit.enamel(colour), g);
  kit.mesh(swept(inner, hw, hd, corner), kit.enamel("#f4ead8"), g);
  for (const side of [1, -1]) {
    const ear = kit.mesh(new RoundedBoxGeometry(0.3, 0.09, 0.95, 4, 0.045), kit.enamel(colour), g);
    ear.position.set(side * (hw + 0.13), h - 0.06, 0);
  }
  return g;
}

/** A point of the inside of the dish: `s` from the centre (0) to the wall (1), `v` round it. */
export const inDish = (s: number, v: number, at = 0): [number, number] => {
  const [x, z] = roundedRect(v, DISH.innerW + at, DISH.innerD + at, 0.32);
  return [x * s, z * s];
};

export const BOARD = 0.16;
export function board(kit: Kit, hw = 2.1, hd = 1.3) {
  const profile = soften(
    [
      [3, 0],
      [0.04, 0],
      [0, 0.04],
      [0, BOARD - 0.04],
      [0.04, BOARD],
      [3, BOARD],
    ],
    0.03,
    4,
  );
  const geometry = swept(profile, hw, hd, 0.22, 96);
  // The grain runs along the board: its picture is laid from above.
  const p = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 5.2 + 0.5, p.getZ(i) / 3 + 0.5 + p.getY(i) * 0.4);
  return kit.mesh(geometry, kit.wood("beech"));
}

/** A bowl, or a plate when it is low. */
export function bowl(kit: Kit, r: number, h: number, colour: string, inside = "#f4ead8") {
  const g = new Group();
  const curve = (k: number, off: number): Array<[number, number]> =>
    Array.from({ length: 15 }, (_, i) => {
      const u = i / 14;
      return [lerp(r * 0.42, r, Math.pow(u, 0.62)) + off, 0.03 + h * Math.pow(u, k)] as [number, number];
    });
  const wall = curve(1.7, 0);
  kit.mesh(turned([[0, 0], [r * 0.42, 0], ...wall], 72), kit.enamel(colour), g);
  const inner = curve(1.7, -0.035).map(([x, y]): [number, number] => [x, y + 0.02]);
  kit.mesh(turned([[0, 0.05], ...inner, wall[wall.length - 1]], 72), kit.enamel(inside), g);
  return g;
}

/** A stoneware cup, its handle towards +x. */
export const CUP = { r: 0.66, h: 0.86 };
export function cup(kit: Kit, colour = "#f3ead9") {
  const g = new Group();
  const { r, h } = CUP;
  const outline = soften(
    [
      [0, 0],
      [r * 0.72, 0],
      [r * 0.98, 0.34],
      [r, h],
      [r - 0.03, h + 0.025],
      [r - 0.06, h],
      [r - 0.1, 0.32],
      [r * 0.6, 0.07],
      [0, 0.07],
    ],
    0.16,
    6,
  );
  kit.mesh(turned(outline, 80), kit.enamel(colour), g).castShadow = true;
  const ear = kit.mesh(new TorusGeometry(0.24, 0.055, 14, 36, Math.PI * 1.1), kit.enamel(colour), g);
  ear.position.set(r - 0.02, h * 0.52, 0);
  ear.rotation.z = -Math.PI * 0.55;
  return g;
}

/** A folded linen cloth, with two woven stripes. */
export function linen(kit: Kit, w: number, d: number, stripe = "#b8402a") {
  const m = kit.mat(`linen ${stripe}`, () => ({
    map: kit.painted(512, 512, (c, cw, ch) => {
      c.fillStyle = "#efe7d8";
      c.fillRect(0, 0, cw, ch);
      c.fillStyle = stripe;
      for (const [x, s] of [
        [40, 14],
        [64, 5],
        [cw - 54, 14],
        [cw - 69, 5],
      ])
        c.fillRect(x, 0, s, ch);
      c.globalAlpha = 0.06;
      c.fillStyle = "#3a2a1a";
      for (let i = 0; i < cw; i += 3) c.fillRect(i, 0, 1, ch);
      for (let i = 0; i < ch; i += 3) c.fillRect(0, i, cw, 1);
    }),
    roughness: 0.95,
    sheen: 0.4,
    sheenRoughness: 0.8,
    side: 2,
  }));
  return kit.mesh(
    grid(40, 40, (u, v) => {
      const [x, z] = [(u - 0.5) * w, (v - 0.5) * d];
      const fold = 0.018 * Math.sin(x * 3.1 + z * 0.8) + 0.014 * Math.sin(z * 4.2 - x);
      return [x + Math.sin(z * 3) * 0.02, 0.035 + fold, z + Math.sin(x * 2.4) * 0.025];
    }),
    m,
  );
}

/** A cooling rack, 24 cm deep. Its wires are 0.26 above the table. */
export function rack(kit: Kit, w = 3.2, d = 1.9) {
  const g = new Group();
  const bar = (len: number, r: number, x: number, y: number, z: number, along: "x" | "z") => {
    const b = kit.mesh(new CylinderGeometry(r, r, len, 10), kit.steel(), g);
    b.rotation[along === "x" ? "z" : "x"] = Math.PI / 2;
    b.position.set(x, y, z);
  };
  for (let i = 0; i < 17; i++) bar(d, 0.016, -w / 2 + (i * w) / 16, 0.25, 0, "z");
  for (const z of [-d / 2, 0, d / 2]) bar(w, 0.026, 0, 0.22, z, "x");
  for (const x of [-w / 2 + 0.2, w / 2 - 0.2])
    for (const z of [-d / 2 + 0.05, d / 2 - 0.05])
      kit.mesh(new CylinderGeometry(0.03, 0.03, 0.22, 10), kit.steel(), g).position.set(x, 0.11, z);
  return g;
}

/** Three feet of cork under a hot dish. */
export function trivet(kit: Kit, r = 1.2) {
  const g = new Group();
  const cork = kit.mat("cork", () => ({ color: "#c99a66", roughness: 0.95, bumpMap: kit.grain(30, 3), bumpScale: 2 }));
  kit.mesh(new CylinderGeometry(r, r, 0.09, 64), cork, g).position.y = 0.045;
  return g;
}

/** A tin of 500 g, that serves as a weight. */
export function tin(kit: Kit, r = 0.37, h = 0.8) {
  const g = new Group();
  const lid = kit.mesh(new CylinderGeometry(r, r, h, 48), kit.steel(), g);
  lid.position.y = h / 2;
  for (const y of [0.02, h]) {
    const rim = kit.mesh(new TorusGeometry(r, 0.018, 10, 48), kit.steel(), g);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = y;
  }
  const label = kit.mat("tin label", () => ({
    roughness: 0.7,
    map: kit.painted(512, 160, (c, w, d) => {
      c.fillStyle = "#b8402a";
      c.fillRect(0, 0, w, d);
      c.fillStyle = "#f6efdf";
      c.fillRect(0, 34, w, 92);
      c.fillStyle = "#1b1712";
      c.textAlign = "center";
      c.font = "italic 54px Georgia, serif";
      for (const x of [w * 0.25, w * 0.75]) c.fillText("500 g", x, 98);
    }),
  }));
  const band = kit.mesh(new CylinderGeometry(r + 0.006, r + 0.006, h * 0.8, 48, 1, true), label, g);
  band.position.y = h / 2;
  return g;
}
