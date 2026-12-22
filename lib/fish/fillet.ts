import { BufferGeometry, Float32BufferAttribute } from "three";
import { curve, type Body, type Vec3 } from "./body";

/**
 * A fillet laid on the board, skin down: a solid with a thickness, so that it
 * can be cut anywhere and show its slice. It is derived from the body of the
 * species (outline, thickness), with no model file.
 *
 * Conventions, in « fillet space »:
 * - `u` is the same as on the fish: 0 at the snout, 1 at the tail;
 * - `b` runs across, from the back (0) to the belly (1);
 * - `h` runs up, from the skin (0) to the flesh side (1).
 * On the board the tail is on the left, the head on the right, and the belly
 * faces the cook.
 */
export interface FilletShape {
  body: Body;
  /** Point of the solid. */
  at: (u: number, b: number, h: number) => Vec3;
  x: (u: number) => number;
  /** The slanted edge left by the cut behind the head. */
  head: (b: number) => number;
  tail: number;
  thickness: (u: number, b: number) => number;
  /** Position across of a height on the fish: what places the pin bones and the notes. */
  bAt: (u: number, y: number) => number;
  /** Same, on the scale the skin is painted with (see `skinPatch`). */
  sOf: (b: number) => number;
}

/** `b` for each `s`: the flank is painted by angle, the fillet is measured by height. */
const sOf = (b: number) => Math.acos(Math.min(1, Math.max(-1, 1 - 2 * b))) / Math.PI;

/** The middle of the fillets, brought to x = 0. */
const MIDDLE = 0.59;
/** A flank laid flat is a little wider than the fish is tall. */
const SPREAD = 1.08;

export function filletShape(body: Body): FilletShape {
  const sp = body.species;
  // Across the fillet: thick along the back, thin on the belly, above all where the cavity was.
  const front = curve([
    [0, 0.42],
    [0.08, 0.76],
    [0.25, 1],
    [0.42, 0.92],
    [0.55, 0.68],
    [0.7, 0.42],
    [0.86, 0.28],
    [1, 0.18],
  ]);
  const rear = curve([
    [0, 0.4],
    [0.1, 0.76],
    [0.3, 1],
    [0.5, 0.97],
    [0.7, 0.88],
    [0.9, 0.58],
    [1, 0.36],
  ]);
  const { to } = sp.cavity;
  const thickness = (u: number, b: number) => {
    const k = Math.min(1, Math.max(0, (u - (to - 0.12)) / 0.2));
    const t = k * k * (3 - 2 * k);
    return Math.max(0.006, body.width(u) * 0.94) * (front(b) * (1 - t) + rear(b) * t);
  };
  // The skin curls up a little along the back, where the fillet is thick.
  const curl = (b: number) => 0.012 * Math.pow(Math.max(0, 1 - b / 0.12), 2);
  const x = (u: number) => MIDDLE - u;
  const at = (u: number, b: number, h: number): Vec3 => {
    const y0 = curl(b);
    const t = body.top(u);
    return [
      x(u),
      y0 + (thickness(u, b) - Math.min(y0, 0.3 * thickness(u, b))) * h,
      -(t + (body.bottom(u) - t) * b) * SPREAD,
    ];
  };
  return {
    body,
    at,
    x,
    head: (b) => sp.fillet.headCut(sOf(b)),
    tail: sp.fillet.tail,
    thickness,
    bAt: (u, y) => (body.top(u) - y) / (body.top(u) - body.bottom(u)),
    sOf,
  };
}

/** A cut across the fillet: where it passes, for each position across and each height. */
export type Across = (b: number, h: number) => number;
/** A cut along the fillet: its position across, which may lean with the height (a V). */
export type Lengthwise = (h: number) => number;

/** A blade held at an angle: `at` is where it meets the skin, and it leans towards the head going up. */
export function slanted(shape: FilletShape, at: number, cot: number): Across {
  return (b, h) => {
    let u = at;
    for (let i = 0; i < 14; i++) u = at - cot * h * shape.thickness(u, b);
    return u;
  };
}

export interface PieceOptions {
  from: Across;
  to: Across;
  /** Edges along the back and the belly side. */
  back?: Lengthwise;
  belly?: Lengthwise;
  /** Floor and ceiling, as shares of the thickness. */
  floor?: number;
  ceiling?: number;
  nu?: number;
  nb?: number;
  /** Faces that only touch another piece: their contour is not drawn. */
  seams?: ReadonlyArray<"from" | "to" | "back" | "belly">;
}

export interface Piece {
  geometry: BufferGeometry;
  /** The contour of the piece, as polylines, without its seams; then the seams alone. */
  contour: Vec3[][];
  seams: Vec3[][];
}

type FaceAt = (a: number, b: number) => { p: Vec3; uv: [number, number]; h: number };

/** A closed piece of fillet, between two cuts across and two cuts along. */
export function filletPiece(shape: FilletShape, o: PieceOptions): Piece {
  const back = o.back ?? (() => 0);
  const belly = o.belly ?? (() => 1);
  const floor = o.floor ?? 0;
  const ceiling = o.ceiling ?? 1;
  const nu = o.nu ?? 24;
  const nb = o.nb ?? 18;
  const nh = 5;

  /** a: head to tail, b: back to belly, h: skin to flesh, each from 0 to 1 inside the piece. */
  const inside = (a: number, c: number, k: number) => {
    const h = floor + (ceiling - floor) * k;
    const b = back(h) + (belly(h) - back(h)) * c;
    const u0 = Math.max(o.from(b, h), shape.head(b));
    const u = u0 + (Math.min(o.to(b, h), shape.tail) - u0) * a;
    return { p: shape.at(u, b, h), uv: [u, b] as [number, number], h };
  };

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const heights: number[] = [];
  const indices: number[] = [];
  const face = (n: number, m: number, at: FaceAt, outward: Vec3) => {
    const start = positions.length / 3;
    const e = 1e-3;
    let flip = 0;
    for (let j = 0; j <= m; j++) {
      for (let i = 0; i <= n; i++) {
        const [a, c] = [i / n, j / m];
        const v = at(a, c);
        const [a0, a1, c0, c1] = [Math.max(0, a - e), Math.min(1, a + e), Math.max(0, c - e), Math.min(1, c + e)];
        const [p, q, r, s] = [at(a1, c).p, at(a0, c).p, at(a, c1).p, at(a, c0).p];
        const da = [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
        const dc = [r[0] - s[0], r[1] - s[1], r[2] - s[2]];
        const w = [da[1] * dc[2] - da[2] * dc[1], da[2] * dc[0] - da[0] * dc[2], da[0] * dc[1] - da[1] * dc[0]];
        const side = w[0] * outward[0] + w[1] * outward[1] + w[2] * outward[2] < 0 ? -1 : 1;
        flip += side;
        const l = (Math.hypot(w[0], w[1], w[2]) || 1) * side;
        positions.push(...v.p);
        normals.push(w[0] / l, w[1] / l, w[2] / l);
        uvs.push(...v.uv);
        heights.push(v.h);
      }
    }
    for (let j = 0; j < m; j++) {
      for (let i = 0; i < n; i++) {
        const a = start + j * (n + 1) + i;
        const [b, c, d] = [a + 1, a + n + 1, a + n + 2];
        if (flip > 0) indices.push(a, b, d, a, d, c);
        else indices.push(a, d, b, a, c, d);
      }
    }
  };
  face(nu, nb, (a, c) => inside(a, c, 1), [0, 1, 0]);
  face(nu, nb, (a, c) => inside(a, c, 0), [0, -1, 0]);
  face(nu, nh, (a, k) => inside(a, 0, k), [0, 0, -1]);
  face(nu, nh, (a, k) => inside(a, 1, k), [0, 0, 1]);
  face(nb, nh, (c, k) => inside(0, c, k), [1, 0, 0]);
  face(nb, nh, (c, k) => inside(1, c, k), [-1, 0, 0]);

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setAttribute("height", new Float32BufferAttribute(heights, 1));
  geometry.setIndex(indices);

  const hidden = new Set(o.seams ?? []);
  const line = (n: number, at: (t: number) => Vec3): Vec3[] => Array.from({ length: n + 1 }, (_, i) => at(i / n));
  const contour: Vec3[][] = [];
  const seams: Vec3[][] = [];
  /** Just off the faces, above the top one and below the bottom one. */
  const off = (p: Vec3, k: number): Vec3 => [p[0], p[1] + (k ? 0.0008 : -0.0007), p[2]];
  for (const k of [0, 1]) {
    (hidden.has("back") ? seams : contour).push(line(nu, (a) => off(inside(a, 0, k).p, k)));
    (hidden.has("belly") ? seams : contour).push(line(nu, (a) => off(inside(a, 1, k).p, k)));
    (hidden.has("from") ? seams : contour).push(line(nb, (c) => off(inside(0, c, k).p, k)));
    (hidden.has("to") ? seams : contour).push(line(nb, (c) => off(inside(1, c, k).p, k)));
  }
  for (const [end, a] of [
    ["from", 0],
    ["to", 1],
  ] as const) {
    for (const [edge, c] of [
      ["back", 0],
      ["belly", 1],
    ] as const)
      (hidden.has(end) || hidden.has(edge) ? seams : contour).push(line(nh, (k) => inside(a, c, k).p));
  }
  return { geometry, contour, seams };
}

/** The skin under a piece of fillet, painted like the flank of the fish; its normals face the board. */
export function filletSkin(
  shape: FilletShape,
  o: { from: Across; to: Across; back?: number; belly?: number; nu?: number; nb?: number },
): Piece {
  const [b0, b1] = [o.back ?? 0, o.belly ?? 1];
  const [nu, nb] = [o.nu ?? 40, o.nb ?? 18];
  const at = (a: number, c: number) => {
    const b = b0 + (b1 - b0) * c;
    const u0 = Math.max(o.from(b, 0), shape.head(b));
    const u = u0 + (o.to(b, 0) - u0) * a;
    const p = shape.at(u, b, 0);
    return { p: [p[0], p[1] - 0.0012, p[2]] as Vec3, uv: [u, shape.sOf(b)] };
  };
  const [positions, normals, uvs, indices]: number[][] = [[], [], [], []];
  for (let j = 0; j <= nb; j++) {
    for (let i = 0; i <= nu; i++) {
      const v = at(i / nu, j / nb);
      positions.push(...v.p);
      normals.push(0, -1, 0);
      uvs.push(...v.uv);
    }
  }
  for (let j = 0; j < nb; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i;
      // Head to tail runs towards −x and back to belly towards +z: this winding faces down.
      indices.push(a, a + nu + 2, a + 1, a, a + nu + 1, a + nu + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  const rim: Vec3[] = [];
  for (let i = 0; i <= nu; i++) rim.push(at(i / nu, 0).p);
  for (let j = 1; j <= nb; j++) rim.push(at(1, j / nb).p);
  for (let i = 1; i <= nu; i++) rim.push(at(1 - i / nu, 1).p);
  for (let j = 1; j <= nb; j++) rim.push(at(0, 1 - j / nb).p);
  return { geometry, seams: [], contour: [rim.map((p): Vec3 => [p[0], p[1] + 0.0004, p[2]])] };
}

/** A line along the fillet, on its flesh side. */
export function filletLine(
  shape: FilletShape,
  from: [number, number],
  to: [number, number],
  h = 1,
  samples = 40,
): Vec3[] {
  return Array.from({ length: samples + 1 }, (_, i) => {
    const t = i / samples;
    const p = shape.at(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, h);
    return [p[0], p[1] + 0.002, p[2]];
  });
}

/** The pin bones of the fillet, from the head to the tail: each one, and the point where it shows. */
export function filletPinBones(shape: FilletShape): { bones: Vec3[][]; tips: Vec3[]; at: Array<[number, number]> } {
  const sp = shape.body.species;
  const step = (0.988 - sp.spineFrom) / (sp.vertebrae - 1);
  const at: Array<[number, number]> = [];
  for (let k = 0; k < sp.vertebrae; k++) {
    const u = sp.spineFrom + step * k;
    const b = shape.bAt(u, shape.body.spineY(u) + 0.004);
    if (u >= Math.max(sp.pinBones.from, shape.head(b) + 0.008) && u <= sp.pinBones.to) at.push([u, b]);
  }
  const tips = at.map(([u, b]): Vec3 => {
    const p = shape.at(u, b, 1);
    // They lean towards the head, and stand a little proud of the flesh.
    return [p[0] + 0.004, p[1] + 0.0035, p[2]];
  });
  const bones = at.map(([u, b], i): Vec3[] => [tips[i], shape.at(u + 0.012, b - 0.03, 0.3)]);
  return { bones, tips, at };
}
