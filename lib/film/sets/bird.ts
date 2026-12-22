import { Color, Group, Matrix4, type Object3D, Quaternion, Vector3 } from "three";
import { SLICES, SLICE_LEAN, JOINTS, alongKeel, aroundLeg, skin } from "@/lib/poultry/bird";
import { type Field, surfaceLine } from "@/lib/plate/solid";
import type { Vec3 } from "@/lib/plate/plate-stage";
import { food } from "../foods";
import { type Bit, Swarm, grains, steam, stream, tilt } from "../fx";
import type { Kit } from "../kit";
import { TAU, clamp, easeIn, easeInOut, lerp, seeded, smooth, span } from "../math";
import {
  AXIS,
  type Bird,
  type Frame,
  ROASTER,
  SCALE,
  birdPiece,
  breastSlices,
  carcass,
  cover,
  crest,
  drippings,
  footing,
  laid,
  probe,
  roaster,
  trussing,
  wholeBird,
} from "../props/bird";
import { dollop } from "../props/blini";
import { BOARD, board } from "../props/cookware";
import { crystal, garlicBulb, leafGeometry, leafMaterial, onion, pepperMaterial } from "../props/ingredients";
import { OVEN, oven } from "../props/oven";
import { cookTint, pieceGeometry, pieceMaterial } from "../props/pieces";
import { knife, ladle } from "../props/tools";
import { type BirdAct, type BirdScene, OVEN_ACTS } from "../script";
import { mixMood } from "../stage";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

type Shots = Array<[number, Shot]>;
type Part = (t: number) => void;

const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);
const turnX = (a: number) => new Quaternion().setFromAxisAngle(X, a);
const turnY = (a: number) => new Quaternion().setFromAxisAngle(Y, a);

/** A shot given for the capon; the turkey, larger, is seen from a little further. */
const shot = (
  k: number,
  target: Shot["target"],
  azimuth: number,
  elevation: number,
  width: number,
  height: number,
): Shot => ({
  target: [target[0] * k, target[1] * k, target[2] * k],
  azimuth,
  elevation,
  width: width * k,
  height: height * k,
});

/* --------------------------------- inside --------------------------------- */

/** What goes in the bird, one after the other: it comes in an arc, then slides in through the opening. */
function stuff(kit: Kit, parent: Object3D, farce: boolean, scale: number, a: number, b: number): Part {
  const items: Array<{ object: Object3D; seed: number }> = [];
  const add = (object: Object3D, size: number) => {
    const g = new Group();
    object.scale.setScalar(size / scale);
    g.add(object);
    parent.add(g);
    items.push({ object: g, seed: items.length });
  };
  const spoon = new Group();
  if (farce) {
    for (let i = 0; i < 5; i++) add(scoop(kit, i), 1.05);
    const tool = ladle(kit);
    tool.scale.setScalar(0.62 / scale);
    tool.rotation.y = -0.15;
    spoon.add(tool);
    parent.add(spoon);
  } else {
    add(onion(kit, 0.2), 1);
    for (let i = 0; i < 4; i++) add(garlicBulb(kit), 0.42);
    const thyme = () => kit.mesh(pieceGeometry("thym", 1 + (items.length % 4)), pieceMaterial(kit, "thym"));
    for (let i = 0; i < 4; i++) add(thyme(), 1.25);
    for (let i = 0; i < 2; i++) add(kit.mesh(leafGeometry(i + 2, "#7f9a4e", "#c3cf92"), leafMaterial(kit)), 0.34);
  }
  const each = (b - a) / items.length;
  const [from, mouth, deep] = [new Vector3(0.72, 0.46, 0.16), new Vector3(0.4, 0.21, 0), new Vector3(0.1, 0.16, 0)];
  const p = new Vector3();
  const path = (k: number, seed: number) => {
    const k1 = clamp(k / 0.62);
    p.copy(from).lerp(mouth, smooth(k1));
    p.y += 0.06 * Math.sin(k1 * Math.PI);
    p.z += 0.1 * Math.sin(seed * 2.4) * (1 - k1);
    return p.lerp(deep, easeIn(clamp((k - 0.58) / 0.42)));
  };
  /** Where the spoon is, for its share of the time: in as far as the opening, then back for more. */
  const swing = (k: number, out: Vector3) => {
    const go = smooth(k < 0.55 ? k / 0.55 : 1 - (k - 0.55) / 0.45);
    out.copy(from).lerp(mouth, go);
    out.y += 0.06 * Math.sin(go * Math.PI) - 0.012;
    return out;
  };
  return (t) => {
    if (farce)
      items.forEach(({ object, seed }) => {
        const k = (t - a) / each - seed;
        object.visible = k > 0 && k < 1.05;
        swing(clamp(k, 0, 0.52), object.position);
        object.position.y += 0.012;
        object.position.lerp(deep, easeInOut(span(k, 0.5, 1)));
        object.scale.setScalar(smooth(clamp(k / 0.14)));
      });
    else
      items.forEach(({ object, seed }) => {
        const k = clamp((t - a - each * seed) / Math.max(each * 1.25, 0.95));
        object.visible = k > 0 && k < 1;
        object.position.copy(path(k, seed));
        object.scale.setScalar(smooth(clamp(k / 0.14)));
        object.rotation.set(k * 3 + seed, seed * 1.3, k * 2);
      });
    if (farce) {
      const f = clamp((t - a) / each, 0, items.length - 0.001);
      const i = Math.floor(f);
      const k = f - i;
      spoon.visible = t > a - 0.25 && t < b + 0.35;
      // It goes in as far as the opening, tips, and comes back for more.
      swing(k, spoon.position);
      spoon.rotation.x = 0.9 * smooth(span(k, 0.45, 0.62)) * (1 - smooth(span(k, 0.72, 0.95)));
      spoon.scale.setScalar(Math.max(0.001, smooth(span(t, a - 0.25, a + 0.1)) * (1 - smooth(span(t, b, b + 0.35)))));
    }
  };
}

/** A spoonful of stuffing: minced meat, bread, chestnuts and parsley. */
function scoop(kit: Kit, seed: number, n = 13, spread = 0.14, done = 0) {
  const g = new Group();
  const rand = seeded(seed * 7 + 3);
  const pile = (name: "chair à saucisse" | "marron" | "pain" | "persil", count: number, size: number, lift: number) => {
    const bits = Array.from({ length: count }, (_, i): Bit => {
      const [a, d] = [rand() * TAU, Math.sqrt(rand()) * spread];
      return {
        shape: i % 3,
        at: new Vector3(Math.cos(a) * d, lift + rand() * spread * 0.8, Math.sin(a) * d),
        turn: tilt(rand, 1.4),
        size: size * (0.8 + rand() * 0.4),
        t0: 0,
        from: 0,
        luck: rand(),
      };
    });
    // Out of the oven, everything has browned a little, the parsley more than the rest.
    const cooked = cookTint(food(name));
    const tint = (c: Color, k: number, luck: number) => {
      cooked(c, k, luck);
      if (k > 0) c.multiply(new Color(name === "persil" ? "#8f8b5a" : "#f0cfa4"));
    };
    new Swarm(
      kit,
      g,
      [1, 2, 3].map((k) => pieceGeometry(name, k)),
      pieceMaterial(kit, name),
      bits,
    ).draw((bit, look) => tint(look.c, done, bit.luck));
  };
  pile("chair à saucisse", n, 0.7, 0);
  pile("marron", Math.round(n * 0.3), 0.6, 0.03);
  pile("pain", Math.round(n * 0.25), 0.5, 0.03);
  pile("persil", Math.round(n * 0.4), 0.3, 0.06);
  return g;
}

/* --------------------------------- on the board --------------------------- */

function onBoard(script: BirdScene, kit: Kit, group: Group, marks: number[], shots: Shots): Part[] {
  const S = SCALE[script.bird];
  const k = S / 3;
  const parts: Part[] = [];
  const carving = script.chapters.some((c) => c.act === "decouper");
  const end = marks[marks.length - 1];
  const when = (act: BirdAct) => {
    const i = script.chapters.findIndex((c) => c.act === act);
    return i < 0 ? null : ([marks[i], marks[i + 1]] as const);
  };
  const cooked = script.roast ?? 0;
  const plank = new Group();
  plank.add(board(kit, (carving ? 2.45 : 1.9) * k, (carving ? 1.85 : 1.2) * k));
  kit.cast(plank, group, 0);
  if (carving) {
    parts.push(carve(kit, group, S, shots, 0, end));
    return parts;
  }

  const place = new Group();
  place.scale.setScalar(S);
  const seat = new Group();
  seat.position.y = BOARD;
  seat.add(place);
  kit.cast(seat, group, 0.15);
  const bird = wholeBird(kit, place);
  const [out, fill, tie, butter, check, rest] = (
    ["sortir", "farcir", "brider", "beurrer", "sonder", "reposer"] as const
  ).map(when);
  bird.paint(cooked, butter ? 0 : cooked ? 1 : 0);

  if (out) {
    // Dried with paper, twice.
    const towel = new Group();
    const drape = cover(kit, towel, false, 0.3, 0.24);
    place.add(towel);
    const [a, b] = [out[0] + 1.3, out[1] - 0.5];
    parts.push((t) => {
      const u = span(t, a, b);
      const press = Math.pow(Math.sin(clamp(u) * Math.PI * 2), 2);
      const here = smooth(span(t, a - 0.4, a)) * (1 - smooth(span(t, b, b + 0.4)));
      towel.visible = here > 0.01;
      towel.position.set(0, 0.35 * (1 - here) + 0.06 * (1 - press), 0);
      towel.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * here));
      drape(0.55 * here + 0.45 * press);
    });
    shots.push([out[0], shot(k, [0, 0.75, 0], -26, 26, 5, 3.3)]);
    shots.push([out[1] - 0.2, shot(k, [0, 0.7, 0], 4, 30, 4.1, 2.8)]);
  }

  if (fill) {
    const farce = script.stuffing === "farce";
    parts.push(stuff(kit, place, farce, S, fill[0] + 0.9, fill[1] - (tie ? 0.7 : 1.5)));
    if (farce) {
      // What shows at the opening once it is full, but not packed.
      const plug = scoop(kit, 9, 26, 0.17);
      plug.scale.setScalar(1 / S);
      plug.position.set(0.31, 0.155, 0);
      place.add(plug);
      const from = lerp(fill[0] + 0.9, fill[1] - 0.7, 0.55);
      parts.push((t) => {
        const g = smooth(span(t, from, fill[1] - 0.7));
        plug.visible = g > 0.01;
        plug.position.x = 0.2 + 0.11 * g;
      });
    }
    shots.push([fill[0] + 0.9, shot(k, [0.5, 0.75, 0], 48, 24, 3.7, 2.5)]);
    shots.push([fill[1] - 0.2, shot(k, [0.45, 0.7, 0], 58, 26, 3.1, 2.1)]);
  }

  if (cooked > 0 && script.stuffing === "farce") {
    const plug = scoop(kit, 9, 26, 0.17, 0.9);
    plug.scale.setScalar(1 / S);
    plug.position.set(0.31, 0.155, 0);
    place.add(plug);
  }

  // The string: drawn when it is tied, there from then on.
  if (tie || cooked > 0 || (fill && !script.chapters.some((c) => c.act === "brider") && butter)) {
    const string = trussing(kit, place);
    const [a, b] = tie ?? (cooked > 0 ? [-9, -8] : [fill![1] - 1.6, fill![1] + 0.4]);
    parts.push((t) =>
      string(
        smooth(span(t, a + (tie ? 0.6 : 0), lerp(a, b, 0.6))),
        (tie || cooked) && script.bird === "dinde" ? smooth(span(t, lerp(a, b, 0.5), b - 0.4)) : 0,
      ),
    );
    if (tie) {
      shots.push([tie[0] + 0.8, shot(k, [0.5, 0.85, 0], 50, 30, 2.9, 2)]);
      shots.push([tie[1], shot(k, [0.05, 0.7, 0], 18, 34, 3.9, 2.7)]);
    }
  }

  if (butter) {
    const [a, b] = [butter[0] + 0.7, butter[1] - 1.9];
    const rand = seeded(6);
    const pats = Array.from({ length: 9 }, (_, i): Bit => {
      const [x, z] = [
        -0.26 + 0.42 * ((i % 3) / 2) + (rand() - 0.5) * 0.13,
        (Math.floor(i / 3) - 1) * 0.1 + (rand() - 0.5) * 0.08,
      ];
      return {
        shape: i % 3,
        at: new Vector3(x, crest(x, z) - 0.004, z),
        turn: turnX(clamp(z * 5, -0.7, 0.7)).multiply(turnY(rand() * TAU)),
        size: 0.5 + rand() * 0.28,
        t0: a + 0.17 * i,
        from: 0.4,
        luck: rand(),
      };
    });
    const soft = new Swarm(
      kit,
      place,
      [1, 2, 3].map((s) => dollop(s).scale(1 / S, 1 / S, 1 / S)),
      kit.food("soft butter", { color: "#f8e4a2", rough: 0.3, wet: 0.6, relief: 0.1 }),
      pats,
    );
    const season = [crystal(kit), pepperMaterial(kit)].map((m, i) =>
      grains(kit, group, m, i ? 90 : 220, {
        from: new Vector3(-0.1, BOARD + 0.8 * S, 0),
        spread: 0.75 * k,
        floor: BOARD + 0.36 * S,
        t0: b + 0.3,
        t1: butter[1] - 0.5,
        size: i ? 0.013 : 0.017,
      }),
    );
    parts.push((t) => {
      const melt = smooth(span(t, a + 1.7, b));
      soft.draw((bit, look) => {
        const h = clamp((t - bit.t0) / 0.35);
        look.p.y += 0.35 * (1 - h * h) - 0.022 * melt;
        look.s *= smooth(clamp(h * 4)) * (1 + 0.6 * melt) * (melt > 0.98 ? 0 : 1);
      });
      bird.paint(cooked, melt);
      for (const s of season) s(t);
    });
    shots.push([butter[0] + 0.9, shot(k, [-0.1, 0.9, 0], 10, 38, 3.5, 2.4)]);
    shots.push([butter[1], shot(k, [0, 0.75, 0], -16, 32, 3.7, 2.5)]);
  }

  const smoke = cooked > 0 ? steam(kit, group, [0, BOARD + 0.3 * S, 0], 2.4 * k, 2 * k, 3) : null;

  if (check) {
    const gauge = probe(kit, ["58 °C", "64 °C", "68 °C", "71 °C", "73 °C", "74 °C"]);
    // In the thickest part of the thigh, beside the bone.
    const spot = new Vector3(-0.01, 0.2, 0.225);
    const axis = new Vector3(0.3, 0.86, 0.42).normalize();
    gauge.group.quaternion.setFromUnitVectors(Y, axis);
    gauge.head.scale.setScalar(0.72);
    gauge.head.quaternion.copy(gauge.group.quaternion).invert().multiply(turnY(0.16)).multiply(turnX(-0.42));
    group.add(gauge.group);
    const at = spot
      .clone()
      .multiplyScalar(S)
      .add(new Vector3(0, BOARD, 0));
    const [a, b] = check;
    parts.push((t) => {
      const go = easeInOut(span(t, a + 0.6, a + 1.5));
      const away = rest ? smooth(span(t, b - 0.35, b)) : 0;
      gauge.group.visible = go > 0 && away < 1;
      gauge.group.position.copy(at).addScaledVector(axis, lerp(1.6, -0.3, go) + 1.2 * away);
      gauge.group.scale.setScalar(Math.max(0.001, smooth(span(t, a + 0.6, a + 0.9)) * (1 - away)));
      gauge.read(Math.min(5, Math.floor(6 * smooth(span(t, a + 1.6, a + 3.6)))));
    });
    shots.push([a + 0.2, shot(k, [0, 0.75, 0], -14, 26, 4.6, 3.1)]);
    shots.push([a + 2, shot(k, [0.1, 1, 0.5], 6, 24, 3.4, 2.4)]);
    shots.push([b - 0.3, shot(k, [0.1, 1.05, 0.5], 12, 24, 3, 2.1)]);
  }
  if (rest) {
    const foil = new Group();
    place.add(foil);
    const sheet = cover(kit, foil, true, 0.47, 0.41);
    const [a, b] = rest;
    parts.push((t) => {
      const g = span(t, a + 0.2, a + 1.3);
      foil.visible = g > 0;
      foil.position.y = 0.45 * (1 - easeInOut(g));
      foil.scale.setScalar(Math.max(0.001, 0.7 + 0.3 * smooth(clamp(g * 2))));
      sheet(smooth(clamp((g - 0.35) / 0.65)));
    });
    shots.push([a + 0.9, shot(k, [0, 0.8, 0], 4, 28, 4.7, 3.2)]);
    shots.push([b, shot(k, [0, 0.65, 0], -18, 28, 4.2, 2.8)]);
  }
  if (smoke) parts.push((t) => smoke(t, 0.36 * (rest ? 1 - 0.75 * smooth(span(t, rest[0], rest[0] + 1.2)) : 1)));
  return parts;
}

/* ---------------------------------- carving -------------------------------- */

/** A leg, then a breast come off; the breast is sliced across. */
function carve(kit: Kit, group: Group, S: number, shots: Shots, a: number, end: number): Part {
  const k = S / 3;
  const place = new Group();
  place.scale.setScalar(S);
  place.position.set(0, BOARD, -0.13 * S);
  const seat = new Group();
  seat.add(place);
  kit.cast(seat, group, a + 0.1);
  const all: Bird[] = [];
  const rig = (pieces: Bird[], holder: Group) => {
    all.push(...pieces);
    place.add(holder);
    return { pieces, holder };
  };
  const one = (names: Array<"thigh" | "drum" | "wing" | "breast">, side: 1 | -1) => {
    const g = new Group();
    return rig(
      names.map((n) => birdPiece(kit, g, n, side)),
      g,
    );
  };
  const frame = new Group();
  rig([carcass(kit, frame)], frame);
  const [leg, farLeg] = [one(["thigh", "drum"], 1), one(["thigh", "drum"], -1)];
  one(["wing"], 1);
  one(["wing"], -1);
  one(["breast"], -1);
  const breast = one(["breast"], 1);
  const cut = new Group();
  const slices = breastSlices(kit, cut, 1);
  rig(slices, cut);
  for (const p of all) p.paint(1, 1);

  const still: Frame = { at: new Vector3(), turn: new Quaternion() };
  const about = (pivot: Vec3, turn: Quaternion, shift: Vec3): Frame => {
    const p = new Vector3(...pivot);
    return {
      turn,
      at: p
        .clone()
        .sub(p.clone().applyQuaternion(turn))
        .add(new Vector3(...shift)),
    };
  };
  const legs = [
    still,
    about(JOINTS.hip, turnX(0.7), [0.012, 0.012, 0.05]),
    laid(leg.pieces, turnY(0.5).multiply(turnX(-1.15)), 0.5, 0.42),
  ];
  const far = [
    still,
    about([JOINTS.hip[0], JOINTS.hip[1], -JOINTS.hip[2]], turnX(-0.7), [0.012, 0.012, -0.05]),
    laid(farLeg.pieces, turnY(-0.4).multiply(turnX(1.15)), 0.58, -0.22),
  ];
  const breasts = [
    still,
    about([-0.05, 0.19, 0.16], turnX(0.5), [0, 0.05, 0.08]),
    laid(breast.pieces, turnX(-0.5), -0.2, 0.47),
  ];
  const settle = (g: Group, frames: Frame[], p: number) => {
    const i = Math.min(frames.length - 2, Math.floor(p));
    const f = p - i;
    g.position.lerpVectors(frames[i].at, frames[i + 1].at, f);
    g.position.y += (i ? 0.13 : 0) * Math.sin(Math.PI * f);
    g.quaternion.slerpQuaternions(frames[i].turn, frames[i + 1].turn, f);
  };

  /* knife */
  const line = (points: Vec3[], fields: Field[]) =>
    surfaceLine(points, fields, 0.002, 40).map((p) => new Vector3(...p));
  const fold = line(
    [
      [-0.1, 0.25, 0.175],
      [-0.03, 0.285, 0.145],
      [0.06, 0.29, 0.11],
      [0.14, 0.27, 0.09],
      [0.19, 0.22, 0.095],
      [0.215, 0.15, 0.115],
    ],
    [skin, aroundLeg],
  );
  const keel = line(
    [
      [-0.3, 0.26, 0.004],
      [-0.25, 0.33, 0.004],
      [-0.1, 0.39, 0.004],
      [0.06, 0.36, 0.004],
      [0.18, 0.31, 0.004],
      [0.25, 0.27, 0.004],
    ],
    [skin, alongKeel],
  );
  const L = 1.9 / S;
  const blade = new Group();
  const tool = knife(kit, 1.9);
  tool.scale.setScalar(1 / S);
  tool.position.x = L / 2;
  blade.add(tool);
  const hand = new Group();
  hand.add(blade);
  place.add(hand);
  const [bx, by, bz, m] = [new Vector3(), new Vector3(), new Vector3(), new Matrix4()];
  interface Grip {
    tip: Vector3;
    turn: Quaternion;
  }
  const grip = (tip: Vector3, handle: Vector3, edge: Vector3): Grip => {
    bx.copy(handle).normalize();
    by.copy(edge).negate().addScaledVector(bx, edge.dot(bx)).normalize();
    bz.crossVectors(bx, by);
    return { tip, turn: new Quaternion().setFromRotationMatrix(m.makeBasis(bx, by, bz)) };
  };
  const along = (path: Vector3[], u: number) => {
    const f = clamp(u) * (path.length - 1.001);
    return path[Math.floor(f)].clone().lerp(path[Math.floor(f) + 1], f % 1);
  };
  const onFold = (u: number) =>
    grip(along(fold, u).add(new Vector3(0, -0.02, 0)), new Vector3(0.5, 0.62, 0.6), new Vector3(0.45, -0.85, 0));
  const onKeel = (u: number) =>
    grip(along(keel, u).add(new Vector3(0, -0.03, 0)), new Vector3(0.6, 0.6, 0.45), new Vector3(0.6, -0.75, 0));
  const last = breasts[2];
  const back = last.turn.clone().invert();
  const across = (i: number) => (u: number) => {
    const x = SLICES[Math.min(i, SLICES.length - 2)].x;
    const on = (y: number, z: number) => {
      const p = new Vector3(0, y, z).sub(last.at).applyQuaternion(back);
      return new Vector3(x + (p.y - 0.27) * SLICE_LEAN + last.at.x, y, z);
    };
    const y = 0.25 - 0.235 * u;
    const tip = on(y, 0.3 + 0.05 * u);
    return grip(tip, on(y + 0.03, 0.62 + 0.05 * u).sub(tip), on(y - 0.2, 0.3 + 0.05 * u).sub(tip));
  };
  const n = SLICES.length - 1;
  const [s0, each] = [a + 6.1, 0.52];
  const s1 = s0 + each * n;
  const strokes: Array<[number, number, (u: number) => Grip]> = [
    [a + 0.9, a + 1.9, onFold],
    [a + 3.4, a + 4.3, onKeel],
    ...Array.from({ length: n }, (_, i): [number, number, (u: number) => Grip] => [
      s0 + each * i,
      s0 + each * (i + 0.6),
      across(i),
    ]),
  ];

  shots.push([a, shot(k, [0, 0.7, 0], 26, 30, 5.4, 3.6)]);
  shots.push([a + 1.6, shot(k, [0.2, 0.6, 0.3], 22, 34, 4.4, 3)]);
  shots.push([a + 4.2, shot(k, [0.1, 0.45, 0.3], 12, 40, 4.7, 3.2)]);
  shots.push([s0 + 0.4, shot(k, [-0.3, 0.35, 0.75], 14, 38, 3.5, 2.5)]);
  shots.push([s1, shot(k, [-0.2, 0.3, 0.7], 6, 40, 3.7, 2.6)]);
  shots.push([end, shot(k, [0.05, 0.35, 0.25], -6, 42, 5, 3.4)]);
  const smoke = steam(kit, group, [0, BOARD + 0.2 * S, -0.1 * S], 2.4 * k, 1.8 * k, 2);

  return (t) => {
    settle(leg.holder, legs, smooth(span(t, a + 1.8, a + 2.4)) + easeInOut(span(t, a + 2.4, a + 3.2)));
    settle(farLeg.holder, far, smooth(span(t, a + 2.6, a + 3.1)) + easeInOut(span(t, a + 3.1, a + 3.9)));
    const off = smooth(span(t, a + 4.2, a + 4.8)) + easeInOut(span(t, a + 4.8, a + 5.7));
    settle(breast.holder, breasts, off);
    cut.position.copy(breast.holder.position);
    cut.quaternion.copy(breast.holder.quaternion);
    const done = clamp((t - s0 - each * 0.45) / each, 0, n);
    breast.holder.visible = done <= 0;
    cut.visible = done > 0;
    slices.forEach(({ mesh }, i) => {
      let open = 0;
      for (let j = i; j < n; j++) open += easeInOut(clamp(done - j));
      // They lean back on one another, like a hand of cards.
      mesh.position.x = 0.02 * open - 0.022 * smooth(clamp(done / n)) * 2;
    });

    let i = strokes.findIndex(([, to]) => t < to);
    if (i < 0) i = strokes.length - 1;
    const [from, to, at] = strokes[i];
    let now = at(smooth(span(t, from, to)));
    const before = strokes[i - 1];
    if (before && t < from) {
      const g = smooth(span(t, before[1], from));
      const old = before[2](1);
      now = { tip: old.tip.lerp(now.tip, g), turn: old.turn.slerp(now.turn, g) };
      now.tip.y += (from - before[1] > 0.6 ? 0.2 : 0.07) * Math.sin(Math.PI * g);
    }
    hand.position.copy(now.tip);
    hand.quaternion.copy(now.turn);
    const seen = smooth(span(t, a + 0.5, a + 0.8)) * (1 - smooth(span(t, s1, s1 + 0.4)));
    hand.visible = seen > 0.01;
    hand.position.y += 0.3 * (1 - seen);
    smoke(t, 0.3 * (1 - span(t, end - 3, end)));
  };
}

/* --------------------------------- in the oven ----------------------------- */

/** How roasted the bird is when each act ends. */
const DONE: Partial<Record<BirdAct, number>> = { couvert: 0.36, flanc: 0.3, "autre flanc": 0.52, dos: 0.74, dorer: 1 };
/** Which way it lies. */
const LIES: Partial<Record<BirdAct, number>> = { flanc: 0.78, "autre flanc": -0.78 };

function inOven(script: BirdScene, kit: Kit, group: Group, marks: number[], shots: Shots): Part[] {
  const S = SCALE[script.bird];
  const parts: Part[] = [];
  const end = marks[marks.length - 1];
  const four = oven(kit);
  kit.cast(four.group, group, 0.3);
  const tin = new Group();
  tin.add(roaster(kit));
  kit.cast(tin, group, 0.75);
  const juice = drippings(kit, tin);
  const spin = new Group();
  spin.scale.setScalar(S);
  tin.add(spin);
  const body = new Group();
  body.position.y = -AXIS;
  spin.add(body);
  const bird = wholeBird(kit, body);
  trussing(kit, body)(1, script.bird === "dinde" ? 1 : 0);
  if (script.bird === "dinde")
    for (const [x, z, turn] of [
      [1.45, 0.95, 0.4],
      [-1.4, 1, 2],
      [-1.5, -0.85, 1],
    ]) {
      const o = onion(kit, 0.26);
      o.position.set(x, 0.1, z);
      o.rotation.y = turn;
      tin.add(o);
    }
  const covered = script.chapters.findIndex((c) => c.act === "couvert");
  const foil = new Group();
  const sheet = covered >= 0 ? cover(kit, foil, true, 0.36, 0.25) : null;
  body.add(foil);
  sheet?.(1);

  const [open, slide, shut, into] = [0.7, 1.15, 2.05, 2.6];
  const start = script.roast ?? 0;
  const acts = script.chapters.map((c, i) => {
    const [a, b] = [marks[i], marks[i + 1]];
    const from = i ? (DONE[script.chapters[i - 1].act] ?? 0) : start;
    return {
      act: c.act,
      a: i ? a + 0.9 : into + 0.2,
      b: b - 0.7,
      start: a,
      from,
      to: DONE[c.act] ?? 1,
      lies: LIES[c.act] ?? 0,
    };
  });

  // Basting: the spoon goes along the bird, and the juice runs down.
  const bastes = acts
    .filter(
      (x) =>
        x.act === "flanc" ||
        x.act === "autre flanc" ||
        x.act === "dos" ||
        (x.act === "dorer" && script.bird === "dinde"),
    )
    .map((x) => ({ a: lerp(x.a, x.b, 0.3), b: lerp(x.a, x.b, 0.8) }));
  const spoon = new Group();
  const tool = ladle(kit);
  tool.scale.setScalar(0.66);
  tool.rotation.y = -0.75;
  spoon.add(tool);
  tin.add(spoon);
  const thread = stream(
    kit,
    tin,
    kit.mat("basting", () => ({ color: "#a65c1c", roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.85 })),
  );
  const [mouth, away] = [new Vector3(), new Vector3(-0.04, 0, 0)];
  const mist = steam(kit, tin, [0, 0.9, 0], 2.6, 1.6, 2);

  parts.push((t) => {
    const door = smooth(span(t, open, open + 0.55)) * (1 - easeIn(span(t, shut, shut + 0.5)));
    four.set(door, smooth(span(t, 0.5, 1.3)), smooth(span(t, into - 0.1, into + 0.7)));
    const g = easeInOut(span(t, slide, slide + 0.9));
    tin.position.set(0, OVEN.rack + 0.24 * (1 - smooth(clamp((g - 0.7) / 0.3))), lerp(4.6, 0.05, g));

    let i = acts.length - 1;
    while (i > 0 && t < acts[i].start) i--;
    const act = acts[i];
    const roast = lerp(act.from, act.to, smooth(span(t, act.a, act.b)));
    bird.paint(roast, 1);
    // It turns over at the start of its chapter.
    const was = i ? acts[i - 1].lies : act.lies;
    const u = i ? easeInOut(span(t, act.start + 0.05, act.start + 0.95)) : 1;
    const angle = lerp(was, act.lies, u);
    const hop = was === act.lies ? 0 : Math.sin(Math.PI * u);
    spin.rotation.x = angle;
    const [low, high] = [footing(bird, Math.floor(angle / 0.06) * 0.06), footing(bird, Math.ceil(angle / 0.06) * 0.06)];
    const f = angle / 0.06 - Math.floor(angle / 0.06);
    // The wing folds under its weight.
    spin.position.y = ROASTER.floor + S * (lerp(low, high, f) - 0.05 * Math.min(1, Math.abs(angle) / 0.7)) + 0.12 * hop;
    juice(t, 0.35 + 0.65 * roast, smooth(roast));

    if (sheet) {
      const lift = act.act === "couvert" ? 0 : easeInOut(span(t, act.start + 0.1, act.start + 0.9));
      foil.visible = lift < 1;
      foil.position.set(-0.25 * lift, 0.16 * lift, 0.5 * lift);
      foil.scale.setScalar(Math.max(0.001, 1 - 0.9 * easeIn(lift)));
    }
    const wet = bastes.find((w) => t > w.a - 0.4 && t < w.b + 0.4);
    spoon.visible = !!wet;
    let [head, tail] = [0, 0];
    if (wet) {
      const w = span(t, wet.a, wet.b);
      const here = smooth(span(t, wet.a - 0.4, wet.a)) * (1 - smooth(span(t, wet.b, wet.b + 0.4)));
      const top = ROASTER.floor + S * 0.43;
      spoon.position.set(lerp(-0.75, 0.55, smooth(w)), top + 0.32 + 0.5 * (1 - here), 0.12);
      spoon.scale.setScalar(Math.max(0.001, here));
      spoon.rotation.z = 0.42 * smooth(clamp(w * 6)) * (1 - smooth(span(w, 0.9, 1)));
      mouth.copy(spoon.position).add(new Vector3(-0.3, -0.06, 0));
      [head, tail] = [span(w, 0.03, 0.14), span(w, 0.86, 0.98)];
    }
    thread(t, mouth, away, ROASTER.floor + S * 0.33, head, tail);
    mist(t, 0.28 * smooth(clamp(roast * 2)));
  });

  const y = OVEN.rack + 0.24 * S;
  shots.push([0, { target: [0, 1.75, 0.6], azimuth: -24, elevation: 15, width: 8.6, height: 5.3 }]);
  shots.push([into - 0.2, { target: [0, 1.65, 0.4], azimuth: -8, elevation: 14, width: 6.4, height: 4.1 }]);
  shots.push([into + 1, { target: [0, y + 0.1, 0], azimuth: -7, elevation: 20, width: 4.4, height: 2.6 }]);
  acts.slice(1).forEach((x, i) => {
    const s = i % 2 ? -1 : 1;
    shots.push([x.start + 0.5, { target: [0, y, 0], azimuth: 7 * s, elevation: 21, width: 4.2, height: 2.5 }]);
  });
  shots.push([end, { target: [0, y, 0], azimuth: acts.length % 2 ? -9 : 9, elevation: 24, width: 3.7, height: 2.25 }]);
  return parts;
}

/** A whole bird: dressed on its board, turned and basted in the oven, checked, rested, then carved. */
export const bird =
  (script: BirdScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const shots: Shots = [];
    const hot = OVEN_ACTS.includes(script.chapters[0].act);
    const parts = (hot ? inOven : onBoard)(script, kit, group, marks, shots);
    if (shots[0][0] > 0) shots.unshift([0, shots[0][1]]);
    const lamp = { at: [0, 2.5, 0.9] as [number, number, number], colour: "#ffc78e", power: 3 };
    const inside = {
      backdrop: ROOM.night,
      floor: ROOM.night,
      soft: 0.55,
      key: 0.65,
      from: [-3.5, 6, 9] as [number, number, number],
      lamp: { ...lamp, power: 6 },
    };
    return {
      group,
      update: (t) => parts.forEach((p) => p(t)),
      camera: follow(shots),
      mood: (t) =>
        hot
          ? mixMood(room(ROOM[script.room ?? "sky"], { from: [-4.5, 7, 7.5], lamp }), inside, smooth(span(t, 2.6, 3.6)))
          : room(ROOM[script.room ?? "sage"]),
      locate: (_id, out) => void out.set(0.4, 1, 0.5),
    };
  };
