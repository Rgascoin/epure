import {
  BufferAttribute,
  type BufferGeometry,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  Group,
  type Mesh,
  type Object3D,
  PlaneGeometry,
  Quaternion,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { type Face, meshSolid } from "@/lib/plate/solid";
import type { Vec3 } from "@/lib/plate/plate-stage";
import { CARCASS, KIND, PIECES, type PieceName, SLICES, WHOLE, skin } from "@/lib/poultry/bird";
import { type P3, grid, roundedRect, soften, swept } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, lerp, noise, smooth } from "../math";

/**
 * A whole bird, and its pieces, from the model of « Découpe »
 * (lib/poultry/bird.ts). Same space as there: the neck towards −x, the opening
 * towards +x, the breast up; a scene gives it its size.
 */
export const SCALE = { chapon: 3, dinde: 3.6 };

/** Meshing takes a moment: each solid is made once, whatever the number of scenes. */
const made = new Map<string, BufferGeometry>();
function solid(name: string, faces: Face[], box: [Vec3, Vec3], step: number) {
  let g = made.get(name);
  if (!g) made.set(name, (g = meshSolid(faces, box, step).geometry));
  return g.clone();
}

const C = (hex: string) => new Color(hex);
const RAW = { skin: C("#f0cdac"), fat: C("#f7e2b4"), pink: C("#e5a78f"), flesh: C("#e9a08c"), cavity: C("#a65f4e") };
const DONE = {
  gold: C("#dc9340"),
  brown: C("#a4561d"),
  dark: C("#6e3210"),
  pale: C("#e9bd7c"),
  white: C("#f6e8cf"),
  leg: C("#c99f7c"),
  cavity: C("#8a5a3c"),
  bone: C("#e2c8a0"),
};

export interface Bird {
  mesh: Mesh;
  /** How roasted it is (0 raw, 1 brown and crisp), and how buttered along its length (0 to 1, from the neck). */
  paint: (roast: number, butter?: number) => void;
}

function cooked(kit: Kit, parent: Object3D, geometry: BufferGeometry, leg: boolean): Bird {
  const p = geometry.getAttribute("position") as BufferAttribute;
  const n = geometry.getAttribute("normal") as BufferAttribute;
  const kind = geometry.getAttribute("kind") as BufferAttribute;
  const count = p.count;
  const uv = new BufferAttribute(new Float32Array(count * 2), 2);
  const colour = new BufferAttribute(new Float32Array(count * 3), 3);
  // For each point: its raw colour, its two roasted ones, and how fast it takes.
  const [raw, gold, brown] = [0, 1, 2].map(() => new Float32Array(count * 3));
  const pace = new Float32Array(count);
  const c = new Color();
  for (let i = 0; i < count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const k = kind.getX(i);
    uv.setXY(i, x * 5, Math.atan2(z, y - 0.15) * 0.75);
    const patch = fbm(x * 9 + 3, y * 9, z * 9);
    const fine = fbm(x * 34, y * 34, z * 34);
    if (k === KIND.skin) {
      c.copy(RAW.skin).lerp(RAW.fat, 0.8 * smooth(clamp((patch - 0.42) / 0.2)));
      c.lerp(RAW.pink, 0.42 * smooth(clamp((0.24 - y) / 0.2)) + 0.25 * smooth(clamp((fine - 0.55) / 0.2)));
      c.toArray(raw, i * 3);
      const up = clamp(n.getY(i) * 0.5 + 0.5);
      // What stands out browns first; the folds stay pale.
      const high = clamp((y - 0.16) / 0.22);
      c.copy(DONE.pale).lerp(DONE.gold, clamp(0.25 + 0.55 * up + 0.5 * high));
      c.toArray(gold, i * 3);
      c.copy(DONE.gold).lerp(DONE.brown, clamp(0.1 + 0.6 * up * high + 0.75 * (patch - 0.3) + 0.4 * (fine - 0.5)));
      c.lerp(DONE.dark, 0.55 * smooth(clamp((patch + 0.35 * high + 0.2 * fine - 0.82) / 0.25)));
      c.toArray(brown, i * 3);
      pace[i] = 0.75 + 0.35 * up + 0.4 * (patch - 0.5);
      continue;
    }
    const grain = 0.5 * fbm(x * 12, y * 60, z * 60);
    c.copy(k === KIND.cavity ? RAW.cavity : RAW.flesh).lerp(RAW.skin, 0.4 * grain);
    c.toArray(raw, i * 3);
    if (k === KIND.cavity) c.copy(DONE.cavity);
    else if (k === KIND.bared) c.copy(DONE.bone).lerp(DONE.leg, patch * 0.8);
    else c.copy(leg ? DONE.leg : DONE.white).lerp(leg ? DONE.cavity : DONE.leg, 0.5 * grain * (leg ? 0.8 : 0.5));
    c.toArray(gold, i * 3);
    c.toArray(brown, i * 3);
    pace[i] = 1;
  }
  geometry.setAttribute("uv", uv);
  geometry.setAttribute("color", colour);
  const own = kit.keep(kit.food("bird", { painted: true, rough: 0.5, wet: 0.35, relief: 0.9, cells: 46 }).clone());
  const mesh = kit.mesh(geometry, own, parent);
  let last = "";
  const paint = (roast: number, butter = 0) => {
    const key = `${roast.toFixed(3)}/${butter.toFixed(3)}`;
    if (key === last) return;
    last = key;
    const array = colour.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const r = clamp(roast * pace[i] * 1.18);
      const [a, b] = [smooth(clamp(r / 0.6)), smooth(clamp((r - 0.45) / 0.55))];
      const shine =
        butter > 0 && kind.getX(i) === KIND.skin
          ? 0.5 * smooth(clamp((butter * 1.25 - 0.1 - (p.getX(i) + 0.44) / 0.88) / 0.1))
          : 0;
      for (let j = i * 3, m = 0; m < 3; m++, j++) {
        let v = raw[j] + (gold[j] - raw[j]) * a;
        v += (brown[j] - v) * b;
        // Butter: warmer, a little deeper.
        array[j] = v * (1 - shine * [0.02, 0.1, 0.42][m]);
      }
    }
    colour.needsUpdate = true;
    own.clearcoat = lerp(0.3 + 0.6 * smooth(butter), 0.75, smooth(roast));
    own.roughness = lerp(0.52 - 0.14 * smooth(butter), 0.36, smooth(roast));
    own.bumpScale = lerp(0.9, 1.5, roast);
  };
  paint(0);
  return { mesh, paint };
}

export const wholeBird = (kit: Kit, parent: Object3D, step = 0.0085) =>
  cooked(kit, parent, solid(`whole ${step}`, WHOLE.faces, WHOLE.box, step), true);
export const carcass = (kit: Kit, parent: Object3D) =>
  cooked(kit, parent, solid("carcass", CARCASS.faces, CARCASS.box, 0.01), true);
const SIDES = [1, -1] as const;
export type SideOf = (typeof SIDES)[number];
/** A piece of one side: 1 is the side of the cook. */
export function birdPiece(kit: Kit, parent: Object3D, name: PieceName, side: SideOf) {
  const { faces, box } = PIECES[name];
  const g = solid(name, faces, box, 0.009);
  return cooked(kit, parent, side > 0 ? g : flipped(g), name === "thigh" || name === "drum");
}
export const breastSlices = (kit: Kit, parent: Object3D, side: SideOf) =>
  SLICES.map(({ x, faces, box }, i) => {
    const g = solid(`slice ${i}`, faces, box, 0.008);
    return { x, ...cooked(kit, parent, side > 0 ? g : flipped(g), false) };
  });
function flipped(g: BufferGeometry) {
  g.scale(1, 1, -1);
  const index = g.getIndex()!;
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i);
    index.setX(i, index.getX(i + 1));
    index.setX(i + 1, a);
  }
  return g;
}

/** A piece (or several that hold together) laid on the board: turned, centred on (x, z), touching the wood. */
export function laid(pieces: Bird[], turn: Quaternion, x: number, z: number): Frame {
  const [low, high, v] = [new Vector3(9, 9, 9), new Vector3(-9, -9, -9), new Vector3()];
  for (const { mesh } of pieces) {
    const at = mesh.geometry.getAttribute("position") as BufferAttribute;
    for (let i = 0; i < at.count; i += 3) {
      v.fromBufferAttribute(at, i).applyQuaternion(turn);
      low.min(v);
      high.max(v);
    }
  }
  return { turn, at: new Vector3(x - (low.x + high.x) / 2, 0.001 - low.y, z - (low.z + high.z) / 2) };
}
export interface Frame {
  at: Vector3;
  turn: Quaternion;
}

/** Height of the bird at (x, z), seen from above; 0 beside it. */
export function crest(x: number, z: number, off = 0) {
  let y = 0.45;
  for (let i = 0; i < 60 && y > 0; i++) {
    const d = skin(x, y, z) - off;
    if (d < 0.0015) return y;
    y -= Math.max(0.003, d * 0.85);
  }
  return 0;
}

/** How far down the bird reaches once turned about its length by `angle`: what it must be lifted by. */
const feet = new Map<string, number>();
export function footing(bird: Bird, angle: number) {
  const step = Math.round(angle / 0.06);
  const key = String(step);
  const known = feet.get(key);
  if (known !== undefined) return known;
  const p = bird.mesh.geometry.getAttribute("position");
  const [c, s] = [Math.cos(step * 0.06), Math.sin(step * 0.06)];
  let low = 0;
  for (let i = 0; i < p.count; i += 7) low = Math.min(low, (p.getY(i) - AXIS) * c - p.getZ(i) * s);
  feet.set(key, -low);
  return -low;
}
/** The bird turns about this height. */
export const AXIS = 0.17;

/** A sheet laid over the bird: a cloth, or foil. `k`: 0 flat in the air, 1 following its shape. */
export function cover(kit: Kit, parent: Object3D, foil: boolean, hw: number, hd: number) {
  const n = 46;
  const rows: number[][] = [];
  for (let i = 0; i <= n; i++) {
    rows.push([]);
    for (let j = 0; j <= n; j++)
      rows[i].push(crest((i / n - 0.5) * 2 * hw - 0.03, (j / n - 0.5) * 2 * hd, foil ? 0.022 : 0.012));
  }
  // It spans the hollows: each pass lifts a point to the mean of its neighbours.
  for (let pass = 0; pass < (foil ? 26 : 9); pass++) {
    const old = rows.map((r) => [...r]);
    for (let i = 1; i < n; i++)
      for (let j = 1; j < n; j++) {
        const mean = (old[i - 1][j] + old[i + 1][j] + old[i][j - 1] + old[i][j + 1]) / 4;
        rows[i][j] = Math.max(old[i][j], mean - 0.0006);
      }
  }
  const at =
    (k: number) =>
    (u: number, v: number): P3 => {
      const [i, j] = [Math.round(u * n * 2) / 2, Math.round(v * n * 2) / 2];
      const pick = (a: number, b: number) => rows[Math.min(n, a)][Math.min(n, b)];
      const h =
        (pick(Math.floor(i), Math.floor(j)) +
          pick(Math.ceil(i), Math.floor(j)) +
          pick(Math.floor(i), Math.ceil(j)) +
          pick(Math.ceil(i), Math.ceil(j))) /
        4;
      const [x, z] = [(u - 0.5) * 2 * hw, (v - 0.5) * 2 * hd];
      const crease = foil
        ? 0.013 * (Math.abs(noise(x * 24 + 5, z * 24) - 0.5) + Math.abs(noise(x * 11, z * 13 + 7) - 0.5) - 0.5)
        : 0.005 * (fbm(x * 16, z * 16) - 0.5);
      const flat = 0.4 + 0.02 * Math.sin(x * 7 + z * 4);
      // The edges come in a little where they reach the board.
      const tuck = 1 - 0.07 * k * smooth(clamp((0.05 - h) / 0.05));
      return [(x - 0.03) * tuck, lerp(flat, h + 0.006, k) + crease, z * tuck];
    };
  const sheet = grid(n * 2, n * 2, at(0), { flat: true });
  const material = foil
    ? kit.mat("foil", () => ({
        color: "#dfe2e4",
        metalness: 0.92,
        roughness: 0.3,
        side: 2,
        envMapIntensity: 1.5,
        bumpMap: kit.grain(24, 3),
        bumpScale: 2,
      }))
    : kit.mat("kitchen paper", () => ({
        color: "#f8f5ee",
        roughness: 1,
        side: 2,
        bumpMap: kit.grain(50, 2),
        bumpScale: 2,
      }));
  kit.mesh(sheet, material, parent);
  return (k: number) => sheet.reshape(at(k));
}

/** The string: round both ends of the legs, crossed between them, and once round the body. Shown up to `k`. */
export function trussing(kit: Kit, parent: Object3D) {
  const twine = kit.mat("twine", () => ({ color: "#efe2c4", roughness: 0.9 }));
  /** On the skin, in the plane x = `x`, at the angle `a`. */
  const onSkin = (x: number, a: number, y0 = 0.17): Vector3 => {
    let r = 0.42;
    for (let i = 0; i < 60; i++) {
      const d = skin(x, y0 + Math.sin(a) * r, Math.cos(a) * r);
      if (d < 0.002) break;
      r -= Math.max(0.002, d * 0.8);
    }
    return new Vector3(x, Math.max(0.004, y0 + Math.sin(a) * (r + 0.004)), Math.cos(a) * (r + 0.004));
  };
  // The string is taut: it goes straight from one bump to the next.
  const bumps = Array.from({ length: 180 }, (_, i) => onSkin(-0.13, -Math.PI / 2 + (i / 180) * TAU));
  const taut: Vector3[] = [];
  const turn = (a: Vector3, b: Vector3, c: Vector3) => (b.z - a.z) * (c.y - a.y) - (b.y - a.y) * (c.z - a.z);
  let at = bumps.reduce((m, p) => (p.y < m.y - 1e-6 || (Math.abs(p.y - m.y) < 1e-6 && p.z < m.z) ? p : m));
  const first = at;
  do {
    taut.push(at);
    let next = bumps[0] === at ? bumps[1] : bumps[0];
    for (const p of bumps) if (p !== at && turn(at, next, p) < 0) next = p;
    at = next;
  } while (at !== first && taut.length < 180);
  taut.push(first.clone());
  const loop = taut.slice(0, -1).flatMap((p, i) => {
    const steps = Math.max(1, Math.round(p.distanceTo(taut[i + 1]) / 0.012));
    return Array.from({ length: steps }, (_, k) => p.clone().lerp(taut[i + 1], k / steps));
  });
  loop.push(first.clone());
  // Two turns in a figure of eight, just before the end of each leg.
  const legs = Array.from({ length: 161 }, (_, i) => {
    const a = (i / 160) * TAU * 2 + Math.PI / 2;
    const s = Math.cos(a);
    const z = 0.176 * s;
    const near = Math.pow(Math.abs(s), 1.5);
    return new Vector3(
      0.238 + 0.012 * Math.sin(a * 0.5) + 0.01 * near,
      0.302 + 0.05 * Math.sin(2 * a) * (0.35 + 0.65 * near) * (s > 0 ? 1 : -1),
      z,
    );
  });
  const strand = (path: Vector3[]) => {
    const n = path.length - 1;
    const [t, side, up, q] = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
    const along =
      (k: number) =>
      (u: number, v: number): P3 => {
        const f = Math.min(n - 0.001, u * k * n);
        const i = Math.floor(f);
        q.copy(path[i]).lerp(path[i + 1], f - i);
        t.copy(path[i + 1])
          .sub(path[i])
          .normalize();
        side.crossVectors(t, up.set(0.3, 0.2, 0.9)).normalize();
        up.crossVectors(side, t);
        const [c, s] = [Math.cos(v * TAU) * 0.0062, Math.sin(v * TAU) * 0.0062];
        return [q.x + side.x * c + up.x * s, q.y + side.y * c + up.y * s, q.z + side.z * c + up.z * s];
      };
    const tube = grid(220, 8, along(1), { wrap: true });
    const mesh = kit.mesh(tube, twine, parent);
    return (k: number) => {
      mesh.visible = k > 0.01;
      if (mesh.visible) tube.reshape(along(Math.min(1, k)));
    };
  };
  const [round, eight] = [strand(loop), strand(legs)];
  let last = -1;
  return (legsTied: number, bodyTied: number) => {
    const key = legsTied * 10 + bodyTied;
    if (key === last) return;
    last = key;
    eight(legsTied);
    round(bodyTied);
  };
}

/** The roasting tin: its inside, for what lies at the bottom. */
export const ROASTER = { hw: 1.84, hd: 1.42, h: 0.42, floor: 0.05 };
export function roaster(kit: Kit) {
  const g = new Group();
  const { hw, hd, h, floor } = ROASTER;
  const metal = kit.enamel("#3c4146");
  const wall = soften(
    [
      [3, 0],
      [0.12, 0],
      [0.02, h - 0.02],
      [-0.09, h],
      [-0.09, h + 0.035],
      [0.03, h + 0.03],
      [0.15, floor],
      [3, floor],
    ],
    0.05,
  );
  kit.mesh(swept(wall, hw, hd, 0.35), metal, g);
  for (const s of [1, -1]) {
    const grip = kit.mesh(new CapsuleGeometry(0.04, 0.8, 8, 16), kit.steel(), g);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(s * (hw + 0.2), h + 0.02, 0);
    for (const z of [-0.4, 0.4]) {
      const post = kit.mesh(new CylinderGeometry(0.03, 0.03, 0.2, 10), kit.steel(), g);
      post.rotation.z = Math.PI / 2;
      post.position.set(s * (hw + 0.1), h + 0.02, z);
    }
  }
  return g;
}
/** The juice at the bottom of the tin: `deep` from 0 to 1, `dark` from water to the brown of the roast. */
export function drippings(kit: Kit, parent: Object3D) {
  const own = kit.keep(
    kit
      .mat("drippings", () => ({
        color: "#b9722c",
        roughness: 0.12,
        clearcoat: 1,
        transparent: true,
        opacity: 0.8,
        side: 2,
      }))
      .clone(),
  );
  const at =
    (t: number, y: number) =>
    (u: number, v: number): P3 => {
      const [x, z] = roundedRect(v, ROASTER.hw - 0.16, ROASTER.hd - 0.16, 0.25);
      return [x * u, y + 0.012 * (noise(x * u * 4, z * u * 4, t * 2.2) - 0.5), z * u];
    };
  const sheet = grid(24, 90, at(0, 0.1), { wrap: true });
  kit.mesh(sheet, own, parent, false);
  const [water, juice] = [C("#d9a95c"), C("#7a3c12")];
  return (t: number, deep: number, dark: number) => {
    sheet.reshape(at(t, ROASTER.floor + 0.01 + 0.09 * deep));
    own.color.copy(water).lerp(juice, dark);
  };
}

/** A kitchen thermometer: the origin is its point, its rod goes up along +y, its dial faces +z. */
export function probe(kit: Kit, readings: string[]) {
  const g = new Group();
  const rod = kit.mesh(new CylinderGeometry(0.018, 0.008, 1.25, 14), kit.steel(), g);
  rod.position.y = 0.625;
  const head = new Group();
  head.position.y = 1.35;
  g.add(head);
  kit.mesh(new RoundedBoxGeometry(1.02, 0.52, 0.16, 5, 0.07), kit.enamel("#b8402a"), head);
  const faces = readings.map((text) => {
    const map = kit.painted(384, 176, (c, w, h) => {
      c.fillStyle = "#e9efe0";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#1b1712";
      c.textAlign = "center";
      c.font = "600 116px Georgia, serif";
      c.fillText(text, w / 2, 128);
    });
    const face = kit.mesh(
      new PlaneGeometry(0.84, 0.385),
      kit.keep(kit.mat(`probe ${text}`, () => ({ map, roughness: 0.35, clearcoat: 0.6 }))),
      head,
      false,
    );
    face.position.z = 0.0815;
    return face;
  });
  return {
    group: g,
    head,
    /** Which of the readings is shown. */
    read(i: number) {
      faces.forEach((f, k) => (f.visible = k === i));
    },
  };
}
