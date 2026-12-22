import { Group, Vector3 } from "three";
import { type Bit, Swarm, dropBit, steam, tilt } from "../fx";
import type { Kit } from "../kit";
import { TAU, clamp, easeIn, easeInOut, easeOut, fall, hold, lerp, phase, seeded, smooth, span } from "../math";
import { BOARD, board, bowl, linen } from "../props/cookware";
import { BREAD, FILLING, type Outline, WHOLE, bechamel, half, ham, melted, slice, threads } from "../props/croque";
import { butter, leafGeometry, leafMaterial } from "../props/ingredients";
import { OVEN, oven } from "../props/oven";
import { pieceGeometry, pieceMaterial } from "../props/pieces";
import { knife, ladle, spatula } from "../props/tools";
import { TRAY, paperSheet, tray } from "../props/tray";
import type { CroqueScene } from "../script";
import { mixMood } from "../stage";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

interface Act {
  update: (t: number) => void;
  shots: Array<[number, Shot]>;
}

/** The four croques on their tray. */
const PLACES: Array<[number, number]> = [
  [-0.75, -0.64],
  [0.75, -0.64],
  [-0.75, 0.64],
  [0.75, 0.64],
];
const ON_TRAY = TRAY.floor + 0.025;

/** Goes from one place to the next: where the hand is, and how far it is into its gesture (0 to 1). */
const walk = (t: number, from: number, step: number, places: Array<[number, number]>) => {
  const f = clamp((t - from) / step, 0, places.length - 0.001);
  const i = Math.floor(f);
  const [p, q] = [places[i], places[Math.min(places.length - 1, i + 1)]];
  const move = smooth(clamp((f - i - 0.75) / 0.25));
  return { x: lerp(p[0], q[0], move), z: lerp(p[1], q[1], move), i, k: clamp((f - i) / 0.75), move };
};

/** Eight slices on the board, and the knife that butters them one after the other. */
function buttering(kit: Kit, group: Group, a: number, b: number): Act {
  const setting = new Group();
  setting.add(board(kit, 2.42, 1.26));
  kit.cast(setting, group, a, b - 0.1);
  const places = [0.57, -0.57].flatMap((z) => [-1.68, -0.56, 0.56, 1.68].map((x): [number, number] => [x, z]));
  const rand = seeded(9);
  const slices = places.map(([x, z], i) => {
    const g = new Group();
    g.position.set(x, BOARD, z);
    g.rotation.y = (rand() - 0.5) * 0.07;
    kit.cast(g, setting, a + 0.15 + i * 0.05);
    return slice(kit, g, WHOLE, i + 1);
  });
  const plate = new Group();
  plate.add(bowl(kit, 0.62, 0.1, "#5f7f86", "#f4ead8"));
  const block = butter(kit, 0.62, 0.28, 0.36);
  block.position.y = 0.06;
  block.rotation.y = 0.3;
  plate.add(block);
  plate.position.set(0.9, 0, -1.95);
  kit.cast(plate, group, a + 0.2, b - 0.1);
  const [from, step] = [a + 1.15, 0.66];
  const blade = knife(kit, 1.15, "beech");
  // The blade lies almost flat, across the slice; its handle comes towards us.
  blade.rotation.set(0.95, 0, 0);
  const turn = new Group();
  turn.rotation.y = -Math.PI / 2 + 0.12;
  turn.add(blade);
  const hand = new Group();
  hand.add(turn);
  kit.cast(hand, group, from - 0.4, from + step * 8 + 0.05);
  return {
    update(t) {
      const w = walk(t, from, step, places);
      slices.forEach((s, i) => s({ butter: i < w.i ? 1 : i === w.i ? w.k : 0 }));
      hand.position.set(
        lerp(places[w.i][0] + lerp(-0.52, 0.52, w.k), w.x - 0.52, w.move),
        BOARD + BREAD.h + 0.02 + 0.22 * Math.sin(Math.PI * w.move),
        w.z + 0.05,
      );
    },
    shots: [
      [a, { target: [0, 0.2, -0.25], azimuth: -22, elevation: 38, width: 5.9, height: 4 }],
      [a + 1.4, { target: [-0.5, 0.2, 0.1], azimuth: -14, elevation: 44, width: 4.2, height: 2.8 }],
      [a + 4.6, { target: [0.1, 0.2, 0], azimuth: -2, elevation: 46, width: 4.6, height: 2.9 }],
      [b, { target: [0, 0.2, 0], azimuth: 12, elevation: 44, width: 5, height: 3.1 }],
    ],
  };
}

/** Sauce, cheese, ham, cheese; then the lid turns over and comes down. */
function filling(kit: Kit, group: Group, a: number, b: number): Act {
  const setting = new Group();
  setting.add(tray(kit));
  paperSheet(kit, setting)(1);
  kit.cast(setting, group, a, b - 0.1);
  const floor = ON_TRAY + BREAD.h;
  const rand = seeded(17);
  const [sauceAt, sauceStep] = [a + 1.1, 0.52];
  const lidAt = (i: number) => a + 7 + i * 0.5;
  const croques = PLACES.map(([x, z], i) => {
    const g = new Group();
    g.position.set(x, 0, z);
    g.rotation.y = (rand() - 0.5) * 0.08;
    setting.add(g);
    const base = new Group();
    base.position.y = ON_TRAY;
    g.add(base);
    slice(kit, base, WHOLE, i + 1);
    const spot = new Group();
    spot.position.y = floor;
    g.add(spot);
    const sauce = bechamel(kit, spot, i + 1);
    const leaf = new Group();
    leaf.rotation.y = i % 2 ? Math.PI : 0;
    g.add(leaf);
    ham(kit, leaf, i + 1);
    // The lid: its middle is the axis it turns about.
    const lid = new Group();
    g.add(lid);
    const bread = new Group();
    bread.position.y = -BREAD.h / 2;
    lid.add(bread);
    slice(kit, bread, WHOLE, i + 5)({ butter: 1 });
    const under = new Group();
    under.position.y = -BREAD.h / 2;
    under.rotation.x = Math.PI;
    lid.add(under);
    bechamel(kit, under, i + 5)(1);
    return { leaf, lid, sauce };
  });
  const flakes = (n: number, y: number, t0: number, t1: number): Bit[] =>
    PLACES.flatMap(([x, z], c) =>
      Array.from({ length: n }, (_, i) => ({
        shape: i % 4,
        at: new Vector3(x + (rand() - 0.5) * 0.82, y + 0.03 * rand(), z + (rand() - 0.5) * 0.82),
        turn: tilt(rand, 0.35),
        size: 0.85 + rand() * 0.3,
        t0: lerp(t0, t1, (c + i / n) / 4),
        from: 1.6,
        luck: rand(),
      })),
    );
  const cheese = [flakes(34, floor + 0.065, a + 3.3, a + 4.3), flakes(34, floor + 0.17, a + 5.6, a + 6.6)].map(
    (bits) =>
      new Swarm(
        kit,
        setting,
        [1, 2, 3, 4].map((s) => pieceGeometry("comté", s)),
        pieceMaterial(kit, "comté"),
        bits,
      ),
  );
  const spoon = new Group();
  const tool = ladle(kit);
  tool.scale.setScalar(0.62);
  tool.rotation.y = 0.45;
  spoon.add(tool);
  kit.cast(spoon, setting, sauceAt - 0.4, sauceAt + sauceStep * 4 + 0.05);
  return {
    update(t) {
      const w = walk(t, sauceAt, sauceStep, PLACES);
      const turn = w.k * TAU * 1.5;
      const r = 0.24 * smooth(w.k) * (1 - w.move);
      spoon.position.set(
        w.x + Math.cos(turn) * r,
        floor + 0.1 + 0.2 * (1 - smooth(clamp(w.k * 5))) + 0.25 * Math.sin(Math.PI * w.move),
        w.z + Math.sin(turn) * r,
      );
      croques.forEach(({ leaf, lid, sauce }, i) => {
        const at = sauceAt + i * sauceStep;
        sauce(smooth(clamp((t - at - 0.06) / (sauceStep * 0.8))), t > at + 0.04);
        const h0 = a + 4.5 + i * 0.2;
        leaf.visible = t > h0;
        leaf.position.y = floor + 0.105 + fall(t, h0, 1.5, 0.01);
        const s = Math.min(1, clamp((t - h0) / 0.2));
        leaf.scale.setScalar(Math.max(0.01, smooth(s)));
        const l0 = lidAt(i);
        const over = easeInOut(clamp((t - l0 - 0.35) / 0.6));
        const down = easeInOut(clamp((t - l0 - 0.7) / 0.5));
        lid.visible = t > l0;
        lid.scale.setScalar(Math.max(0.01, easeOut(clamp((t - l0) / 0.3))));
        lid.rotation.x = Math.PI * (1 - over);
        lid.position.y = lerp(floor + 1.05, floor + 0.2 + BREAD.h / 2, down);
      });
      cheese.forEach((swarm, k) =>
        swarm.draw((bit, look) => {
          dropBit(bit, look, t);
          // Pressed by the lid.
          const c = PLACES.findIndex(([x, z]) => Math.abs(bit.at.x - x) < 0.5 && Math.abs(bit.at.z - z) < 0.5);
          look.p.y -= (k ? 0.045 : 0.01) * smooth(clamp((t - lidAt(c) - 1.05) / 0.15));
        }),
      );
    },
    shots: [
      [a, { target: [0, 0.2, 0], azimuth: -24, elevation: 38, width: 5.4, height: 3.7 }],
      [a + 1.7, { target: [0, 0.2, 0], azimuth: -16, elevation: 44, width: 4, height: 2.8 }],
      [a + 5, { target: [0, 0.25, 0.1], azimuth: -5, elevation: 40, width: 3.7, height: 2.6 }],
      [a + 7.2, { target: [0, 0.5, 0], azimuth: 4, elevation: 34, width: 4.2, height: 3.1 }],
      [b, { target: [0, 0.3, 0.1], azimuth: 16, elevation: 30, width: 3.7, height: 2.5 }],
    ],
  };
}

/** A whole croque, about its own middle, so that it can be turned. */
function croqueOf(kit: Kit, parent: Group, seed: number) {
  const body = new Group();
  parent.add(body);
  const middle = BREAD.h + FILLING / 2;
  const part = (y: number) => {
    const g = new Group();
    g.position.y = y - middle;
    body.add(g);
    return g;
  };
  const [low, high] = [slice(kit, part(0), WHOLE, seed), slice(kit, part(BREAD.h + FILLING), WHOLE, seed + 4)];
  const cheese = melted(kit, part(BREAD.h), WHOLE, seed);
  return {
    body,
    middle,
    draw(first: number, second: number, melt: number, over: boolean) {
      high({ butter: 1, top: first });
      low({ under: second });
      cheese(melt, over);
    },
  };
}

/** In the oven: one side browns, the spatula turns them, then the other. */
function grilling(kit: Kit, group: Group, a: number, b: number): Act & { into: number } {
  const four = oven(kit);
  kit.cast(four.group, group, a + 0.4);
  const plat = new Group();
  const sheet = new Group();
  sheet.add(tray(kit));
  paperSheet(kit, sheet)(1);
  sheet.scale.setScalar(0.94);
  plat.add(sheet);
  kit.cast(plat, group, a + 0.95);
  const croques = PLACES.map(([x, z], i) => {
    const g = new Group();
    g.position.set(x, ON_TRAY, z);
    sheet.add(g);
    return croqueOf(kit, g, i + 1);
  });
  const mist = steam(kit, plat, [0, 0.5, 0], 2.6, 1.7, 2);
  const [open, slide, shut, into] = [a + 0.95, a + 1.65, a + 2.65, a + 3.35];
  const turnAt = (i: number) => a + 7.7 + [2, 3, 0, 1].indexOf(i) * 0.42;
  const lifter = new Group();
  const tool = spatula(kit);
  tool.rotation.set(1, 0, -0.62);
  lifter.add(tool);
  kit.cast(lifter, sheet, a + 7.2, a + 9.55);
  const order = [2, 3, 0, 1].map((i) => PLACES[i]);
  return {
    into,
    update(t) {
      const door = smooth(span(t, open, open + 0.65)) * (1 - easeIn(span(t, shut, shut + 0.55)));
      four.set(door, smooth(span(t, a + 0.7, a + 1.6)), smooth(span(t, into + 0.1, into + 0.9)));
      const k = phase(t, slide, slide + 1);
      plat.position.set(0, OVEN.rack + 0.24 * (1 - smooth(clamp((k - 0.7) / 0.3))), lerp(4.5, 0.02, k));
      const first = smooth(span(t, into + 0.9, a + 7.8));
      const second = smooth(span(t, a + 9.1, b - 1));
      const melt = 0.34 * first + 0.66 * second;
      croques.forEach(({ body, middle, draw }, i) => {
        const f = clamp((t - turnAt(i)) / 0.6);
        const over = easeInOut(f);
        draw(0.8 * first, 0.34 * first + 0.5 * second, melt, over > 0.5);
        body.position.y = middle + 0.5 * Math.sin(Math.PI * over);
        body.rotation.x = -Math.PI * over;
      });
      const w = walk(t, a + 7.55, 0.42, order);
      lifter.position.set(w.x, ON_TRAY + 0.03 + 0.42 * Math.sin(Math.PI * clamp((w.k - 0.2) / 0.8)), w.z + 0.1);
      mist(t, 0.3 * smooth(clamp((second - 0.2) / 0.5)));
    },
    shots: [
      [a, { target: [0, 1.75, 0.6], azimuth: -24, elevation: 15, width: 8.4, height: 5.2 }],
      [into, { target: [0, 1.6, 0.4], azimuth: -7, elevation: 14, width: 6.6, height: 4.2 }],
      [into + 1.3, { target: [0, 1.12, 0], azimuth: -7, elevation: 25, width: 3.7, height: 2.1 }],
      [a + 7.8, { target: [0, 1.2, 0], azimuth: -1, elevation: 26, width: 3.8, height: 2.3 }],
      [b - 2.4, { target: [0, 1.1, 0.15], azimuth: 5, elevation: 24, width: 3.2, height: 1.85 }],
      [b, { target: [0.1, 1.08, 0.25], azimuth: 9, elevation: 22, width: 2.8, height: 1.6 }],
    ],
  };
}

/** The knife goes down along the diagonal, and the cheese follows. */
function halving(kit: Kit, group: Group, a: number, b: number): Act {
  const setting = new Group();
  const cloth = linen(kit, 3.6, 2.7);
  cloth.rotation.y = 0.16;
  setting.add(cloth);
  const plate = bowl(kit, 1.42, 0.12, "#f3ead9", "#f8f1e4");
  plate.position.y = 0.04;
  setting.add(plate);
  kit.cast(setting, group, a, b - 0.1);
  const y = 0.145;
  const croque = new Group();
  croque.position.set(0.12, y, 0.12);
  croque.scale.setScalar(1.18);
  setting.add(croque);
  const stack = (outline: Outline) => {
    const g = new Group();
    croque.add(g);
    const part = (at: number) => {
      const p = new Group();
      p.position.y = at;
      g.add(p);
      return p;
    };
    slice(kit, part(0), outline, 5)({ under: 0.8 });
    melted(kit, part(BREAD.h), outline, 2)(1);
    slice(kit, part(BREAD.h + FILLING), outline, 2)({ butter: 1, top: 0.84 });
    return g;
  };
  // In one piece until the blade is through: two halves side by side would show their seam before the cut.
  // It is walked round in the same direction as the halves, so that it takes the light as they do.
  const whole = stack({ ...WHOLE, at: (v) => WHOLE.at(-v) });
  const [back, front] = ([-1, 1] as const).map((side) => stack(half(side)));
  const rand = seeded(6);
  const strings = threads(
    kit,
    croque,
    Array.from({ length: 9 }, (_, i) => {
      const s = -0.4 + i * 0.1 + (rand() - 0.5) * 0.05;
      const h = BREAD.h + FILLING * (0.2 + 0.55 * rand());
      return { a: new Vector3(s, h, -s), b: new Vector3(s, h, -s), luck: rand() };
    }),
  );
  const greens = new Group();
  for (let i = 0; i < 16; i++) {
    const leaf = kit.mesh(leafGeometry(i), leafMaterial(kit), greens);
    leaf.position.set((rand() - 0.5) * 0.5, 0.08 + i * 0.012, (rand() - 0.5) * 0.4);
    leaf.rotation.set(-0.15 - rand() * 0.5, rand() * TAU, (rand() - 0.5) * 0.5);
  }
  greens.position.set(-0.78, 0.06, -0.62);
  kit.cast(greens, setting, a + 0.5);
  const hand = new Group();
  const blade = knife(kit, 1.9);
  blade.rotation.y = Math.PI / 4;
  hand.add(blade);
  kit.cast(hand, croque, a + 0.9, a + 3);
  const mist = steam(kit, setting, [0.1, 0.5, 0.1], 1.6, 1.8, 2);
  const [cut, through, part] = [a + 1.5, a + 2.6, a + 3.1];
  return {
    update(t) {
      const down = smooth(span(t, cut, through));
      const saw = 0.16 * Math.sin((t - cut) * 9) * hold(t, cut, cut + 0.2, through - 0.1, through + 0.1);
      hand.position.set(saw * 0.7, lerp(0.75, 0.02, down) + 0.8 * easeIn(span(t, through + 0.1, part)), -saw * 0.7);
      whole.visible = t < through;
      back.visible = front.visible = !whole.visible;
      const k = easeInOut(span(t, part, part + 2.2));
      front.position.set(0.3 * k, 0, 0.26 * k);
      front.rotation.y = 0.16 * k;
      back.position.set(-0.1 * k, 0, -0.08 * k);
      const move = (p: Vector3) =>
        p
          .applyAxisAngle(new Vector3(0, 1, 0), front.rotation.y)
          .add(front.position)
          .sub(back.position);
      strings(move);
      mist(t, 0.55 * smooth(span(t, a + 0.6, a + 1.4)));
    },
    shots: [
      [a, { target: [0, 0.3, 0], azimuth: -24, elevation: 32, width: 4.6, height: 3.1 }],
      [a + 2.6, { target: [0.05, 0.35, 0.1], azimuth: 4, elevation: 34, width: 3.4, height: 2.4 }],
      [a + 4.6, { target: [0.12, 0.3, 0.1], azimuth: 34, elevation: 30, width: 2.7, height: 1.8 }],
      [b, { target: [0.12, 0.28, 0.1], azimuth: 46, elevation: 28, width: 2.7, height: 1.8 }],
    ],
  };
}

export const croque =
  (script: CroqueScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    let into = Infinity;
    const acts = script.chapters.map((c, i) => {
      const [a, b] = [marks[i], marks[i + 1]];
      switch (c.act) {
        case "beurrer":
          return buttering(kit, group, a, b);
        case "monter":
          return filling(kit, group, a, b);
        case "griller": {
          const act = grilling(kit, group, a, b);
          into = act.into;
          return act;
        }
        default:
          return halving(kit, group, a, b);
      }
    });
    const lamp = (power: number) => ({
      at: [0, 2.5, 0.7] as [number, number, number],
      colour: "#ffc78e",
      power,
    });
    const place = script.room ?? (into < Infinity ? "sky" : "cream");
    const night = {
      backdrop: ROOM.night,
      floor: ROOM.night,
      soft: 0.5,
      key: 0.6,
      from: [-3.5, 6, 9] as [number, number, number],
      lamp: lamp(6.5),
    };
    return {
      group,
      update: (t) => acts.forEach((act) => act.update(t)),
      camera: follow(acts.flatMap((act) => act.shots)),
      mood: (t) =>
        into === Infinity
          ? room(ROOM[place])
          : mixMood(
              room(ROOM[place], { from: [-4.5, 7, 7.5], lamp: lamp(3) }),
              night,
              smooth(span(t, into, into + 1.1)),
            ),
      locate: (_id, out) => void out.set(0.75, 0.5, 0.64),
    };
  };
