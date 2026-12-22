import {
  BoxGeometry,
  BufferAttribute,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  Group,
  Mesh,
  type Object3D,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { createBody } from "@/lib/fish/body";
import {
  type Across,
  type FilletShape,
  type PieceOptions,
  filletPiece,
  filletPinBones,
  filletShape,
  filletSkin,
  slanted,
} from "@/lib/fish/fillet";
import { saumon } from "@/lib/fish/species/saumon";
import { type P3, grid } from "../geometry";
import type { Kit } from "../kit";
import { clamp, fbm, noise, smooth } from "../math";

/**
 * A side of salmon, from the model of « Découpe » (lib/fish/fillet.ts), at the
 * scale of the films. The tail is on the left, the belly faces the cook, and
 * the origin is under the middle of the fillet.
 */
export const SIDE = 5;
/** A fillet of 1 kg is thin at this distance: a little more height reads better. */
const TALL = 1.55;

let known: FilletShape | null = null;
export const side = () => (known ??= filletShape(createBody(saumon)));
export { slanted, type Across };

/** A point of the fillet, in the units of the films. */
export const onSide = (u: number, b: number, h: number, scale = SIDE): P3 => {
  const p = side().at(u, b, h);
  return [p[0] * scale, p[1] * scale * TALL, (p[2] + MID) * scale];
};
/** Behind the head, the fillet has a slanted edge: nothing lies beyond it. */
export const headEdge = (from: number, b: number) => Math.max(from, side().head(b));
/** The fillet lies on both sides of z = 0. */
const MID = -0.005;

const [FLESH, DEEP, FAT, BROWN, CURED, CURED_FAT] = [
  "#ef7f55",
  "#e2683f",
  "#fbcdb2",
  "#b98368",
  "#e8622c",
  "#f7a878",
].map((c) => new Color(c));
const [DILL, DILL_DARK] = ["#5f9238", "#38611f"].map((c) => new Color(c));

export interface Slab extends Omit<PieceOptions, "seams"> {
  /** Cured: deeper, and a little translucent. */
  cured?: boolean;
  /** Chopped dill pressed on its flesh. */
  dill?: boolean;
  scale?: number;
  /** Its skin, seen when the piece is turned over. */
  skin?: boolean;
}

/** A piece of the fillet. Its flakes are drawn in its volume: a cut shows them. */
export function salmonPiece(kit: Kit, parent: Object3D, o: Slab) {
  const scale = o.scale ?? SIDE;
  const g = new Group();
  const { geometry } = filletPiece(side(), { nu: 200, nb: 44, back: () => 0.045, ...o });
  const position = geometry.getAttribute("position") as BufferAttribute;
  const uv = geometry.getAttribute("uv") as BufferAttribute;
  const height = geometry.getAttribute("height") as BufferAttribute;
  const colour = new BufferAttribute(new Float32Array(position.count * 3), 3);
  const [flesh, fat] = o.cured ? [CURED, CURED_FAT] : [FLESH, FAT];
  const c = new Color();
  for (let i = 0; i < position.count; i++) {
    const [u, b, h] = [uv.getX(i), uv.getY(i), height.getX(i)];
    // Flakes: a W across the fillet, that leans with the height.
    const w = 0.034 * Math.abs(((b * 2.1 + 0.12) % 1) * 2 - 1) + 0.03 * Math.sin(b * 3) - 0.035 * h;
    const wave = (u + w) * 34 + 0.5 * (noise(u * 9, b * 5) - 0.5);
    const line = Math.pow(1 - Math.abs((((wave % 1) + 1) % 1) * 2 - 1), 5);
    c.copy(flesh).lerp(DEEP, o.cured ? 0 : 0.5 * fbm(u * 14, b * 6, h));
    c.lerp(fat, line * 0.8 * (1 - 0.55 * smooth(clamp((u - 0.72) / 0.2))));
    // The line of the back bone, and the brown muscle against the skin.
    c.lerp(fat, 0.5 * Math.exp(-Math.pow((b - side().bAt(u, 0)) / 0.018, 2)) * smooth(clamp(h * 4 - 2)));
    c.lerp(BROWN, 0.6 * smooth(clamp((0.2 - h) / 0.12)));
    if (o.dill) {
      const k = smooth(clamp((h - 0.93) / 0.07)) * smooth(clamp((fbm(u * 55, b * 17) - 0.3) / 0.12));
      if (k > 0) {
        c.lerp(noise(u * 190, b * 60) > 0.5 ? DILL : DILL_DARK, k);
        position.setY(i, position.getY(i) + 0.0035 * k * noise(u * 230, b * 80));
      }
    }
    colour.setXYZ(i, c.r, c.g, c.b);
    uv.setXY(i, u * 5, b * 1.4 + h * 0.4);
  }
  geometry.setAttribute("color", colour);
  geometry.translate(0, 0, MID);
  geometry.scale(scale, scale * TALL, scale);
  if (o.dill) geometry.computeVertexNormals();
  const mesh = kit.mesh(
    geometry,
    kit.food(o.cured ? "salmon cured" : "salmon", {
      painted: true,
      rough: o.cured ? 0.36 : 0.42,
      wet: o.dill ? 0.2 : 0.5,
      relief: 0.35,
      cells: 12,
    }),
    g,
  );
  if (o.skin) {
    const sheet = filletSkin(side(), { from: o.from, to: o.to, back: 0.045, nu: 150, nb: 60 }).geometry;
    const at = sheet.getAttribute("uv") as BufferAttribute;
    const paint = new BufferAttribute(new Float32Array(at.count * 3), 3);
    const [back, flank, belly, spot] = ["#4b5b66", "#c3ccce", "#eceae2", "#22262b"].map((x) => new Color(x));
    for (let i = 0; i < at.count; i++) {
      const [u, s] = [at.getX(i), at.getY(i)];
      c.copy(back).lerp(flank, smooth(clamp((s - 0.12) / 0.3)));
      c.lerp(belly, smooth(clamp((s - 0.6) / 0.3)));
      const cell = [Math.floor(u * 46), Math.floor(s * 15)];
      const [jx, jy] = [noise(cell[0] * 3.1, cell[1] * 7.7), noise(cell[0] * 9.3 + 5, cell[1] * 2.9)];
      const d = Math.hypot((u * 46 - cell[0] - 0.3 - jx * 0.4) * 1.1, s * 15 - cell[1] - 0.3 - jy * 0.4);
      if (jx > 0.52 && s < 0.45) c.lerp(spot, 1 - smooth(clamp((d - 0.16) / 0.12)));
      paint.setXYZ(i, c.r, c.g, c.b);
      at.setXY(i, u * 9, s * 3);
    }
    sheet.setAttribute("color", paint);
    sheet.translate(0, 0, MID);
    sheet.scale(scale, scale * TALL, scale);
    kit.mesh(sheet, kit.food("salmon skin", { painted: true, rough: 0.3, wet: 0.7, relief: 0.9, cells: 60 }), g);
  }
  parent.add(g);
  return Object.assign(g, { mesh });
}

/** The pin bones: thin, pale, their points out of the flesh. One in three, so that each can be seen leaving. */
export function pinBones(kit: Kit, parent: Object3D) {
  const { bones } = filletPinBones(side());
  const ivory = kit.mat("bone", () => ({ color: "#f7efdc", roughness: 0.45 }));
  return bones
    .filter((_, i) => i % 3 === 0)
    .map(([tip, root]) => {
      const p = (v: readonly number[]) => new Vector3(v[0] * SIDE, v[1] * SIDE * TALL, (v[2] + MID) * SIDE);
      const [a, b] = [p(tip), p(root)];
      const out = a.clone().sub(b).normalize();
      a.addScaledVector(out, 0.05);
      const g = new Group();
      kit.mesh(new TubeGeometry(new CatmullRomCurve3([b, a]), 4, 0.011, 6), ivory, g);
      parent.add(g);
      return { group: g, tip: a, out };
    });
}

/** Flat pliers. The origin is between their points; they go up along +y. */
export function tweezers(kit: Kit) {
  const g = new Group();
  const arms = [1, -1].map((s) => {
    const arm = new Group();
    const blade = kit.mesh(new RoundedBoxGeometry(0.035, 1.15, 0.15, 2, 0.015), kit.steel(), arm);
    blade.position.y = -0.575;
    const nib = kit.mesh(new BoxGeometry(0.05, 0.12, 0.17), kit.steel(), arm);
    nib.position.set(-s * 0.012, -1.1, 0);
    arm.position.y = 1.15;
    g.add(arm);
    return { arm, s };
  });
  const hinge = kit.mesh(new CylinderGeometry(0.05, 0.05, 0.16, 16), kit.steel(), g);
  hinge.rotation.x = Math.PI / 2;
  hinge.position.y = 1.15;
  return {
    group: g,
    /** 0: shut on a bone; 1: open. */
    open(k: number) {
      for (const { arm, s } of arms) arm.rotation.z = s * (0.022 + 0.09 * k);
    },
  };
}

/** Cling film round a block of half-size `hw` × `hd`, `h` high: a sheet that folds over it as `k` goes from 0 to 1. */
export function wrap(kit: Kit, parent: Object3D, hw: number, hd: number, h: number) {
  const over = hd * 1.25;
  const total = hd + h + over;
  const at =
    (k: number) =>
    (u: number, v: number): P3 => {
      const s = (v - 0.5) * 2 * total;
      const sign = Math.sign(s) || 1;
      const l = Math.abs(s);
      // Its two folds: up the side, then over the top. One flap closes after the other.
      const own = smooth(clamp(sign > 0 ? k * 1.6 : k * 1.6 - 0.6));
      const a1 = 0.95 + (Math.PI / 2 - 0.95) * own;
      const a2 = a1 + (Math.PI / 2 + 0.02) * own - 0.35 * (1 - own);
      let [y, z] = [0.012, Math.min(l, hd)];
      if (l > hd) {
        const up = Math.min(l - hd, h);
        y += Math.sin(a1) * up;
        z += Math.cos(a1) * up;
      }
      if (l > hd + h) {
        const on = l - hd - h;
        y += Math.sin(a2) * on + 0.012 * (sign > 0 ? 1 : 1.8) * own;
        z += Math.cos(a2) * on;
      }
      // Beyond the block, the ends are pinched and lie down.
      const x = (u - 0.5) * 2 * (hw + 0.42);
      const out = clamp((Math.abs(x) - hw) / 0.42) * smooth(clamp(k * 2 - 1));
      const crease = 0.02 * (fbm(x * 4, s * 3) - 0.5) + 0.012 * Math.sin(x * 6 + s * 4) * (1 - own);
      return [x, Math.max(0.01, (y + crease) * (1 - 0.8 * out)), sign * z * (1 - 0.45 * out) + crease];
    };
  const sheet = grid(70, 110, at(0));
  const film = kit.mat("cling film", () => ({
    color: "#f4fbff",
    roughness: 0.12,
    transparent: true,
    opacity: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    side: 2,
    depthWrite: false,
    bumpMap: kit.grain(9, 1),
    bumpScale: 5,
    envMapIntensity: 1.8,
  }));
  const mesh = kit.mesh(sheet, film, parent, false);
  mesh.renderOrder = 5;
  // As thin as air: it does not shade what it wraps.
  mesh.userData.overlay = true;
  return (k: number) => sheet.reshape(at(k));
}

/** Where the fillet is cut in two, and its two halves. */
export const HALVES = { head: 0.22, cut: 0.5, tail: 0.78 };
/** Height of the block, once closed on itself. */
export const BLOCK = { hw: 0.84, hd: 0.62, h: 0.74 };

const middle = (from: number, to: number) => side().x((from + to) / 2) * SIDE;

/** Thickness of the flesh above the skin, at a point of the fillet seen from above. */
function thickness(x: number, z: number, from: number, to: number) {
  const find = (value: (k: number) => number, goal: number, low: number, high: number) => {
    const up = value(high) > value(low);
    let [a, b] = [low, high];
    for (let i = 0; i < 18; i++) {
      const m = (a + b) / 2;
      if (value(m) < goal === up) a = m;
      else b = m;
    }
    return (a + b) / 2;
  };
  const u = find((k) => onSide(k, 0.5, 0)[0], x, from, to);
  const b = find((k) => onSide(u, k, 1)[2], z, 0.04, 0.96);
  return onSide(u, b, 1)[1];
}

/**
 * The first half lies on its skin; the second is turned over it, flesh against
 * flesh, and settles on it: soft, it takes its shape. `k`: 0 in the air, 1 closed.
 */
export function sandwich(kit: Kit, parent: Object3D) {
  const { head, cut, tail } = HALVES;
  const low = new Group();
  const under = salmonPiece(kit, low, { from: () => head, to: () => cut });
  under.position.x = -middle(head, cut);
  const high = new Group();
  const over = salmonPiece(kit, high, { from: () => cut, to: () => tail, skin: true });
  over.position.x = -middle(cut, tail);
  parent.add(low, high);

  // How far each point comes down (towards +y, since it is upside down) to lie on the first half.
  const [n, hw, hd] = [36, 1, 0.7];
  const drop = Array.from({ length: (n + 1) * (n + 1) }, (_, i) => {
    const [x, z] = [((i % (n + 1)) / n - 0.5) * 2 * hw, (Math.floor(i / (n + 1)) / n - 0.5) * 2 * hd];
    const flesh = thickness(x + middle(cut, tail), z, cut, tail);
    const bed = thickness(x + middle(head, cut), -z, head, cut);
    return BLOCK.h - 0.04 - flesh - (bed + 0.045);
  });
  const dropAt = (x: number, z: number) => {
    const [i, j] = [clamp((x / hw + 1) / 2) * n, clamp((z / hd + 1) / 2) * n];
    const [a, b] = [Math.min(n - 1, Math.floor(i)), Math.min(n - 1, Math.floor(j))];
    const at = (p: number, q: number) => drop[q * (n + 1) + p];
    const line = (q: number) => at(a, q) + (at(a + 1, q) - at(a, q)) * (i - a);
    return line(b) + (line(b + 1) - line(b)) * (j - b);
  };
  const rest = new Map<Mesh, Float32Array>();
  let pressed = 0;
  const press = (k: number) => {
    if (k === pressed) return;
    pressed = k;
    over.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const position = o.geometry.getAttribute("position") as BufferAttribute;
      const flat = rest.get(o) ?? Float32Array.from(position.array);
      rest.set(o, flat);
      for (let i = 0; i < position.count; i++)
        position.setY(i, flat[i * 3 + 1] + k * dropAt(flat[i * 3] + over.position.x, flat[i * 3 + 2]));
      position.needsUpdate = true;
      o.geometry.computeVertexNormals();
    });
  };
  return {
    low: under,
    high: over,
    over: high,
    close(k: number) {
      // It turns over in the air, then comes down.
      const turn = smooth(clamp(k / 0.65));
      const down = smooth(clamp((k - 0.5) / 0.5));
      high.rotation.x = Math.PI * turn;
      high.position.set(0, BLOCK.h - 0.04 + (1 - down) * 1.15, (1 - down) * -0.35);
      press(smooth(clamp((k - 0.75) / 0.25)));
    },
  };
}

/**
 * Salt, sugar and pepper on the flesh, from `from` to `to`. `amount` says how
 * thick it lies at each point (0: none), so that it can fall, or be washed away.
 */
export function crust(kit: Kit, parent: Object3D, from: number, to: number, wet = false) {
  const [salt, shade, pepper] = [wet ? "#ecd9c0" : "#fbf8f1", wet ? "#c9a883" : "#e6dfd0", "#3a2d22"].map(
    (x) => new Color(x),
  );
  const c = new Color();
  const at =
    (amount: (u: number, b: number) => number) =>
    (i: number, j: number): P3 => {
      const b = 0.06 + 0.92 * j;
      const start = headEdge(from, b);
      const u = start + (to - start) * (0.015 + 0.97 * i);
      const p = onSide(u, b, 1);
      const rim = Math.min(1, Math.min(i, 1 - i) * 14, Math.min(j, 1 - j) * 9);
      const heap = 0.035 + 0.085 * fbm(u * 26, b * 7);
      const grain = 0.016 * noise(u * 210, b * 62);
      p[1] += amount(u, b) * (heap + grain) * rim - 0.055;
      return p;
    };
  const sheet = grid(
    110,
    70,
    at(() => 0),
    {
      flat: true,
      paint: (i, j) => {
        const [u, b] = [i * 90, j * 60];
        const n = noise(u, b);
        c.copy(salt).lerp(shade, 0.5 * fbm(i * 20, j * 14));
        if (n > 0.86) c.lerp(pepper, 0.9);
        return c;
      },
    },
  );
  kit.mesh(
    sheet,
    kit.food("salt crust", { painted: true, rough: 0.75, wet: wet ? 0.3 : 0.05, relief: 1.2, cells: 60 }),
    parent,
  );
  return (amount: (u: number, b: number) => number) => sheet.reshape(at(amount));
}
