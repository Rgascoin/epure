import { Color, Group } from "three";
import { grid, soften, turned, type P3 } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, lerp, noise, smooth } from "../math";

/** A round tin of 22 cm, and the cake that rises in it. */
export const TIN = { r: 1.1, h: 0.62, floor: 0.05 };

export function tin(kit: Kit) {
  const g = new Group();
  const { r, h } = TIN;
  const m = kit.mat("tin", () => ({ color: "#6d7078", roughness: 0.38, metalness: 0.65, side: 2 }));
  const wall = soften(
    [
      [0, 0],
      [r + 0.02, 0],
      [r + 0.06, h],
      [r + 0.1, h + 0.02],
      [r + 0.04, h + 0.03],
      [r, TIN.floor],
      [0, TIN.floor],
    ],
    0.035,
    4,
  );
  kit.mesh(turned(wall, 96), m, g);
  return g;
}

/** Height of the top of the cake: flat batter at 0, a dome that has cracked a little at 1. */
export function crown(x: number, z: number, level: number, rise: number, height = 1) {
  const d = Math.hypot(x, z) / TIN.r;
  const dome = (1 - Math.pow(d, 2.6)) * 0.22 + 0.3;
  const crack =
    Math.exp(-Math.pow((z + 0.22 * Math.sin(x * 2.4) + 0.1 * (noise(x * 5, 3) - 0.5)) / 0.05, 2)) * (1 - d) * 0.07;
  return (
    TIN.floor + 0.3 * level + rise * ((dome - 0.36 * (1 - height)) * height - crack + 0.03 * (fbm(x * 5, z * 5) - 0.5))
  );
}

const [c1, c2, c3] = [new Color(), new Color(), new Color()];
const GOLD = new Color("#d99a48");
const DEEP = new Color("#a8642a");
const SUGAR = new Color("#fffdf8");

/** What a cake is like: the colour of its crust, and its height. */
export interface CakeLook {
  crust?: string;
  height?: number;
  /** Colour of a second batter, in ribbons. */
  marbled?: string;
  /** A terrine: packed, it does not rise, and has no paper round it. */
  flat?: true;
}
const tones = ({ crust }: CakeLook) =>
  crust ? { gold: new Color(crust), deep: new Color(crust).multiplyScalar(0.6) } : { gold: GOLD, deep: DEEP };

export const crustColour = (x: number, z: number, batter: Color, brown: number, gold = GOLD, deep = DEEP) => {
  const d = Math.hypot(x, z) / TIN.r;
  const k = smooth(clamp(brown * (1.15 + 0.5 * d) - 0.3 * (1 - d) - 0.25 * fbm(x * 4, z * 4)));
  return c1
    .copy(batter)
    .lerp(gold, k)
    .lerp(deep, clamp(k * brown * (0.25 + 0.5 * Math.pow(d, 4)) * (0.6 + fbm(x * 7, z * 7))));
};

/** The batter in its tin. `level`: how full; `rise` and `brown`: what the oven does. */
export function rising(kit: Kit, parent: Group, colour: string, look: CakeLook = {}) {
  const { gold, deep } = tones(look);
  const batter = new Color(colour);
  const material = kit.food("cake", { painted: true, rough: 0.5, wet: 0.25, relief: 0.9, cells: 30 });
  const at =
    (level: number, rise: number, t: number) =>
    (u: number, v: number): P3 => {
      const a = v * TAU;
      const r = u * (TIN.r + 0.02);
      const [x, z] = [Math.cos(a) * r, -Math.sin(a) * r];
      return [x, crown(x, z, level, rise, look.height) + 0.006 * (1 - rise) * Math.sin(r * 14 - t * 5), z];
    };
  const paint = (brown: number) => (_u: number, _v: number, p: P3) =>
    crustColour(p[0], p[2], batter, brown, gold, deep);
  const geometry = grid(40, 96, at(0, 0, 0), { wrap: true, flat: true, paint: paint(0) });
  const mesh = kit.mesh(geometry, material, parent);
  return (level: number, rise: number, brown: number, t = 0) => {
    mesh.visible = level > 0.01;
    if (mesh.visible) geometry.reshape(at(level, rise, t), paint(brown));
  };
}

/**
 * A sector of the finished cake, from angle `a` to angle `b`: crust, golden side, moist crumb where it was cut.
 * `dust` covers it with icing sugar, from 0 to 1.
 */
export function wedge(kit: Kit, a: number, b: number, colour: string, look: CakeLook = {}) {
  const g = new Group();
  const { gold, deep } = tones(look);
  const crumb = new Color(colour);
  if (!look.crust) crumb.lerp(new Color("#f2cf83"), 0.55);
  const top = (r: number, w: number): P3 => {
    const [x, z] = [Math.cos(w) * r, -Math.sin(w) * r];
    return [x, crown(x, z, 1, 1, look.height) - TIN.floor, z];
  };
  const whole = b - a > 6;
  const steps = Math.max(10, Math.round((b - a) * 15));
  const crust = kit.food("cake", { painted: true, rough: 0.5, wet: 0.25, relief: 0.9, cells: 30 });
  const upper = (u: number, v: number) => top(u * TIN.r, lerp(a, b, v));
  const sugared = (k: number) => (_u: number, _v: number, p: P3) => {
    const out = crustColour(p[0], p[2], crumb, 1, gold, deep);
    if (k <= 0) return out;
    const d = Math.hypot(p[0], p[2]) / TIN.r;
    const veil = 0.5 + 0.5 * noise(p[0] * 24, p[2] * 24) + 0.35 * (fbm(p[0] * 4 + 9, p[2] * 4) - 0.5);
    return out.lerp(SUGAR, clamp(veil * smooth(clamp(k * 1.6 - 0.6 * d)) * smooth(clamp((1.02 - d) / 0.07))) * 0.92);
  };
  const lid = grid(34, steps, upper, { wrap: whole, flat: true, paint: sugared(0) });
  kit.mesh(lid, crust, g);
  let known = 0;
  const dust = (k: number) => {
    if (k !== known) lid.reshape(upper, sugared((known = k)));
  };
  kit.mesh(
    grid(
      10,
      steps,
      (u, v) => {
        const p = top(TIN.r, lerp(a, b, v));
        return [p[0] * (0.965 + 0.035 * u), p[1] * u, p[2] * (0.965 + 0.035 * u)];
      },
      {
        wrap: whole,
        flat: true,
        paint: (u, v) =>
          c2
            .copy(crumb)
            .lerp(gold, 0.75)
            .lerp(deep, 0.28 * fbm(u * 3, v * 26) + 0.3 * smooth(clamp((u - 0.8) / 0.2))),
      },
    ),
    crust,
    g,
  );
  if (whole) return { group: g, dust };
  const inside = kit.food("crumb of cake", { painted: true, rough: 0.85, relief: 2.4, cells: 26 });
  for (const w of [a, b])
    kit.mesh(
      grid(
        30,
        14,
        (u, v) => {
          const p = top(u * TIN.r * 0.998, w);
          const inset = 0.965 + 0.035 * v;
          return [p[0] * inset, p[1] * v * 0.995, p[2] * inset];
        },
        {
          paint: (u, v, p) => {
            const hole = noise(u * 30, v * 13, w * 3);
            c3.copy(crumb).lerp(deep, smooth(clamp((v - 0.9) / 0.1)) * 0.6 + smooth(clamp((0.05 - v) / 0.05)) * 0.35);
            return c3.multiplyScalar(hole > 0.72 ? 0.86 : 1 + 0.02 * p[1]);
          },
        },
      ),
      inside,
      g,
    );
  return { group: g, dust };
}
