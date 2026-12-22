import { Color, Group, type Object3D, Quaternion, Vector3 } from "three";
import { type Bit, Swarm, dropBit, stirBit, tilt } from "../fx";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, lerp, scatter, seeded, smooth, span } from "../math";
import { CHEESE, HALVES } from "../props/reblochon";
import { DISH, PAN, RING, burner, pan } from "../props/cookware";
import {
  lardonGeometry,
  lardonMaterial,
  onionMaterial,
  onionSliver,
  potatoFleshMaterial,
  roundGeometry,
} from "../props/ingredients";
import { spatula } from "../props/tools";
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

/* ---------------------------------- the pan -------------------------------- */

const RAW = new Color("#ffffff");
const GOLD = new Color("#bfae78");
const DARK = new Color("#9a7c4c");
const ONION_RAW = new Color("#fbf6ea");
const ONION_BLOND = new Color("#f0cd90");
const ONION_GOLD = new Color("#d9a35a");

/** Raw to golden, a little faster for some pieces than for others. */
export function lardonTint(c: Color, k: number, luck: number) {
  const d = clamp(k * (0.85 + luck * 0.4));
  c.copy(RAW).lerp(GOLD, smooth(d));
  if (d > 0.75) c.lerp(DARK, (d - 0.75) * 1.4 * luck);
}
export function onionTint(c: Color, k: number, luck: number) {
  c.copy(ONION_RAW).lerp(ONION_BLOND, smooth(clamp(k * (0.8 + luck * 0.4))));
  if (k > 0.7) c.lerp(ONION_GOLD, (k - 0.7) * 1.8 * luck);
}

interface Pile {
  kit: Kit;
  parent: Object3D;
  count: number;
  /** When the first and the last piece fall. */
  drop: [number, number];
  seed: number;
  from?: number;
}

const panBits = (o: Pile, shapes: number, r: number, y0: number, step: number, lean: number, size: number): Bit[] => {
  const rand = seeded(o.seed);
  return scatter(o.count, r, rand).map(([x, z], i) => ({
    shape: i % shapes,
    at: new Vector3(x, y0 + step * Math.floor(i / Math.max(1, o.count / 2.2)), z),
    turn: tilt(rand, lean),
    size: size * (0.88 + rand() * 0.24),
    t0: lerp(o.drop[0], o.drop[1], i / o.count),
    from: (o.from ?? 3) * (0.9 + rand() * 0.25),
    luck: rand(),
  }));
};

export const lardonsInPan = (o: Pile) =>
  new Swarm(
    o.kit,
    o.parent,
    [1, 2, 3].map(lardonGeometry),
    lardonMaterial(o.kit),
    panBits(o, 3, PAN.radius - 0.3, 0.14, 0.05, 0.16, 0.92),
  );
export const onionsInPan = (o: Pile) =>
  new Swarm(
    o.kit,
    o.parent,
    [1, 2, 3, 4].map(onionSliver),
    onionMaterial(o.kit),
    panBits(o, 4, PAN.radius - 0.3, 0.18, 0.05, 0.4, 0.95),
  );
export const roundsInPan = (o: Pile) =>
  new Swarm(
    o.kit,
    o.parent,
    [1, 2, 3, 4].map((s) => roundGeometry(s)),
    potatoFleshMaterial(o.kit),
    panBits(o, 4, PAN.radius - 0.32, 0.21, 0.12, 0.24, 1),
  );

/** The ring, the pan on it, and the spatula that goes round: `at(turns)` places it, `lift` takes it out. */
export function panStation(kit: Kit, group: Object3D, spatulaIn: number, enter = -10, spatulaOut = Infinity) {
  // The flames belong to the ring: they come and go with it.
  const ring = burner(kit);
  kit.cast(ring, group, enter);
  const vessel = new Group();
  vessel.position.y = RING;
  vessel.add(pan(kit));
  kit.cast(vessel, group, enter > 0 ? enter + 0.12 : enter);
  const tool = spatula(kit);
  const holder = new Group();
  holder.add(tool);
  kit.cast(holder, group, spatulaIn, spatulaOut);
  const lean = new Quaternion();
  const swing = (angle: number, lift: number) => {
    const r = 0.66;
    holder.position.set(Math.cos(angle) * r, RING + 0.1 + lift * 1.1, -Math.sin(angle) * r);
    // The handle stays on the same side, as in a hand; only the blade goes round.
    const [hx, hz] = [1.15 - Math.cos(angle) * 0.35, 0.75 + Math.sin(angle) * 0.35];
    const up = new Vector3(hx, 1.75, hz).normalize();
    lean.setFromUnitVectors(new Vector3(0, 1, 0), up);
    tool.quaternion.copy(lean);
    tool.rotateY(-angle * 0.35);
  };
  return { ring, vessel, swing };
}

export { dropBit, stirBit };

/* --------------------------------- the dish -------------------------------- */

export const inside = (x: number, z: number, margin: number) => {
  const [hw, hd, r] = [DISH.innerW - margin, DISH.innerD - margin, 0.3];
  const [dx, dz] = [Math.max(0, Math.abs(x) - hw + r), Math.max(0, Math.abs(z) - hd + r)];
  return Math.abs(x) < hw && Math.abs(z) < hd && Math.hypot(dx, dz) < r;
};

const dishBits = (
  n: number,
  seed: number,
  o: { margin: number; layers: number; y0: number; step: number; lean: number; shapes: number; drop: [number, number] },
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
        if (!inside(p[0], p[1], o.margin)) continue;
        const near = layer.reduce((m, q) => Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])), 9);
        if (near > far) [best, far] = [p, near];
      }
      layer.push(best);
    }
    for (const [x, z] of layer) {
      // Under the cheese, everything lies lower and flatter: it is what carries it.
      const pressed = HALVES.some(([cx, cz]) => Math.hypot(x - cx, z - cz) < CHEESE.r + 0.06);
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

/** What lies under the cheese: potatoes, lardons, onions, cooked. `drop` is when they fall in the dish. */
export function filling(kit: Kit, parent: Object3D, drop: [number, number] = [-9, -8]) {
  const [a, b] = drop;
  const rounds = new Swarm(
    kit,
    parent,
    [1, 2, 3, 4].map((s) => roundGeometry(s)),
    potatoFleshMaterial(kit),
    dishBits(78, 5, { margin: 0.24, layers: 3, y0: 0.15, step: 0.1, lean: 0.34, shapes: 4, drop: [a, b] }),
  );
  const lardons = new Swarm(
    kit,
    parent,
    [1, 2, 3].map(lardonGeometry),
    lardonMaterial(kit),
    dishBits(52, 8, {
      margin: 0.16,
      layers: 2,
      y0: 0.32,
      step: 0.12,
      lean: 0.5,
      shapes: 3,
      drop: [a + (b - a) * 0.25, b + 0.12],
    }),
  );
  const onions = new Swarm(
    kit,
    parent,
    [1, 2, 3, 4].map(onionSliver),
    onionMaterial(kit),
    dishBits(40, 9, {
      margin: 0.3,
      layers: 2,
      y0: 0.32,
      step: 0.12,
      lean: 0.55,
      shapes: 4,
      drop: [a + (b - a) * 0.3, b + 0.15],
    }),
  );
  /** `brown` is the last colour the oven gives; `move` lets a scene take some pieces away. */
  return (t: number, brown = 0, move?: (bit: Bit, p: Vector3, q: Quaternion) => number) => {
    const settle = (bit: Bit, look: Parameters<Parameters<Swarm["draw"]>[0]>[1]) => {
      dropBit(bit, look, t);
      if (move) look.s *= move(bit, look.p, look.q);
    };
    const toast = new Color("#d79a4e");
    rounds.draw((bit, look) => {
      settle(bit, look);
      look.c.set("#fff3d6").lerp(toast, brown * bit.luck * 0.75);
    });
    lardons.draw((bit, look) => {
      settle(bit, look);
      lardonTint(look.c, 0.92 + brown * 0.3, bit.luck);
    });
    onions.draw((bit, look) => {
      settle(bit, look);
      onionTint(look.c, 0.85 + brown * 0.3, bit.luck);
    });
  };
}

/** Height of the filling at a point of the dish. */
export const bed = (x: number, z: number) => 0.4 + 0.07 * (fbm(x * 2.6 + 3, z * 2.6) - 0.5) * 2;
export { TAU };
