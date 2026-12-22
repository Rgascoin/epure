import { batch } from "../props/batch";
import { heightOf, tart, tartTin } from "../props/tart";
import { weights } from "./tart";
import { Color, Euler, Group, type MeshPhysicalMaterial, Quaternion, Vector3 } from "three";
import { food } from "../foods";
import { type Bit, Swarm, bubbles, dropBit, grains, steam, stream, tilt } from "../fx";
import { grid } from "../geometry";
import {
  TAU,
  clamp,
  easeIn,
  easeInOut,
  easeOut,
  fbm,
  hold,
  lerp,
  noise,
  phase,
  seeded,
  smooth,
  span,
  spring,
} from "../math";
import { BOARD, DISH, board, bowl, dish, inDish, linen, trivet } from "../props/cookware";
import { CRUST, butter, cheeseHalf, garlicHalf, leafGeometry, leafMaterial, pastille } from "../props/ingredients";
import { CHEESE, HALVES, REST } from "../props/reblochon";
import { type Scoop, isDark, meltingCheese, strands } from "../props/melt";
import { OVEN, oven } from "../props/oven";
import { cookTint, pieceGeometry, pieceMaterial } from "../props/pieces";
import { rising, tin } from "../props/cake";
import { lining, loafTin, risingLoaf } from "../props/loaf";
import { bottle, jug, knife, ladle, spatula, wineGlass } from "../props/tools";
import type { Kit } from "../kit";
import type { Contents, DishScene, OvenScene, ServeScene } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { serveCake } from "./cake";
import { ROOM, bed, filling, follow, room } from "./common";
import { mixMood } from "../stage";

interface Finish {
  update: (t: number) => void;
  shots: Array<[number, Shot]>;
  locate?: (id: string, out: Vector3) => boolean;
}

/** The reblochon beside the dish: scraped, split in its thickness, then set rind up. */
function splitCheese(kit: Kit, group: Group, cheese: number): Finish {
  const side = new Vector3(3.55, 0, 0.1);
  const plank = board(kit, 1.05, 1.0);
  plank.position.copy(side);
  kit.cast(plank, group, 0.15);
  const lower = new Group();
  const upper = new Group();
  const lowerHalf = cheeseHalf(kit, 5);
  lower.add(lowerHalf);
  const upperHalf = cheeseHalf(kit, 1);
  upper.add(upperHalf);
  const seal = pastille(kit);
  upper.add(seal);
  const mount = new Group();
  mount.add(lower, upper);
  kit.cast(mount, group, 0.3);
  const base = BOARD + CHEESE.h / 2;
  const blade = knife(kit, 1.9);
  const hand = new Group();
  hand.add(blade);
  kit.cast(hand, group, cheese + 0.25, cheese + 3.65);
  const crumbs = grains(kit, group, kit.food("crumb", { color: `#${CRUST.getHexString()}`, rough: 0.8 }), 40, {
    from: new Vector3(side.x + 0.1, base + 0.36, side.z + 0.55),
    spread: 0.55,
    floor: BOARD + 0.012,
    t0: cheese + 0.7,
    t1: cheese + 1.75,
    size: 0.02,
    rest: true,
  });

  const [split, first, second] = [cheese + 2.05, cheese + 3.3, cheese + 4.6];
  const flip = new Quaternion();
  const away = new Vector3();
  const travel = (g: Group, from: Vector3, to: Vector3, k: number, rise: number) => {
    away.lerpVectors(from, to, easeInOut(k));
    away.y += Math.sin(easeInOut(k) * Math.PI) * rise;
    g.position.copy(away);
  };

  return {
    update(t) {
      // Scraping: the blade almost upright, short strokes towards the front.
      const scrape = hold(t, cheese + 0.5, cheese + 0.75, cheese + 1.6, cheese + 1.85);
      const stroke = Math.sin((t - cheese) * 9.5);
      // Splitting: the blade flat, straight through the middle.
      const saw = phase(t, split, split + 1);
      const flat = smooth(span(t, cheese + 1.7, split));
      const a = new Vector3(side.x + 0.25 + stroke * 0.12, base + CHEESE.h / 2 + 0.03, side.z - 0.05 + stroke * 0.3);
      const c = new Vector3(side.x + 0.1 + Math.sin(saw * 16) * 0.1, base, side.z + lerp(1.15, -0.55, saw));
      hand.position.lerpVectors(a, c, flat);
      hand.position.y += 0.5 * (1 - scrape) * (1 - flat) + 0.02;
      const out = smooth(span(t, split + 1.05, split + 1.5));
      hand.position.x += out * 1.1;
      hand.position.z += out * 0.2;
      hand.rotation.set(lerp(-0.5, -Math.PI / 2, flat), lerp(0.25, 0, flat), 0);
      crumbs(t);

      const [k1, k2] = [span(t, first - 0.35, first + 0.95), span(t, second - 0.35, second + 1.05)];
      seal.scale.setScalar(Math.max(0.001, 1 - spring(span(t, cheese + 0.1, cheese + 0.45))));
      const home = new Vector3(side.x, base, side.z);
      const put = HALVES.map(([x, z]) => new Vector3(x, REST, z));
      travel(upper, home, put[0], k1, 1.25);
      upper.rotation.set(0, 0.7 * easeInOut(k1), Math.sin(k1 * Math.PI) * 0.35);
      upper.position.y += 0.05 * smooth(span(t, split + 0.6, split + 1));
      travel(lower, home, put[1], k2, 1.35);
      // Its rind is under: it turns over on the way.
      flip.setFromEuler(new Euler(0, -0.4 * easeInOut(k2), Math.PI * (1 + smooth(clamp((k2 - 0.1) / 0.65)))));
      lower.quaternion.copy(flip);
      for (const [g, k] of [
        [upper, k1],
        [lower, k2],
      ] as const) {
        const land = clamp((k - 0.96) / 0.04);
        g.scale.set(1, 1 - 0.05 * Math.sin(land * Math.PI), 1);
      }
    },
    shots: [
      [cheese - 0.1, { target: [0, 0.4, 0], azimuth: 6, elevation: 46, width: 4, height: 2.8 }],
      [cheese + 0.7, { target: [3.45, 0.5, 0.05], azimuth: 14, elevation: 33, width: 3, height: 2 }],
      [split + 1, { target: [3.4, 0.5, 0.05], azimuth: 4, elevation: 24, width: 3, height: 2 }],
      [first + 0.4, { target: [1.6, 0.6, 0], azimuth: 0, elevation: 38, width: 6, height: 3.5 }],
      [second + 1, { target: [0.35, 0.45, 0], azimuth: -8, elevation: 46, width: 4.6, height: 3.1 }],
    ],
    locate(id, out) {
      if (id === "gratter") out.set(side.x - 0.4, base + CHEESE.h / 2, side.z + 0.2);
      else if (id === "couper") out.set(side.x - 0.55, base, side.z + 0.4);
      else return false;
      return true;
    },
  };
}

/** A gratin: the cream finds its way between the pieces, then the grated cheese snows down. */
function creamAndCheese(kit: Kit, plat: Group, contents: Contents, from: number): Finish {
  const cream = meltingCheese(kit, plat, contents);
  const snow =
    contents.cheese === false
      ? null
      : grated(kit, plat, contents.mash ? [from + 2.9, from + 3.9] : [from + 2, from + 3.2]);
  if (contents.mash) return mashAndCheese(kit, plat, cream, snow, from);
  const holder = new Group();
  holder.add(jug(kit, contents.colour ?? "#fdf1d8"));
  kit.cast(holder, plat, from - 0.1, from + 2.3);
  const thread = stream(
    kit,
    plat,
    kit.food("thread of cream", { color: contents.colour ?? "#fdf1d8", rough: 0.2, wet: 0.7, relief: 0 }),
  );
  const mouth = new Vector3();
  return {
    update(t) {
      const full = smooth(span(t, from + 0.9, from + 2));
      cream(0, 0, t, undefined, full);
      snow?.(t, 0);
      const tip = hold(t, from + 0.2, from + 0.75, from + 1.8, from + 2.2);
      holder.position.set(-0.75 - 0.25 * (1 - tip) + 0.5 * full, 1.6 + 0.45 * (1 - tip), 0.05);
      holder.rotation.z = lerp(0, -1.02, tip);
      mouth.set(holder.position.x + 0.02, holder.position.y - 0.02, 0.05);
      thread(
        t,
        mouth,
        new Vector3(0.35, 0, 0.05),
        0.3,
        span(t, from + 0.7, from + 0.95),
        span(t, from + 1.85, from + 2.05),
      );
    },
    shots: [
      [from + 0.4, { target: [-0.1, 0.8, 0], azimuth: 6, elevation: 36, width: 4.9, height: 3.4 }],
      [from + 1.9, { target: [0, 0.75, 0], azimuth: 0, elevation: 40, width: 4.6, height: 3.2 }],
    ],
  };
}

/** A mash: the spatula pushes it from one side to the other, the fork draws its furrows, the cheese snows down. */
function mashAndCheese(
  kit: Kit,
  plat: Group,
  mash: ReturnType<typeof meltingCheese>,
  snow: ReturnType<typeof grated> | null,
  from: number,
): Finish {
  const hand = new Group();
  const tool = spatula(kit);
  tool.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(0.75, 1.5, 0.5).normalize());
  hand.add(tool);
  kit.cast(hand, plat, from - 0.1, from + 2.9);
  return {
    update(t) {
      const k = span(t, from + 0.3, from + 2.5);
      mash(0, 0, t, undefined, k);
      snow?.(t, 0);
      const on = hold(t, from, from + 0.3, from + 2.4, from + 2.8);
      hand.position.set(lerp(-1.15, 1.1, smooth(k)), 0.5 + 0.9 * (1 - on), 0.42 * Math.sin(k * 15));
    },
    shots: [
      [from + 0.4, { target: [-0.1, 0.6, 0], azimuth: 6, elevation: 40, width: 4.6, height: 3.2 }],
      [from + 2.6, { target: [0, 0.6, 0], azimuth: 0, elevation: 44, width: 4.3, height: 3 }],
    ],
  };
}

/** Grated cheese over a dish: it lies there, then sinks into what it becomes. */
function grated(kit: Kit, plat: Group, drop: [number, number]) {
  const rand = seeded(44);
  const n = 210;
  const bits: Bit[] = Array.from({ length: n }, (_, i) => {
    const [x, z] = inDish(Math.sqrt(rand()) * 0.93, rand());
    return {
      shape: i % 4,
      at: new Vector3(x, bed(x, z) + 0.07 + rand() * 0.04, z),
      turn: tilt(rand, 0.5),
      size: 0.72 + rand() * 0.34,
      t0: lerp(drop[0], drop[1], i / n),
      from: 1.9 + rand() * 0.5,
      luck: rand(),
    };
  });
  const swarm = new Swarm(
    kit,
    plat,
    [1, 2, 3, 4].map((k) => pieceGeometry("gruyère", k)),
    pieceMaterial(kit, "gruyère"),
    bits,
  );
  const tint = cookTint(food("gruyère"));
  return (t: number, m: number) =>
    swarm.draw((bit, look) => {
      dropBit(bit, look, t);
      tint(look.c, m * 1.3, bit.luck);
      look.p.y -= m * 0.05;
      look.s *= 1 - smooth(clamp(m * (1.2 + 0.8 * bit.luck) - 0.35));
    });
}

/** The dish is rubbed with garlic, buttered and filled; the cheese is scraped, split, and set rind up. */
export const assemble =
  (script: DishScene): SceneBuilder =>
  (kit, marks) => {
    const { contents } = script;
    const [garlic, buttered] = [script.prepare?.includes("ail") ?? false, script.prepare?.includes("beurre") ?? false];
    const halves = contents.cover === "reblochon";
    const group = new Group();
    const end = marks[marks.length - 1];
    const plat = new Group();
    plat.add(dish(kit));
    kit.cast(plat, group, 0);

    /* ------------------------------ garlic, butter ----------------------------- */
    const rub = 0.8;
    const spread = garlic ? 2.4 : 0.8;
    const fill = spread + (buttered ? 1.3 : 0);
    const cheese = fill + 1.7;
    const clove = new Group();
    const half = garlicHalf(kit);
    half.rotation.x = Math.PI;
    clove.add(half);
    if (garlic) kit.cast(clove, plat, 0.6, spread - 0.1);
    const knob = new Group();
    knob.add(butter(kit, 0.42, 0.24, 0.3));
    if (buttered) kit.cast(knob, plat, spread - 0.05, fill - 0.1);
    // The way of the hand: all along the wall, then across the bottom.
    const path = (k: number, out: Vector3) => {
      const round = clamp(k / 0.62);
      const across = clamp((k - 0.62) / 0.38);
      const s = lerp(0.8, 0.2, smooth(across));
      const [x, z] = inDish(s, 0.62 - round * 1.05 - across * 1.2);
      return out.set(x, DISH.floor + 0.1, z);
    };
    // What the butter leaves: a film that shines a little more at each pass.
    const film = kit.mesh(
      grid(
        12,
        90,
        (s, v) => {
          const [x, z] = inDish(s * 0.9, v);
          return [x, DISH.floor + 0.012, z];
        },
        { wrap: true, flat: true },
      ),
      kit.mat("butter film", () => ({
        color: "#fbd976",
        roughness: 0.1,
        transparent: true,
        opacity: 0,
        clearcoat: 1,
        depthWrite: false,
        side: 2,
      })),
      plat,
      false,
    );

    const drop = filling(kit, plat, contents, [fill, fill + 1.15]);
    const mist = steam(kit, plat, [0, 0.4, 0], 2.8, 2, 2);

    const finish: Finish =
      contents.cover === "nu"
        ? { update() {}, shots: [] }
        : halves
          ? splitCheese(kit, group, cheese)
          : creamAndCheese(kit, plat, contents, cheese - 0.3);

    return {
      group,
      update(t) {
        path(phase(t, rub, spread - 0.25), clove.position);
        clove.rotation.y = t * 5;
        const b = phase(t, spread + 0.15, fill - 0.25);
        path(b, knob.position);
        knob.rotation.y = -t * 3;
        knob.scale.setScalar(1 - 0.45 * b);
        film.visible = b > 0.001;
        (film.material as MeshPhysicalMaterial).opacity = 0.34 * b;
        drop(t);
        mist(t, 0.4 * smooth(span(t, fill + 1, fill + 2)) * (1 - 0.5 * span(t, 8, end)));

        finish.update(t);
      },
      camera: follow([
        [0, { target: [halves ? 0.7 : 0, 0.35, 0], azimuth: -16, elevation: 40, width: halves ? 6.6 : 5, height: 3.7 }],
        [1.2, { target: [0, 0.3, 0], azimuth: -10, elevation: 48, width: 4.2, height: 2.9 }],
        [Math.max(1.8, fill + 0.2), { target: [0, 0.4, 0], azimuth: 2, elevation: 44, width: 4.3, height: 3 }],
        ...finish.shots,
        [end, { target: [0, 0.45, 0], azimuth: -14, elevation: 50, width: 4, height: 2.8 }],
      ]),
      mood: () => room(ROOM[script.room ?? "rose"]),
      locate(id, out) {
        if (id === "ail") out.set(clove.position.x, clove.position.y + 0.08, clove.position.z);
        else if (finish.locate?.(id, out)) return;
        else out.set(HALVES[1][0] + 0.1, REST + 0.2, 0.35);
      },
    };
  };

/** Into the oven: the door closes, we go in, and the cheese melts before our eyes. */
export const bake =
  (script: OvenScene): SceneBuilder =>
  (kit, marks) => {
    const { contents } = script;
    const loaf = contents.cover === "cake";
    const cake = loaf || contents.cover === "gateau";
    const own = contents.tart ?? contents.batch;
    const group = new Group();
    const end = marks[marks.length - 1];
    const four = oven(kit);
    kit.cast(four.group, group, 0.4);
    const plat = new Group();
    if (contents.tart) {
      if (contents.tart.kind !== "pizza" && (contents.tart.kind !== "galette" || contents.tart.tin))
        plat.add(tartTin(kit, contents.tart));
    } else if (!contents.batch) plat.add(loaf ? loafTin(kit) : cake ? tin(kit) : dish(kit));
    const pie = contents.tart ? tart(kit, plat, contents.tart) : null;
    if (contents.weights && contents.tart) weights(kit, plat, heightOf(contents.tart))(1, 1);
    const lot = contents.batch ? batch(kit, plat, contents.batch) : null;
    if (lot) plat.scale.setScalar(0.94);
    if (loaf && !contents.flat) lining(kit, plat)(1);
    kit.cast(plat, group, 0.95);
    const under = cake || own ? null : filling(kit, plat, contents);
    const bare = contents.cover === "nu";
    const cheese = cake || bare || own ? null : meltingCheese(kit, plat, contents);
    const snow = contents.cover === "gratin" && contents.cheese !== false ? grated(kit, plat, [-9, -8]) : null;
    const sponge = cake ? (loaf ? risingLoaf : rising)(kit, plat, contents.colour ?? "#f7e3a6", contents) : null;
    const rand = seeded(31);
    const spots = Array.from({ length: 46 }, () => {
      const v = rand();
      const [x, z] = inDish(0.8 + rand() * 0.13, v);
      return [x, bed(x, z) + 0.07, z] as [number, number, number];
    });
    const simmer = bubbles(
      kit,
      plat,
      kit.mat("cheese bubble", () => ({
        color: "#ffe9a8",
        roughness: 0.12,
        clearcoat: 1,
        transparent: true,
        opacity: 0.85,
      })),
      spots.length,
      (i) => spots[i],
      0.05,
    );
    const mist = steam(kit, plat, [0, 0.6, 0], 2.6, 1.7, 2);
    const [open, slide, shut, into] = [0.95, 1.65, 2.65, 3.35];
    const melting: [number, number] = [into + 0.9, end - 1.1];

    return {
      group,
      update(t) {
        const door = smooth(span(t, open, open + 0.65)) * (1 - easeIn(span(t, shut, shut + 0.55)));
        four.set(door, smooth(span(t, 0.7, 1.6)), smooth(span(t, into + 0.1, into + 0.9)));
        const k = phase(t, slide, slide + 1);
        plat.position.set(0, OVEN.rack + 0.24 * (1 - smooth(clamp((k - 0.7) / 0.3))), lerp(4.5, 0.05, k));
        const m = span(t, ...melting);
        const [melted, golden] = [smooth(clamp(m * 1.25)), smooth(clamp((m - 0.42) / 0.58))];
        under?.(t, lerp(contents.before ?? 0, 1, smooth(m)));
        const done = lerp(contents.before ?? 0, 1, smooth(clamp((m - 0.05) / 0.9)));
        pie?.draw({ bake: done, set: smooth(clamp((m - 0.1) / 0.8)) }, t);
        lot?.draw({ bake: done });
        cheese?.(melted, golden, t);
        snow?.(t, melted);
        sponge?.(1, smooth(clamp((m - 0.08) / 0.62)), smooth(clamp((m - 0.3) / 0.7)), t);
        simmer(t, cake || bare || own || isDark(contents) ? 0 : smooth(clamp((m - 0.35) / 0.4)));
        mist(t, 0.32 * smooth(clamp((m - 0.3) / 0.5)));
      },
      camera: follow([
        [0, { target: [0, 1.75, 0.6], azimuth: -24, elevation: 15, width: 8.4, height: 5.2 }],
        [into, { target: [0, 1.6, 0.4], azimuth: -7, elevation: 14, width: 6.6, height: 4.2 }],
        [
          into + 1.3,
          {
            target: [0, 1.22, 0],
            azimuth: -5,
            elevation: loaf ? 26 : 22,
            width: loaf || pie ? 3.5 : lot ? 4.2 : cake ? 3.1 : 3.7,
            height: cake ? 1.9 : 2.05,
          },
        ],
        [
          end,
          {
            target: [0.05, 1.24, 0],
            azimuth: 6,
            elevation: loaf ? 27 : 25,
            width: loaf || pie ? 3.2 : lot ? 3.6 : cake ? 2.7 : 3.1,
            height: cake ? 1.75 : 1.8,
          },
        ],
      ]),
      mood: (t) =>
        mixMood(
          room(ROOM[script.room ?? "sky"], {
            from: [-4.5, 7, 7.5],
            lamp: { at: [0, 2.5, 0.7], colour: "#ffc78e", power: 3 },
          }),
          {
            backdrop: ROOM.night,
            floor: ROOM.night,
            soft: 0.5,
            key: 0.6,
            from: [-3.5, 6, 9],
            lamp: { at: [0, 2.5, 0.7], colour: "#ffc78e", power: 6.5 },
          },
          smooth(span(t, into, into + 1.1)),
        ),
      locate(id, out) {
        if (id === "four") out.set(-1.5, OVEN.floor + OVEN.h + 0.5, OVEN.d / 2 + 0.3);
        else if (id === "bords") out.set(1.32, OVEN.rack + 0.5, 0.55);
        else out.set(-0.75, OVEN.rack + 0.62, 0.15);
      },
    };
  };

/** Nothing covers it: the dish comes to the table as it left the oven, and we go round it. */
const restDish =
  (script: ServeScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const cloth = linen(kit, 4.9, 3.4);
    cloth.rotation.y = 0.12;
    kit.cast(cloth, group, 0);
    kit.cast(trivet(kit, 1.35), group, 0.05);
    const plat = new Group();
    plat.add(dish(kit));
    plat.position.y = 0.09;
    kit.cast(plat, group, 0.12);
    const under = filling(kit, plat, script.contents);
    const mist = steam(kit, plat, [0, 0.5, 0], 3, 3, 3);
    return {
      group,
      update(t) {
        under(t, 1);
        mist(t, lerp(1, 0.45, span(t, 0.5, end)) * smooth(span(t, 0.3, 1)));
      },
      camera: follow([
        [0, { target: [0, 0.5, 0], azimuth: -28, elevation: 28, width: 5, height: 3.3 }],
        [end * 0.5, { target: [0.05, 0.45, 0], azimuth: -8, elevation: 38, width: 4, height: 2.8 }],
        [end, { target: [0.1, 0.42, 0.05], azimuth: 14, elevation: 34, width: 3.4, height: 2.3 }],
      ]),
      mood: () => room(ROOM[script.room ?? "sage"]),
      locate: (_id, out) => void out.set(-0.7, 0.6, 0.2),
    };
  };

/** Out of the oven: five minutes of patience, then the spoon goes in. Two chapters. */
export const serve =
  (script: ServeScene): SceneBuilder =>
  (kit, marks) => {
    if (script.contents.cover === "tarte" || script.contents.cover === "gateau" || script.contents.cover === "cake")
      return serveCake(script)(kit, marks);
    if (script.contents.cover === "nu") return restDish(script)(kit, marks);
    const { contents, beside = [] } = script;
    const group = new Group();
    // Without a rest, the table is laid from the start.
    const table = marks.length > 2 ? marks[1] : 0.6;
    const end = marks[marks.length - 1];
    const cloth = linen(kit, 4.9, 3.4);
    cloth.rotation.y = 0.12;
    kit.cast(cloth, group, 0);
    const cork = trivet(kit, 1.35);
    kit.cast(cork, group, 0.05);
    const plat = new Group();
    plat.add(dish(kit));
    plat.position.y = 0.09;
    kit.cast(plat, group, 0.12);

    /* ---------------------------------- table --------------------------------- */
    const plate = new Group();
    plate.position.set(3.05, 0, 0.95);
    plate.add(bowl(kit, 1.08, 0.13, "#f3ead9", "#f8f1e4"));
    kit.cast(plate, group, table - 0.55);
    const greens = new Group();
    const rand = seeded(77);
    for (let i = 0; i < 13; i++) {
      const leaf = kit.mesh(leafGeometry(i), leafMaterial(kit), greens);
      leaf.position.set((rand() - 0.5) * 0.35, 0.1 + i * 0.012, (rand() - 0.5) * 0.35);
      leaf.rotation.set(-0.15 - rand() * 0.5, rand() * TAU, (rand() - 0.5) * 0.5);
    }
    greens.position.set(0.5, 0.02, -0.38);
    if (beside.includes("salade")) plate.add(greens);
    const flask = bottle(kit);
    flask.position.set(-2.2, 2.95, -1.9);
    if (beside.includes("vin")) kit.cast(flask, group, table - 0.4);
    const glass = wineGlass(kit);
    glass.position.set(2.25, 0, -1.35);
    if (beside.includes("vin")) kit.cast(glass, group, table - 0.3);

    /* --------------------------------- portion -------------------------------- */
    const under = filling(kit, plat, contents);
    const cheese = meltingCheese(kit, plat, contents);
    const { powder } = contents;
    const sieved = powder
      ? grains(
          kit,
          plat,
          kit.mat("sieved", () => ({ color: powder, roughness: 1 })),
          420,
          { from: new Vector3(0, 1.8, 0), spread: 1.1, floor: 0.42, t0: 0.6, t1: table - 0.9, size: 0.011 },
        )
      : null;
    const scoop: Scoop = { x: 0.72, z: 0.3, r: 0.52, open: 0 };
    const lifted = new Vector3();
    const spoon = new Group();
    const tool = ladle(kit);
    tool.rotation.y = -0.5;
    spoon.add(tool);
    kit.cast(spoon, plat, table + 0.15);
    const cap = kit.mesh(
      grid(
        26,
        60,
        (u, v) => {
          const a = v * TAU;
          const r = u * 0.47 * (0.88 + 0.26 * noise(Math.cos(a) * 1.8 + 2, Math.sin(a) * 1.8 + 2));
          const [x, z] = [Math.cos(a) * r, -Math.sin(a) * r];
          const edge = Math.pow(u, 5) * (0.1 + 0.16 * noise(Math.cos(a) * 3 + 5, Math.sin(a) * 3 + 5));
          return [x, 0.13 + 0.06 * (fbm(x * 5, z * 5) - 0.5) - 0.05 * u * u - edge, z];
        },
        {
          wrap: true,
          paint: (u, _v, p) =>
            new Color(powder ?? "#e9a53f")
              .lerp(new Color(powder ?? "#a9601f"), smooth(clamp((fbm(p[0] * 5 + 4, p[2] * 5) - 0.45) * 4)) * 0.7)
              .lerp(new Color("#fbe7a6"), smooth(clamp((u - 0.8) / 0.14))),
        },
      ),
      kit.food("melted rind", { painted: true }),
      plat,
    );
    const threads = contents.cheese === false ? null : strands(kit, plat, 11);
    const [dig, up, over, down] = [table + 0.55, table + 1.25, table + 2.85, table + 3.85];
    const plateAt = new Vector3(3.05 - 0.28, 0.05, 0.95 + 0.18);
    const moves = new Vector3();
    const quarter = new Quaternion();
    const mist = steam(kit, plat, [-0.1, 0.55, 0], 3, 3, 3);
    const breath = steam(kit, plate, [-0.25, 0.4, 0.15], 1, 1.5, 2);
    const calm = kit.mat("cheese bubble", () => ({
      color: "#ffe9a8",
      roughness: 0.12,
      clearcoat: 1,
      transparent: true,
      opacity: 0.85,
    }));
    const last = bubbles(kit, plat, calm, 18, (i) => {
      const [x, z] = inDish(0.88, i / 18 + 0.02);
      return [x, bed(x, z) + 0.07, z];
    });

    return {
      group,
      update(t) {
        const grown = smooth(span(t, up, over));
        const across = easeInOut(span(t, over - 0.35, down));
        // The way of the spoon: down into the dish, up, over to the plate, then out.
        const lift =
          1.35 * grown * (1 - across) +
          across * lerp(1.35, plateAt.y - bed(scoop.x, scoop.z) + 0.02, easeIn(span(t, over + 0.2, down)));
        lifted.set((plateAt.x - scoop.x) * across, lift, (plateAt.z - scoop.z) * across);
        const dip = smooth(span(t, dig, up - 0.05));
        const leave = easeOut(span(t, down + 0.15, down + 0.9));
        spoon.position.set(
          scoop.x + lifted.x + (1 - dip) * 0.75 + leave * 1.2,
          lerp(1.55, 0.2, dip) + lifted.y + leave * 0.5,
          scoop.z + lifted.z + (1 - dip) * 0.35 + leave * 0.25,
        );
        spoon.rotation.z = lerp(0.5, 0, dip) - 0.35 * hold(t, down - 0.2, down + 0.1, down + 0.3, down + 0.7);
        spoon.visible = leave < 0.99;

        scoop.open = smooth(span(t, up - 0.1, up + 0.25));
        const open = scoop.open > 0;
        cap.visible = open;
        cap.position.set(scoop.x + lifted.x, bed(scoop.x, scoop.z) + lifted.y, scoop.z + lifted.z);
        under(t, 1, (bit, p, q) => {
          const d = Math.hypot(p.x - scoop.x, p.z - scoop.z);
          if (d > scoop.r - 0.08 || !open) return 1;
          // What was under the spoon goes with it, packed a little tighter.
          const pack = smooth(clamp(grown * 4));
          moves.set((scoop.x - p.x) * 0.36 * pack, 0.03 * pack, (scoop.z - p.z) * 0.36 * pack);
          p.add(moves).add(lifted);
          q.premultiply(quarter.setFromAxisAngle(moves.set(0, 1, 0), 0));
          return 1;
        });
        cheese(powder ? 0 : 1, powder ? smooth(span(t, 0.8, table - 0.7)) : 1, 0, scoop);
        sieved?.(t);
        threads?.(
          new Vector3(scoop.x, bed(scoop.x, scoop.z) + 0.02, scoop.z),
          new Vector3(cap.position.x, cap.position.y + 0.02, cap.position.z),
          scoop.r,
          Math.hypot(lifted.x, lifted.y),
        );
        mist(t, powder ? 0 : lerp(1, 0.42, span(t, 0.5, table)) * smooth(span(t, 0.3, 1)));
        breath(t, powder ? 0 : 0.7 * smooth(span(t, down, down + 0.8)));
        last(t, powder ? 0 : 1 - smooth(span(t, 0.8, table - 1)));
      },
      camera: follow([
        [0, { target: [0, 0.5, 0], azimuth: -26, elevation: 30, width: 4.8, height: 3.2 }],
        [Math.max(0.5, table), { target: [0.1, 0.5, 0], azimuth: -10, elevation: 36, width: 4.2, height: 2.9 }],
        [up, { target: [0.55, 0.65, 0.1], azimuth: -4, elevation: 27, width: 3.5, height: 2.4 }],
        [over, { target: [0.75, 1.05, 0.15], azimuth: 4, elevation: 17, width: 3.6, height: 2.5 }],
        [down + 0.2, { target: [1.6, 0.6, 0.3], azimuth: 2, elevation: 32, width: 5.8, height: 3.5 }],
        [end, { target: [0.75, 0.75, 0.1], azimuth: -7, elevation: 38, width: 8.2, height: 4.7 }],
      ]),
      mood: () => room(ROOM[script.room ?? "sage"]),
      locate(id, out) {
        if (id === "repos") out.set(-0.7, 0.75, 0.2);
        else out.set(3, 0.35, 1);
      },
    };
  };
