import { Group, Matrix4, Vector3 } from "three";
import { type Bit, Swarm, dropBit, grains, stream, tilt } from "../fx";
import { grid } from "../geometry";
import type { Kit } from "../kit";
import { clamp, easeInOut, fbm, lerp, noise, phase, seeded, smooth, span } from "../math";
import { BOARD, DISH, board, bowl, dish, linen, rack } from "../props/cookware";
import { pepperMaterial, crystal } from "../props/ingredients";
import { pieceGeometry, pieceMaterial } from "../props/pieces";
import {
  BLOCK,
  HALVES,
  SIDE,
  crust,
  headEdge,
  onSide,
  pinBones,
  salmonPiece,
  sandwich,
  side,
  slanted,
  tweezers,
  wrap,
} from "../props/salmon";
import { knife } from "../props/tools";
import { tray } from "../props/tray";
import type { FishScene } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

type Act = (
  kit: Kit,
  group: Group,
  a: number,
  b: number,
  leave: number,
  shots: Array<[number, Shot]>,
) => (t: number) => void;

const UP = new Vector3(0, 1, 0);
const centre = (from: number, to: number) => side().x((from + to) / 2) * SIDE;

/** Chopped dill, lying on the flesh between two cuts. */
export function dill(
  kit: Kit,
  parent: Group,
  from: number,
  to: number,
  n: number,
  t0: number,
  t1: number,
  size = 0.42,
) {
  const rand = seeded(n);
  const bits = Array.from({ length: n }, (_, i): Bit => {
    const b = 0.1 + 0.82 * rand();
    const u = lerp(headEdge(from, b) + 0.016, to - 0.016, rand());
    return {
      shape: i % 4,
      at: new Vector3(...onSide(u, b, 1)).add(new Vector3(0, 0.02 + rand() * 0.02, 0)),
      turn: tilt(rand, 0.25),
      size: size * (0.75 + rand() * 0.5),
      t0: lerp(t0, t1, i / n),
      from: 1.2,
      luck: rand(),
    };
  });
  const swarm = new Swarm(
    kit,
    parent,
    [1, 2, 3, 4].map((s) => pieceGeometry("aneth", s)),
    pieceMaterial(kit, "aneth"),
    bits,
  );
  return (t: number, gone: (bit: Bit) => number = () => 0) =>
    swarm.draw((bit, look) => {
      dropBit(bit, look, t);
      look.s *= 1 - gone(bit);
      look.c.setScalar(0.8 + 0.35 * bit.luck);
    });
}

/** The bones leave one by one, then the fillet is cut in two. */
const bones: Act = (kit, group, a, b, leave, shots) => {
  const plank = new Group();
  plank.add(board(kit, 2.35, 1.05));
  kit.cast(plank, group, a, leave);
  const fillet = new Group();
  fillet.position.set(-0.2, BOARD, 0);
  kit.cast(fillet, group, a + 0.1, leave);
  const near = salmonPiece(kit, fillet, { from: () => HALVES.head, to: () => HALVES.cut });
  const far = salmonPiece(kit, fillet, { from: () => HALVES.cut, to: () => 0.9 });
  const pins = pinBones(kit, near);
  // Those of the other half move with the fillet as well: they are gone before it is cut.
  const [p0, each] = [a + 1.15, 0.44];
  const p1 = p0 + each * pins.length;
  const pliers = tweezers(kit);
  const hand = new Group();
  hand.add(pliers.group);
  kit.cast(hand, fillet, p0 - 0.4, p1);
  const blade = knife(kit, 2.1);
  blade.rotation.y = -Math.PI / 2;
  const cook = new Group();
  cook.add(blade);
  kit.cast(cook, fillet, p1 + 0.05, p1 + 1.35);
  const at = side().x(HALVES.cut) * SIDE;
  const pull = (f: number) => 0.55 * smooth(span(f, 0.36, 0.74));
  const goal = new Vector3();
  shots.push([a, { target: [0, 0.3, 0], azimuth: -20, elevation: 34, width: 5.4, height: 3.6 }]);
  shots.push([a + 1.9, { target: [0.7, 0.5, 0], azimuth: -16, elevation: 32, width: 2.9, height: 1.9 }]);
  shots.push([p1 - 0.4, { target: [0.25, 0.45, 0], azimuth: -4, elevation: 36, width: 3.1, height: 2.1 }]);
  shots.push([b - 0.2, { target: [-0.1, 0.25, 0], azimuth: 10, elevation: 40, width: 5, height: 3.2 }]);
  return (t) => {
    const g = clamp((t - p0) / each, 0, pins.length - 0.001);
    const i = Math.floor(g);
    const f = g - i;
    pins.forEach((pin, k) => {
      const own = clamp((t - p0) / each - k, 0, 1);
      pin.group.position.copy(pin.out).multiplyScalar(pull(own));
      pin.group.scale.setScalar(own >= 0.86 ? 0.0001 : 1);
    });
    const [pin, next] = [pins[i], pins[Math.min(pins.length - 1, i + 1)]];
    const go = smooth(span(f, 0.78, 1));
    goal.copy(pin.tip).addScaledVector(pin.out, pull(f) + 0.22 * (1 - smooth(span(f, 0, 0.2))));
    hand.position.copy(goal).lerp(goal.clone().copy(next.tip).addScaledVector(next.out, 0.22), go);
    hand.quaternion.setFromUnitVectors(UP, pin.out);
    pliers.open(f < 0.36 ? 1 - smooth(span(f, 0.2, 0.34)) : smooth(span(f, 0.76, 0.9)));
    const c = span(t, p1 + 0.35, p1 + 1.05);
    cook.position.set(at, lerp(0.75, 0.0, smooth(c)), 0.35 - 0.5 * Math.sin(c * Math.PI * 0.9));
    const apart = phase(t, p1 + 1.1, p1 + 1.9);
    near.position.set(0.22 * apart, 0, 0);
    near.rotation.y = -0.05 * apart;
    far.position.set(-0.2 * apart, 0, 0);
    far.rotation.y = 0.05 * apart;
  };
};

/** Dill, then the salt; the other half is turned over it, and the film goes round. */
const close: Act = (kit, group, a, b, leave, shots) => {
  const vessel = new Group();
  vessel.add(dish(kit, "#5f7f86"));
  kit.cast(vessel, group, a, leave);
  const pack = new Group();
  pack.position.y = DISH.floor;
  vessel.add(pack);
  const film = wrap(kit, pack, BLOCK.hw, BLOCK.hd, BLOCK.h);
  const block = new Group();
  const pair = sandwich(kit, block);
  kit.cast(block, pack, a + 0.35, leave);
  const herbs = dill(kit, pair.low, HALVES.head, HALVES.cut, 90, a + 1.4, a + 2.7);
  const salt = crust(kit, pair.low, HALVES.head, HALVES.cut);
  const other = crust(kit, pair.high, HALVES.cut, HALVES.tail);
  other(() => 0.75);
  const [s0, s1] = [a + 2.9, a + 5];
  const rain = [crystal(kit), pepperMaterial(kit)].map((m, i) =>
    grains(kit, pack, m, i ? 90 : 420, {
      from: new Vector3(0, 2.3, 0),
      spread: 0.72,
      floor: 0.42,
      t0: s0,
      t1: s1,
      size: i ? 0.013 : 0.018,
    }),
  );
  const [c0, c1] = [a + 5.3, a + 7.4];
  const [w0, w1] = [a + 7.8, b - 0.9];
  shots.push([a, { target: [0, 0.4, 0], azimuth: -22, elevation: 38, width: 4.7, height: 3.2 }]);
  shots.push([a + 2.6, { target: [-0.1, 0.4, 0.2], azimuth: -12, elevation: 44, width: 3.3, height: 2.4 }]);
  shots.push([a + 5.2, { target: [-0.1, 0.5, 0.2], azimuth: -4, elevation: 40, width: 3.4, height: 2.5 }]);
  shots.push([a + 6.6, { target: [-0.1, 0.8, 0.1], azimuth: 4, elevation: 26, width: 4, height: 3 }]);
  shots.push([b, { target: [-0.15, 0.4, 0.25], azimuth: 18, elevation: 34, width: 3.6, height: 2.6 }]);
  return (t) => {
    herbs(t);
    // It falls from the middle outwards.
    const k = span(t, s0 + 0.2, s1 + 0.3);
    salt((u, y) => 1.05 * smooth(clamp(k * 2.1 - Math.hypot((u - 0.35) * 5, y - 0.5) - 0.12 * noise(u * 60, y * 20))));
    for (const r of rain) r(t);
    pair.over.visible = t > c0 - 0.3;
    pair.over.scale.setScalar(Math.max(0.001, smooth(span(t, c0 - 0.3, c0 + 0.1))));
    pair.close(clamp((t - c0) / (c1 - c0)));
    film(easeInOut(span(t, w0, w1)));
  };
};

/** The water takes the salt away, the paper dries, fresh dill is pressed on. */
const rinse: Act = (kit, group, a, b, leave, shots) => {
  const sink = new Group();
  sink.add(tray(kit));
  const stand = new Group();
  stand.add(rack(kit, 3.1, 1.9));
  stand.position.y = 0.05;
  sink.add(stand);
  kit.cast(sink, group, a, leave);
  const { head, cut } = HALVES;
  const piece = new Group();
  piece.scale.setScalar(1.3);
  piece.position.y = 0.32;
  const inner = new Group();
  inner.position.x = -centre(head, cut);
  piece.add(inner);
  kit.cast(piece, group, a + 0.1, leave);
  const bare = salmonPiece(kit, inner, { from: () => head, to: () => cut, cured: true });
  const old = crust(kit, bare, head, cut, true);
  const tired = dill(kit, bare, head, cut, 70, a - 9, a - 8, 0.36);
  const fresh = dill(kit, bare, head, cut, 300, b - 2.2, b - 0.9, 0.2);
  const [w0, w1] = [a + 0.9, a + 3.1];
  const water = kit.mat("tap water", () => ({
    color: "#dff1f7",
    roughness: 0.05,
    transparent: true,
    opacity: 0.55,
    clearcoat: 1,
    envMapIntensity: 1.6,
    depthWrite: false,
  }));
  const jets = [0, 1, 2, 3, 4].map(() => stream(kit, group, water));
  const splash = grains(kit, group, water, 160, {
    from: new Vector3(0, 0.95, 0),
    spread: 1.25,
    floor: 0.1,
    t0: w0 + 0.2,
    t1: w1,
    size: 0.024,
  });
  const cloth = new Group();
  const drape =
    (k: number) =>
    (u: number, v: number): [number, number, number] => {
      const [x, z] = [(u - 0.5) * 2.7, (v - 0.5) * 2.1];
      const edge = clamp(Math.max(Math.abs(x) - 0.85, Math.abs(z) - 0.62) / 0.5);
      return [x, -0.42 * smooth(edge) * k + 0.025 * (fbm(x * 3, z * 3) - 0.5), z];
    };
  const paper = grid(40, 40, drape(1), { flat: true });
  kit.mesh(
    paper,
    kit.mat("kitchen paper", () => ({
      color: "#f8f5ee",
      roughness: 1,
      side: 2,
      bumpMap: kit.grain(50, 2),
      bumpScale: 2,
    })),
    cloth,
  );
  const [p0, p1] = [w1 + 0.25, w1 + 1.55];
  kit.cast(cloth, group, p0, p1);
  const [from, away] = [new Vector3(), new Vector3()];
  shots.push([a, { target: [0, 0.5, 0], azimuth: -22, elevation: 34, width: 4.6, height: 3.1 }]);
  shots.push([w0 + 1, { target: [0, 0.6, 0], azimuth: -12, elevation: 36, width: 3.5, height: 2.5 }]);
  shots.push([p1, { target: [0, 0.55, 0], azimuth: 4, elevation: 42, width: 3.4, height: 2.4 }]);
  shots.push([b, { target: [0, 0.5, 0.05], azimuth: 14, elevation: 38, width: 2.9, height: 2 }]);
  return (t) => {
    // The jet goes from the head to the tail, and the salt leaves behind it.
    const run = span(t, w0 + 0.2, w1);
    const x = lerp(1.25, -1.3, run);
    const done = (u: number, y: number) => {
      const px = (side().x(u) * SIDE - centre(head, cut)) * 1.3;
      return smooth(clamp((px - x + 0.1 + 0.25 * (noise(u * 30, y * 9) - 0.5)) / 0.3));
    };
    old((u, y) => 1 - done(u, y) - 0.001);
    tired(t, (bit) => done(0.59 - bit.at.x / SIDE, 0.5));
    fresh(t);
    const [on, off] = [span(t, w0 - 0.1, w0 + 0.2), span(t, w1 - 0.1, w1 + 0.15)];
    jets.forEach((jet, i) => {
      from.set(x + 0.03 * Math.sin(i * 2.4), 2.9, -0.5 + i * 0.24);
      jet(t + i * 0.37, from, away.set(0, 0, 0.05), 0.78, on, off);
    });
    splash(t);
    const press = smooth(span(t, p0 + 0.1, p0 + 0.6)) - smooth(span(t, p1 - 0.35, p1));
    cloth.position.set(0, lerp(1.7, 0.93, press) - 0.02 * Math.sin(span(t, p0 + 0.6, p1 - 0.35) * Math.PI * 4), 0);
    paper.reshape(drape(0.35 + 0.65 * press));
  };
};

const SLICE = { first: 0.668, step: 0.0125, n: 6, angle: 0.5, floor: 0.24 };

/** Thin slices, the blade almost flat, from the tail. They leave the skin and lie on the plate. */
const slice: Act = (kit, group, a, b, leave, shots) => {
  const table = new Group();
  const cloth = linen(kit, 3, 2.4);
  cloth.position.set(-1.15, 0, 1.15);
  cloth.rotation.y = 0.2;
  table.add(cloth);
  const plank = board(kit, 1.75, 0.72);
  plank.position.set(0.55, 0, -0.65);
  table.add(plank);
  const plate = bowl(kit, 1.05, 0.11, "#f3ead9", "#f8f1e4");
  plate.position.set(-1.1, 0.04, 1.2);
  table.add(plate);
  const cup = bowl(kit, 0.42, 0.34, "#5f7f86");
  cup.position.set(0.95, 0, 1.15);
  table.add(cup);
  const sauce = grid(
    16,
    48,
    (u, v) => {
      const w = v * Math.PI * 2;
      const r = u * 0.35;
      return [Math.cos(w) * r, 0.27 + 0.02 * Math.sin(r * 26 - w) * (1 - u), -Math.sin(w) * r];
    },
    { wrap: true, flat: true },
  );
  const surface = kit.mesh(
    sauce,
    kit.food("dill sauce", { color: "#dcb64a", rough: 0.25, wet: 0.7, relief: 0.1 }),
    table,
  );
  surface.position.copy(cup.position);
  kit.cast(table, group, a, leave);

  const holder = new Group();
  holder.position.set(0.62, BOARD, -0.65);
  kit.cast(holder, group, a + 0.15, leave);
  const { first, step, n, angle, floor } = SLICE;
  // The fillet is drawn taller than it is: the cut leans in its own space.
  const cot = 1.55 / Math.tan(angle);
  const plane = (i: number) => slanted(side(), first - i * step, cot);
  const flesh = { back: () => 0.05, belly: () => 0.93, floor, cured: true, dill: true };
  const wide = { back: () => 0.05, belly: () => 0.93, ceiling: floor, cured: true };
  salmonPiece(kit, holder, { ...flesh, from: () => 0.34, to: plane(n) });
  salmonPiece(kit, holder, { ...wide, from: () => 0.34, to: () => 0.71 });
  const slices = Array.from({ length: n }, (_, i) => {
    const x = side().x(first - (i + 1) * step) * SIDE;
    const turn = new Group();
    const body = salmonPiece(kit, turn, { ...flesh, from: plane(i + 1), to: plane(i), nu: 10, nb: 90 });
    body.position.x = -x;
    holder.add(turn);
    return { turn, x };
  });

  const blade = new Group();
  const tool = knife(kit, 2.3);
  tool.quaternion.setFromRotationMatrix(
    new Matrix4().makeBasis(
      new Vector3(0, 0, 1),
      new Vector3(Math.cos(angle), Math.sin(angle), 0),
      new Vector3(-Math.sin(angle), Math.cos(angle), 0),
    ),
  );
  blade.add(tool);
  const [c0, each] = [a + 1.3, 1.22];
  const c1 = c0 + each * n;
  kit.cast(blade, holder, c0 - 0.45, c1 - 0.3);
  const over = (i: number, k: number) => {
    // From above the flesh down to the skin, in the plane of the cut.
    const y = lerp(0.6, 0.11, k);
    const x = side().x(first - i * step) * SIDE;
    return new Vector3(x + y / Math.tan(angle), y, 0.5 - 0.75 * Math.sin(k * Math.PI * 0.85));
  };
  shots.push([a, { target: [0, 0.3, 0.2], azimuth: -22, elevation: 38, width: 5.6, height: 3.8 }]);
  shots.push([c0 + 1, { target: [0.0, 0.3, 0.4], azimuth: -24, elevation: 32, width: 3.7, height: 2.6 }]);
  shots.push([c0 + each * 4, { target: [-0.4, 0.25, 0.75], azimuth: -12, elevation: 40, width: 4, height: 2.9 }]);
  shots.push([b, { target: [-0.75, 0.15, 1.2], azimuth: 4, elevation: 44, width: 3.7, height: 2.6 }]);
  const rest = new Vector3();
  return (t) => {
    const g = clamp((t - c0) / each, 0, n - 0.001);
    const i = Math.floor(g);
    const f = g - i;
    const down = smooth(span(f, 0.02, 0.58));
    const back = smooth(span(f, 0.66, 1));
    blade.position.copy(over(i + 1, down)).lerp(over(Math.min(n, i + 2), 0), back);
    blade.position.y += 0.35 * Math.sin(back * Math.PI);
    slices.forEach(({ turn, x }, k) => {
      const own = (t - c0) / each - k;
      const peel = 0.12 * smooth(span(own, 0.2, 0.58));
      const go = easeInOut(span(own, 0.6, 1.25));
      const fan = k - (n - 1) / 2;
      rest.set(
        -1.5 - holder.position.x + 0.15 * fan,
        0.1 + 0.018 * k - holder.position.y,
        1.2 - holder.position.z + 0.05 * fan,
      );
      turn.position.set(x, 0, 0).lerp(rest, go);
      turn.position.y += 0.75 * Math.sin(Math.PI * go);
      turn.position.x -= peel * 0.12 * (1 - go);
      turn.rotation.set(0, 0.1 * fan * go, -angle * go + peel * (1 - go), "YXZ");
    });
  };
};

const ACTS = { aretes: bones, refermer: close, rincer: rinse, trancher: slice };

/** A side of salmon, from the pin bones to the slices. */
export const salmon =
  (script: FishScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const shots: Array<[number, Shot]> = [];
    const end = marks[marks.length - 1];
    const parts = script.chapters.map((c, i) => {
      const [a, b] = [marks[i], marks[i + 1]];
      return ACTS[c.act](kit, group, a, b, b >= end - 0.01 ? Infinity : b - 0.1, shots);
    });
    return {
      group,
      update: (t) => parts.forEach((p) => p(t)),
      camera: follow(shots),
      mood: () => room(ROOM[script.room ?? "sky"]),
      locate: (_id, out) => void out.set(0.5, 0.7, 0.2),
    };
  };
