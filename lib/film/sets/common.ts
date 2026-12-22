import { LIES, isModelled } from "../props/shapes";
import { type Object3D, type Quaternion, Vector3 } from "three";
import { food } from "../foods";
import { type Bit, Swarm, dropBit, tilt } from "../fx";
import type { Kit } from "../kit";
import { fbm, lerp, seeded, smooth, span } from "../math";
import { DISH } from "../props/cookware";
import { cookTint, pieceGeometry, pieceMaterial } from "../props/pieces";
import { CHEESE, HALVES } from "../props/reblochon";
import { type Contents, piecesOf } from "../script";
import type { Mood, Shot } from "../types";

/** Studio colours of the films: one per place, so that the eye knows when the place changes. */
export const ROOM = {
  cream: "#ddd0bb",
  sage: "#b4bda3",
  sky: "#a9bbc2",
  ochre: "#d9bd8c",
  rose: "#d9b3a0",
  night: "#2a1710",
};

export const room = (backdrop: string, o: Partial<Mood> = {}): Mood => ({
  backdrop,
  floor: backdrop,
  soft: 0.62,
  key: 1,
  ...o,
});

/** A shot that drifts from `a` to `b` during the whole scene: the picture is never still. */
export const drift = (a: Shot, b: Shot, k: number): Shot => ({
  target: [0, 1, 2].map((i) => lerp(a.target[i], b.target[i], k)) as Shot["target"],
  azimuth: lerp(a.azimuth, b.azimuth, k),
  elevation: lerp(a.elevation, b.elevation, k),
  width: lerp(a.width, b.width, k),
  height: lerp(a.height, b.height, k),
});

/** Follows several shots, one after the other: [second, shot]. */
export function follow(shots: Array<[number, Shot]>) {
  return (t: number): Shot => {
    let i = 0;
    while (i < shots.length - 2 && t > shots[i + 1][0]) i++;
    const [[ta, a], [tb, b]] = [shots[i], shots[i + 1]];
    return drift(a, b, smooth(span(t, ta, tb)));
  };
}

/* --------------------------------- the dish -------------------------------- */

export const inside = (x: number, z: number, margin: number) => {
  const [hw, hd, r] = [DISH.innerW - margin, DISH.innerD - margin, 0.3];
  const [dx, dz] = [Math.max(0, Math.abs(x) - hw + r), Math.max(0, Math.abs(z) - hd + r)];
  return Math.abs(x) < hw && Math.abs(z) < hd && Math.hypot(dx, dz) < r;
};

const dishBits = (
  n: number,
  seed: number,
  o: {
    margin: number;
    layers: number;
    y0: number;
    step: number;
    lean: number;
    shapes: number;
    pressed: boolean;
    drop: [number, number];
  },
) => {
  const rand = seeded(seed);
  const out: Bit[] = [];
  const perLayer = Math.ceil(n / o.layers);
  for (let l = 0; l < o.layers; l++) {
    const layer: Array<[number, number]> = [];
    while (layer.length < perLayer && out.length + layer.length < n) {
      let [best, far]: [[number, number], number] = [[0, 0], -1];
      for (let k = 0; k < 16; k++) {
        const p: [number, number] = [(rand() - 0.5) * 2 * DISH.innerW, (rand() - 0.5) * 2 * DISH.innerD];
        if (n === 1) p[0] = p[1] = 0;
        if (!inside(p[0], p[1], o.margin)) continue;
        const near = layer.reduce((m, q) => Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])), 9);
        if (near > far) [best, far] = [p, near];
      }
      layer.push(best);
    }
    for (const [x, z] of layer) {
      // Under the cheese, everything lies lower and flatter: it is what carries it.
      const pressed = o.pressed && HALVES.some(([cx, cz]) => Math.hypot(x - cx, z - cz) < CHEESE.r + 0.06);
      out.push({
        shape: Math.floor(rand() * o.shapes),
        at: new Vector3(x, o.y0 + o.step * l + rand() * 0.03 - (pressed ? (0.075 * (l + 1)) / o.layers : 0), z),
        turn: tilt(rand, o.lean * (pressed ? 0.35 : 1)),
        size: 0.9 + rand() * 0.22,
        t0: 0,
        from: 2.3 + rand() * 0.6,
        luck: rand(),
      });
    }
  }
  out.forEach((b, i) => (b.t0 = lerp(o.drop[0], o.drop[1], i / out.length)));
  return out;
};

/** What lies under the cover: the first food is the bed, the others lie on it. `drop` is when they fall in the dish. */
export function filling(kit: Kit, parent: Object3D, contents: Contents, drop: [number, number] = [-9, -8]) {
  const [a, b] = drop;
  const pressed = contents.cover === "reblochon";
  // Roasted: everything lies on the bottom, side by side, and goes from raw to golden.
  const bare = contents.cover === "nu";
  const piles = (contents.under ?? []).map((p, i) => {
    const { food: name, n } = piecesOf(p);
    const f = food(name);
    const bed = bare || i === 0;
    // What is modelled says how it lies: a roast, slices, rolls.
    const own = f.piece && isModelled(f.piece) ? { ...LIES[f.piece], k: f.size ?? 1 } : null;
    const bits = dishBits(n, [5, 8, 9, 10, 11][i % 5], {
      margin: own
        ? Math.min(0.62, own.margin * own.k * 0.8)
        : bare
          ? 0.24 + 0.2 * Math.max(0, (f.size ?? 1) - 0.9)
          : bed
            ? 0.24
            : i === 1
              ? 0.16
              : 0.3,
      layers: own
        ? Math.max(1, Math.round((n * own.margin * own.k * own.margin * own.k) / 2.2))
        : bare
          ? n > 60
            ? 2
            : 1
          : bed
            ? 3
            : 2,
      y0: own ? (i ? 0.2 : DISH.floor) + own.lift * own.k : bed ? (bare && i ? 0.36 : 0.15) : 0.32,
      step: own ? own.step * own.k : bed ? 0.1 : 0.12,
      lean: own ? 0.05 : bed ? 0.34 : 0.5,
      shapes: 4,
      pressed,
      drop: bed ? [a, b] : [a + (b - a) * 0.28, b + 0.13],
    });
    for (const bit of bits) bit.size *= (f.size ?? 1) * (1 - (f.shrink ?? 0) * 0.5);
    return {
      bed,
      tint: cookTint(f),
      swarm: new Swarm(
        kit,
        parent,
        [1, 2, 3, 4].map((s) => pieceGeometry(name, s)),
        pieceMaterial(kit, name),
        bits,
      ),
    };
  });
  /** `brown` is the last colour the oven gives; `move` lets a scene take some pieces away. */
  return (t: number, brown = 0, move?: (bit: Bit, p: Vector3, q: Quaternion) => number) => {
    for (const { bed, tint, swarm } of piles)
      swarm.draw((bit, look) => {
        dropBit(bit, look, t);
        if (move) look.s *= move(bit, look.p, look.q);
        tint(look.c, bare ? 0.95 * brown : bed ? 0.2 + 0.6 * brown : 0.88 + 0.3 * brown, bit.luck);
      });
  };
}

/** Height of the filling at a point of the dish. */
export const bed = (x: number, z: number) => 0.4 + 0.07 * (fbm(x * 2.6 + 3, z * 2.6) - 0.5) * 2;
