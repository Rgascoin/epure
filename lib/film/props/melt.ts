import { Color, Group, Vector3 } from "three";
import { grid, tube, type P3 } from "../geometry";
import type { Kit } from "../kit";
import type { Contents } from "../script";
import { TAU, clamp, fbm, lerp, noise, smooth } from "../math";
import { bed } from "../sets/common";
import { inDish } from "./cookware";
import { PASTE, rindTint } from "./ingredients";
import { CHEESE, HALVES, REST } from "./reblochon";

/**
 * The two halves of reblochon in the oven. One number, `m`, goes from the cold
 * cheese (0) to the melted one (1): the rind sags and follows what is under it,
 * the paste runs out from beneath and finds its way between the potatoes.
 */

const GOLD = new Color("#eeb458");
const TOAST = new Color("#b06a2a");
const CREAM = new Color("#fbe3a0");
const BLISTER = new Color("#d98d33");
const [c1, c2] = [new Color(), new Color()];

export interface Scoop {
  x: number;
  z: number;
  r: number;
  /** 0: untouched; 1: the portion is out. */
  open: number;
}

/** Is what fills the dish a dark batter? */
export const isDark = (contents: Contents) => {
  const c = new Color(contents.colour ?? "#fdf1d8");
  return c.r + c.g + c.b < 0.5;
};

export function meltingCheese(kit: Kit, parent: Group, contents: Contents) {
  const halves = contents.cover === "reblochon" ? HALVES : [];
  const sauce = new Color(contents.colour ?? "#fdf1d8");
  // A chocolate batter does not turn golden: it dries on top into a thin, paler, crackled crust.
  const dark = isDark(contents);
  const powder = contents.powder ? new Color(contents.powder) : null;
  const crust = sauce.clone().lerp(new Color("#a8754e"), 0.42);
  const crack = sauce.clone().multiplyScalar(0.55);
  const material = kit.food("melted paste", { painted: true, rough: 0.26, wet: 0.85, relief: 0.35, cells: 10 });
  const rindMaterial = kit.food("melted rind", { painted: true, rough: 0.55, wet: 0.35, relief: 1.5, cells: 30 });

  const hole = (x: number, z: number, s?: Scoop) => {
    if (!s || s.open <= 0) return 0;
    const a = Math.atan2(z - s.z, x - s.x);
    const r = s.r * (0.9 + 0.24 * noise(Math.cos(a) * 1.6 + 7, Math.sin(a) * 1.6 + 7));
    return smooth(clamp((r - Math.hypot(x - s.x, z - s.z)) / 0.07)) * smooth(clamp(s.open * 3));
  };

  const caps = halves.map(([cx, cz], n) => {
    const seed = n * 4 + 1;
    const { r: R, h } = CHEESE;
    const at =
      (m: number, scoop?: Scoop) =>
      (u: number, v: number): P3 => {
        const a = v * TAU;
        const [ca, sa] = [Math.cos(a), -Math.sin(a)];
        const top = u < 0.82;
        const side = top ? 0 : (u - 0.82) / 0.18;
        const cold = top ? (u / 0.82) * (R - 0.055) : R - 0.055 * Math.pow(1 - side, 2);
        const spread = 1 + m * (0.05 + 0.2 * (noise(ca * 1.7 + seed, sa * 1.7 + 5) - 0.35)) * (cold / R);
        const r = cold * spread;
        const [x, z] = [cx + ca * r, cz + sa * r];
        const coldY =
          REST + h / 2 - (top ? 0 : (h / 2) * Math.pow(side, 1.6)) + 0.014 * (fbm(x * 5 + seed, z * 5) - 0.5);
        const wrinkle =
          0.055 * (fbm(x * 4.5 + seed, z * 4.5) - 0.5) +
          0.02 * Math.sin(r * 24 + fbm(x * 3, z * 3) * 9) * smooth(clamp(r / R));
        const hotY = bed(x, z) + 0.13 + wrinkle - (top ? 0.03 * Math.pow(r / R, 4) : 0.03 + 0.07 * side);
        const y = lerp(coldY, hotY, m);
        return [x, y - hole(x, z, scoop) * 0.75, z];
      };
    const paint =
      (m: number, brown: number) =>
      (u: number, _v: number, p: P3): Color => {
        const base = rindTint(p[0] - cx, p[2] - cz, seed);
        c1.copy(base).lerp(GOLD, 0.62 * m);
        const patch = smooth(
          clamp((fbm(p[0] * 3.4 + seed * 2, p[2] * 3.4) - 0.6 + 0.22 * brown + (u > 0.72 ? 0.09 * brown : 0)) * 5),
        );
        return c2.copy(c1).lerp(TOAST, patch * brown * 0.78);
      };
    const geometry = grid(40, 96, at(0), { wrap: true, flat: true, paint: paint(0, 0) });
    kit.mesh(geometry, rindMaterial, parent);
    return (m: number, brown: number, scoop?: Scoop) => geometry.reshape(at(m, scoop), paint(m, brown));
  });

  const flow = (x: number, z: number, m: number) => {
    // Cream goes everywhere on its own.
    if (!halves.length) return 1;
    let best = 0;
    HALVES.forEach(([cx, cz], n) => {
      const [dx, dz] = [x - cx, z - cz];
      const d = Math.hypot(dx, dz) || 0.001;
      const finger = noise((dx / d) * 2.4 + n * 9 + 3, (dz / d) * 2.4 + 6) - 0.5;
      const reach = 0.6 + m * (0.74 + 0.7 * finger);
      best = Math.max(best, smooth(clamp((reach - d) / (0.1 + 0.34 * m))));
    });
    return best;
  };
  /** The furrows of the fork on a mash. */
  const furrow = (x: number, z: number) => Math.sin(x * 15 + 0.9 * Math.sin(z * 2.4) + 0.6 * noise(x * 2, z * 2));
  const field =
    (m: number, t: number, scoop?: Scoop, full = 1) =>
    (s: number, v: number): P3 => {
      const [x, z] = inDish(Math.pow(s, 0.85), v, 0.075);
      // A mash is pushed from one side to the other; anything else rises everywhere at once.
      const laid = contents.mash ? smooth(clamp(full * 2.1 - (x / 1.5 + 1) * 0.5 - 0.1)) : full;
      const f = flow(x, z, m);
      const boil = 0.02 * m * (noise(x * 7, z * 7, t * 1.8) - 0.5);
      const calm = halves.length
        ? bed(x, z) + 0.035
        : 0.34 + (contents.brimming ?? 0) + 0.1 * m * (bed(x, z) - 0.33) * 5;
      const y =
        lerp(halves.length ? bed(x, z) - 0.2 : 0.02, calm + 0.05 * m, f * laid) +
        boil * f +
        (contents.mash
          ? smooth(clamp((full - 0.75) * 4)) * 0.024 * furrow(x, z) * smooth(clamp((1 - s) / 0.08)) +
            0.05 * laid * (fbm(x * 3 + 4, z * 3) - 0.5)
          : 0);
      // The wall of the dish leans outwards: lower down, there is less room.
      const room = 1 - 0.13 * clamp((0.44 - y) / 0.32);
      return [x * room, y - hole(x, z, scoop) * 0.75, z * room];
    };
  const fieldPaint =
    (m: number, brown: number) =>
    (_s: number, _v: number, p: P3): Color => {
      if (powder) return c2.copy(sauce).lerp(powder, brown * clamp(0.97 + 0.16 * (fbm(p[0] * 4, p[2] * 4 + 3) - 0.5)));
      if (dark) {
        const dry = brown * (0.75 + 0.25 * fbm(p[0] * 4 + 3, p[2] * 4));
        const line = Math.abs(fbm(p[0] * 2.6 + 21, p[2] * 2.6 + 5) - 0.5);
        const edge = Math.abs(fbm(p[0] * 3.7 + 2, p[2] * 3.7 + 31) - 0.52);
        const split = smooth(clamp(1 - Math.min(line, edge) / 0.016));
        return c2
          .copy(sauce)
          .lerp(crust, dry)
          .lerp(crack, split * smooth(clamp((brown - 0.4) / 0.5)) * 0.85);
      }
      const blister = smooth(
        clamp((fbm(p[0] * 5.2 + 11, p[2] * 5.2) - (halves.length ? 0.62 : 0.5) + 0.2 * brown) * 5),
      );
      return c2
        .copy(halves.length ? PASTE : sauce)
        .lerp(CREAM, m * (halves.length ? 0.85 : 0.7))
        .lerp(
          BLISTER,
          contents.mash
            ? brown * clamp(0.75 * blister + 0.4 * smooth(clamp(furrow(p[0], p[2]) * 0.8 + 0.2)))
            : blister * brown * 0.8,
        );
    };
  const pasteGeometry = grid(44, 130, field(0, 0), { wrap: true, flat: true, paint: fieldPaint(0, 0) });
  kit.mesh(pasteGeometry, material, parent);

  let known = "";
  /** `m`: how melted; `brown`: how golden; `t`: the time, for what simmers. */
  return (m: number, brown: number, t = 0, scoop?: Scoop, full = 1) => {
    const key =
      [m, brown, scoop?.open ?? 0, full].map((n) => n.toFixed(3)).join() +
      (m > 0.05 && brown < 0.999 ? t.toFixed(3) : "");
    if (key === known) return;
    known = key;
    for (const cap of caps) cap(m, brown, scoop);
    pasteGeometry.reshape(field(m, t, scoop, full), fieldPaint(m, brown));
  };
}

/** Threads of cheese between what is lifted and what stays: they thin out, sag, then give way one by one. */
export function strands(kit: Kit, parent: Group, count: number) {
  const material = kit.food("strand", { color: "#fbe9ae", rough: 0.25, wet: 0.8, relief: 0.2 });
  const scratch = {
    p: new Vector3(),
    q: new Vector3(),
    n: new Vector3(),
    b: new Vector3(),
    up: new Vector3(0.3, 0.1, 1).normalize(),
  };
  const items = Array.from({ length: count }, (_, i) => {
    const geometry = grid(26, 9, (u, v) => [u, v, 0], { wrap: true });
    return {
      geometry,
      mesh: kit.mesh(geometry, material, parent),
      luck: noise(i * 6.3 + 1),
      angle: (i / count) * TAU + noise(i * 2.2),
    };
  });
  return (foot: Vector3, top: Vector3, r: number, stretch: number) => {
    for (const { geometry, mesh, luck, angle } of items) {
      const limit = 0.75 + luck * 0.75;
      mesh.visible = stretch > 0.03 && stretch < limit + 0.16;
      if (!mesh.visible) continue;
      const broken = clamp((stretch - limit) / 0.16);
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      const thin = 0.052 * (0.6 + luck * 0.7) * Math.pow(1 - clamp(stretch / (limit + 0.5)), 1.2) + 0.007;
      const from = 1 - (1 - broken) * 1;
      geometry.reshape(
        tube(
          (u, out) => {
            const k = lerp(from, 1, u);
            const sag = 0.22 * stretch * Math.sin(k * Math.PI) * (0.4 + luck);
            return out.set(
              lerp(foot.x + c * r * 0.95, top.x + c * r * 0.55, Math.pow(k, 1.3)),
              lerp(foot.y, top.y, k) - sag,
              lerp(foot.z + s * r * 0.95, top.z + s * r * 0.45, Math.pow(k, 1.3)),
            );
          },
          (u) => thin * (1 + 2.6 * Math.pow(Math.abs(2 * lerp(from, 1, u) - 1), 6)) * (1 - broken * (1 - u) * 0.9),
          scratch,
        ),
      );
    }
  };
}
