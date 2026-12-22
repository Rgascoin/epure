import { Color, Group } from "three";
import { grid, soften, swept, type P3 } from "../geometry";
import type { Kit } from "../kit";
import { clamp, fbm, lerp, noise, smooth } from "../math";
import type { CakeLook } from "./cake";

/** A loaf tin of 26 × 11 cm, and what rises in it. Lengths run along x. */
export const LOAF = { hw: 1.3, hd: 0.55, h: 0.75, floor: 0.05 };

export function loafTin(kit: Kit) {
  const g = new Group();
  const { hw, hd, h, floor } = LOAF;
  const m = kit.mat("tin", () => ({ color: "#6d7078", roughness: 0.38, metalness: 0.65, side: 2 }));
  // The walls lean outwards a little: `inset` is counted from the rim.
  const wall = soften(
    [
      [2, 0],
      [0.1, 0],
      [0, h],
      [-0.09, h + 0.01],
      [-0.09, h + 0.035],
      [0.03, h + 0.03],
      [0.12, floor],
      [2, floor],
    ],
    0.03,
    4,
  );
  kit.mesh(swept(wall, hw + 0.06, hd + 0.06, 0.12, 120), m, g);
  return g;
}

/** The strip of paper: down one long side, across the bottom, up the other, and over the rim. `k`: how far it is laid. */
export function lining(kit: Kit, parent: Group) {
  const paper = kit.mat("baking paper", () => ({ color: "#efe3c8", roughness: 0.8, side: 2 }));
  const { hd, h, floor } = LOAF;
  const at =
    (k: number) =>
    (u: number, v: number): P3 => {
      const x = (v - 0.5) * 2.3;
      const s = (u - 0.5) * 2;
      const side = Math.sign(s) || 1;
      const d = Math.abs(s);
      // Along the profile: the bottom, then the wall, then a flap that leans out.
      const p: [number, number] =
        d < 0.36
          ? [(d / 0.36) * (hd - 0.075), floor + 0.015]
          : d < 0.78
            ? [lerp(hd - 0.075, hd + 0.01, (d - 0.36) / 0.42), lerp(floor + 0.015, h + 0.05, (d - 0.36) / 0.42)]
            : [hd + 0.01 + 0.13 * ((d - 0.78) / 0.22), h + 0.05 + 0.12 * ((d - 0.78) / 0.22)];
      const wave = 0.012 * Math.sin(x * 9 + side) * clamp((d - 0.7) * 4);
      const flat: P3 = [x, 1.7 + 0.12 * Math.cos(s * 2.2), s * 1.35];
      return [x, lerp(flat[1], p[1], k), lerp(flat[2], side * p[0] + wave, k)];
    };
  const geometry = grid(50, 24, at(0));
  const mesh = kit.mesh(geometry, paper, parent);
  let known = -1;
  return (k: number, visible = true) => {
    mesh.visible = visible;
    if (visible && k !== known) geometry.reshape(at((known = k)));
  };
}

/** Height of the top: flat batter, then a long dome, bumpy and split along its middle. */
const crown = (x: number, z: number, level: number, rise: number) => {
  const [a, b] = [Math.abs(x) / LOAF.hw, Math.abs(z) / LOAF.hd];
  const dome = 0.26 * (1 - Math.pow(b, 2.6)) * (1 - Math.pow(a, 5));
  const split = 0.05 * Math.exp(-Math.pow((z + 0.05 * Math.sin(x * 4)) / 0.05, 2)) * (1 - Math.pow(a, 3));
  const bumps = 0.075 * (fbm(x * 5 + 2, z * 5) - 0.5) + 0.03 * (noise(x * 13, z * 13) - 0.5);
  return LOAF.floor + 0.4 * level + rise * (0.2 + dome - split + bumps);
};

/** What is left of the dome of a cake, for a terrine. */
const LOW = 0.22;
const [c1, c2] = [new Color(), new Color()];
const CRUST = new Color("#7d4a2b");
const DEEP = new Color("#472614");
const crust = (x: number, z: number, batter: Color, brown: number, own = CRUST, deep = DEEP) => {
  const k = smooth(clamp(brown * 1.5 - 0.5 * fbm(x * 4, z * 4)));
  return c1
    .copy(batter)
    .lerp(own, k)
    .lerp(deep, clamp(k * brown * smooth(clamp((fbm(x * 6 + 8, z * 6) - 0.42) * 3.4)) * 0.65));
};
const crustMaterial = (kit: Kit) => kit.food("loaf", { painted: true, rough: 0.42, wet: 0.45, relief: 1, cells: 26 });

/** The batter in its tin. `level`: how full; `rise` and `brown`: what the oven does. */
export function risingLoaf(kit: Kit, parent: Group, colour: string, { crust: own, flat }: CakeLook = {}) {
  const [brownest, deep] = own ? [new Color(own), new Color(own).multiplyScalar(0.6)] : [CRUST, DEEP];
  const batter = new Color(colour);
  const at =
    (level: number, rise: number, t: number) =>
    (u: number, v: number): P3 => {
      const [a, b] = [(u - 0.5) * 2, (v - 0.5) * 2];
      const y0 = crown(a * LOAF.hw, b * LOAF.hd, level, rise * (flat ? LOW : 1));
      const room = 1 - 0.09 * clamp((LOAF.h - y0) / LOAF.h);
      const [x, z] = [a * (LOAF.hw + 0.005) * (0.97 + 0.03 * room), b * (LOAF.hd + 0.005) * room];
      return [x, y0 + 0.006 * (1 - rise) * Math.sin(x * 12 - t * 5), z];
    };
  const paint = (brown: number) => (_u: number, _v: number, p: P3) => crust(p[0], p[2], batter, brown, brownest, deep);
  const geometry = grid(90, 44, at(0, 0, 0), { flat: true, paint: paint(0) });
  const mesh = kit.mesh(geometry, crustMaterial(kit), parent);
  return (level: number, rise: number, brown: number, t = 0) => {
    mesh.visible = level > 0.01;
    if (mesh.visible) geometry.reshape(at(level, rise, t), paint(brown));
  };
}

/** Icing on a loaf, from `a` to `b`: it covers the top and runs down the sides. `k`: how far it has come. */
export function icing(kit: Kit, parent: Group, a: number, b: number, colour: string) {
  const [x0, x1] = [a * LOAF.hw, b * LOAF.hw];
  const at =
    (k: number) =>
    (u: number, v: number): P3 => {
      const x = lerp(x0, x1, u);
      const s = (v - 0.5) * 2;
      const side = Math.sign(s) || 1;
      const here = smooth(clamp(k * 2.4 - (x / LOAF.hw + 1) * 0.6));
      const drip = 0.06 + 0.42 * Math.pow(noise(x * 5.5 + side * 7, 3), 2.2) + 0.05 * noise(x * 17, side);
      const over = 0.72;
      const d = Math.abs(s);
      const thick = 0.02 * here * (1 - Math.pow(d, 5));
      if (d < over) {
        const z = side * (d / over) * LOAF.hd * 0.985;
        return [x, crown(x, z, 1, 1) - LOAF.floor + thick - 0.03 * (1 - here), z];
      }
      const w = (d - over) / (1 - over);
      const wall = crown(x, side * LOAF.hd * 0.97, 1, 1) - LOAF.floor;
      const fall = drip * here * smooth(clamp(k * 2.4 - (x / LOAF.hw + 1) * 0.6 - 0.35));
      return [
        x,
        wall - w * fall * wall + thick - 0.03 * (1 - here),
        side * (LOAF.hd * 0.985 + (0.018 * Math.sqrt(1 - w * w) - 0.04 * w * w) * here - 0.05 * w * fall),
      ];
    };
  const geometry = grid(Math.max(6, Math.round((b - a) * 60)), 40, at(0), { flat: true });
  const mesh = kit.mesh(
    geometry,
    kit.mat(`icing ${colour}`, () => ({ color: colour, roughness: 0.22, clearcoat: 0.7, side: 2 })),
    parent,
  );
  let known = -1;
  return (k: number) => {
    mesh.visible = k > 0.01;
    if (mesh.visible && k !== known) geometry.reshape(at((known = k)));
  };
}

/** The baked loaf from `a` to `b` (from −1 to 1 along its length): crust all round, crumb where it was cut. */
export function loafPiece(
  kit: Kit,
  a: number,
  b: number,
  colour: string,
  { crust: own, marbled, flat }: CakeLook = {},
) {
  const [brownest, deep] = own ? [new Color(own), new Color(own).multiplyScalar(0.6)] : [CRUST, DEEP];
  const second = marbled ? new Color(marbled) : null;
  const full = flat ? LOW : 1;
  const g = new Group();
  const crumb = new Color(colour);
  if (!own) crumb.lerp(new Color("#cfa474"), 0.4);
  const [x0, x1] = [a * LOAF.hw, b * LOAF.hw];
  // The outline of a cut: up one side, over the top, down the other, and back under.
  const outline = (x: number, w: number): [number, number] => {
    const v = w / 0.86;
    const end = 1 - 0.035 * Math.pow(Math.abs(x) / LOAF.hw, 12);
    const low = LOAF.hd * 0.88 * end;
    const high = LOAF.hd * 0.985 * end;
    const wall = crown(x, LOAF.hd * 0.97, 1, full) - LOAF.floor;
    if (v > 1) return [lerp(-low, low, (w - 0.86) / 0.14), 0];
    if (v < 0.24) return [lerp(low, high, v / 0.24), (v / 0.24) * wall];
    if (v > 0.76) return [-lerp(high, low, (v - 0.76) / 0.24), (1 - (v - 0.76) / 0.24) * wall];
    const z = lerp(high, -high, (v - 0.24) / 0.52);
    return [z, Math.max(wall, crown(x, z, 1, full) - LOAF.floor)];
  };
  const steps = Math.max(4, Math.round((b - a) * 42));
  kit.mesh(
    grid(
      steps,
      84,
      (u, v) => {
        const x = lerp(x0, x1, u);
        const [z, y] = outline(x, v);
        return [x, y, z];
      },
      {
        flat: true,
        paint: (_u, v, p) => {
          const side = v < 0.2 || v > 0.65;
          return side
            ? c2.copy(crust(p[0], p[1] * 1.7 + 4, crumb, 1, brownest, deep)).lerp(brownest, 0.35)
            : crust(p[0], p[2], crumb, 1, brownest, deep);
        },
      },
    ),
    crustMaterial(kit),
    g,
  );
  const inside = kit.food("crumb of loaf", { painted: true, rough: 0.85, relief: 2.6, cells: 26 });
  for (const [x, end] of [
    [x0, a <= -0.999],
    [x1, b >= 0.999],
  ] as const)
    kit.mesh(
      grid(
        26,
        84,
        (s, v) => {
          const [z, y] = outline(x, v);
          const bulge = end ? Math.sign(x) * 0.05 * (1 - s * s) : 0;
          return [x + bulge, lerp(0.42, y, s), z * s];
        },
        {
          paint: (s, v, p) => {
            if (end) return c2.copy(crust(p[2] + 7, p[1] * 1.5, crumb, 1, brownest, deep)).lerp(brownest, 0.4);
            const hole = noise(p[2] * 24 + x * 9, p[1] * 24);
            c2.copy(crumb);
            if (second) {
              const swirl = Math.sin(p[2] * 7 + p[1] * 5 + 5 * fbm(p[2] * 2.2 + x, p[1] * 2.2 + 3));
              c2.lerp(second, smooth(clamp(swirl * 5 + 0.5)));
            }
            c2.lerp(brownest, smooth(clamp((s - 0.93) / 0.06)) * 0.85 + 0.1 * fbm(p[2] * 5, p[1] * 5));
            return c2.multiplyScalar(hole > 0.74 ? 0.78 : 1);
          },
        },
      ),
      end ? crustMaterial(kit) : inside,
      g,
    );
  return g;
}
