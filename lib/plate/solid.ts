import { BufferGeometry, Float32BufferAttribute } from "three";
import type { Vec3 } from "./plate-stage";

/**
 * Solids described by distance fields, for what has no simple outline (a
 * bird, its joints, its bones): shapes melt into one another, and a cut is
 * just one more field. Each piece is meshed on the same grid, so that two
 * pieces that touch share their edge exactly. There is no model file.
 */

/** Signed distance to a surface: negative inside. */
export type Field = (x: number, y: number, z: number) => number;

/* -------------------------------------------------------------------------- */
/*  Shapes                                                                     */
/* -------------------------------------------------------------------------- */

export const ellipsoid =
  ([cx, cy, cz]: Vec3, [rx, ry, rz]: Vec3): Field =>
  (x, y, z) => {
    const a = (x - cx) / rx;
    const b = (y - cy) / ry;
    const c = (z - cz) / rz;
    const k0 = Math.sqrt(a * a + b * b + c * c);
    const k1 = Math.sqrt((a * a) / (rx * rx) + (b * b) / (ry * ry) + (c * c) / (rz * rz));
    return k1 < 1e-9 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
  };

/** A limb: a segment with a radius at each end. */
export const limb = ([ax, ay, az]: Vec3, b: Vec3, ra: number, rb = ra): Field => {
  const [ux, uy, uz] = [b[0] - ax, b[1] - ay, b[2] - az];
  const l2 = ux * ux + uy * uy + uz * uz;
  return (x, y, z) => {
    const px = x - ax;
    const py = y - ay;
    const pz = z - az;
    const t = Math.min(1, Math.max(0, (px * ux + py * uy + pz * uz) / l2));
    const dx = px - ux * t;
    const dy = py - uy * t;
    const dz = pz - uz * t;
    return Math.sqrt(dx * dx + dy * dy + dz * dz) - (ra + (rb - ra) * t);
  };
};

/** A half space: what lies behind the plane that goes through `p` and faces `n`. */
export const half = (p: Vec3, n: Vec3): Field => {
  const l = Math.hypot(...n);
  const [a, b, c] = [n[0] / l, n[1] / l, n[2] / l];
  const d = a * p[0] + b * p[1] + c * p[2];
  return (x, y, z) => a * x + b * y + c * z - d;
};

/** A flat plate in the plane of symmetry: a polygon in (x, y), `t` thick on each side. */
export const plateShape = (outline: Array<[number, number]>, t: number): Field => {
  const n = outline.length;
  return (x, y, z) => {
    let d = Infinity;
    let inside = false;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const [xi, yi] = outline[i];
      const [xj, yj] = outline[j];
      const [ex, ey, wx, wy] = [xj - xi, yj - yi, x - xi, y - yi];
      const k = Math.min(1, Math.max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
      d = Math.min(d, Math.hypot(wx - ex * k, wy - ey * k));
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    const [a, b] = [inside ? -d : d, Math.abs(z) - t];
    return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0));
  };
};

/** Two values melted over a width `k`. */
export function smin(a: number, b: number, k: number) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - (h * h * k) / 4;
}

/** Shapes melted together over a width `k`; 0 keeps the crease. */
export const melt =
  (k: number, ...fields: Field[]): Field =>
  (x, y, z) => {
    let d = fields[0](x, y, z);
    for (let i = 1; i < fields.length; i++) {
      const e = fields[i](x, y, z);
      d = k > 0 ? smin(d, e, k) : Math.min(d, e);
    }
    return d;
  };

export const grow =
  (f: Field, by: number): Field =>
  (x, y, z) =>
    f(x, y, z) - by;
export const outside =
  (f: Field): Field =>
  (x, y, z) =>
    -f(x, y, z);
export const both =
  (...fields: Field[]): Field =>
  (x, y, z) => {
    let d = -Infinity;
    for (const f of fields) d = Math.max(d, f(x, y, z));
    return d;
  };

const E = 6e-4;
export function gradient(f: Field, p: Vec3): Vec3 {
  const [x, y, z] = p;
  return [
    (f(x + E, y, z) - f(x - E, y, z)) / (2 * E),
    (f(x, y + E, z) - f(x, y - E, z)) / (2 * E),
    (f(x, y, z + E) - f(x, y, z - E)) / (2 * E),
  ];
}

/** Brings a point onto a surface, or onto the edge where several surfaces meet, by the shortest way. */
export function project(p: Vec3, fields: Field[], rounds = 6): Vec3 {
  let [x, y, z] = p;
  for (let r = 0; r < rounds; r++) {
    // One surface after the other (Kaczmarz) is enough close to the edge.
    let worst = 0;
    for (const f of fields) {
      const v = f(x, y, z);
      if (Math.abs(v) < 2e-5) continue;
      worst = Math.max(worst, Math.abs(v));
      const gx = (f(x + E, y, z) - v) / E;
      const gy = (f(x, y + E, z) - v) / E;
      const gz = (f(x, y, z + E) - v) / E;
      const k = v / Math.max(gx * gx + gy * gy + gz * gz, 0.05);
      x -= k * gx;
      y -= k * gy;
      z -= k * gz;
    }
    if (worst < 6e-5) break;
  }
  return [x, y, z];
}

export function normalOf(f: Field, p: Vec3): Vec3 {
  const g = gradient(f, p);
  const l = Math.hypot(...g) || 1;
  return [g[0] / l, g[1] / l, g[2] / l];
}

/** A line through points, brought onto the surfaces, then lifted a little off the first one. */
export function surfaceLine(points: Vec3[], fields: Field[], lift = 0.003, samples = 48): Vec3[] {
  const spans = points.length - 1;
  return Array.from({ length: samples + 1 }, (_, i) => {
    const f = (i / samples) * spans;
    const k = Math.min(spans - 1, Math.floor(f));
    const t = f - k;
    const at = (n: number) => points[Math.min(spans, Math.max(0, n))];
    const [a, b, c, d] = [at(k - 1), at(k), at(k + 1), at(k + 2)];
    const spline = (m: 0 | 1 | 2) =>
      0.5 *
      (2 * b[m] +
        (c[m] - a[m]) * t +
        (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t +
        (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t);
    const q = project([spline(0), spline(1), spline(2)], fields, 10);
    const n = normalOf(fields[0], q);
    return [q[0] + n[0] * lift, q[1] + n[1] * lift, q[2] + n[2] * lift];
  });
}

/* -------------------------------------------------------------------------- */
/*  Meshing                                                                    */
/* -------------------------------------------------------------------------- */

/** A face of a piece: the surface it follows, and what it is made of (read by the material). */
export interface Face {
  field: Field;
  kind: number;
}

export interface SolidPiece {
  /** Positions, normals, and the `kind` of each face. */
  geometry: BufferGeometry;
  /** The faces of the first kind alone (the skin): what the ink outline is drawn from. */
  hull: BufferGeometry;
  /** Edges between two kinds of faces, as segments. */
  edges: Vec3[][];
}

/**
 * Meshes what lies inside every face (naive surface nets). Corners stay sharp:
 * a vertex near an edge is brought onto that edge, and each face has its own
 * normals there.
 */
export function meshSolid(faces: Face[], box: [Vec3, Vec3], step: number): SolidPiece {
  const lo = box[0].map((v) => Math.floor(v / step) - 1) as Vec3;
  const hi = box[1].map((v) => Math.ceil(v / step) + 1) as Vec3;
  // Whole blocks of 4 cells, skipped at once when the surface is far.
  const B = 4;
  const n = [0, 1, 2].map((a) => Math.ceil((hi[a] - lo[a]) / B) * B + 1);
  const [nx, ny] = n;
  const id = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const values = new Float32Array(n[0] * n[1] * n[2]).fill(NaN);
  const at = (i: number, j: number, k: number): Vec3 => [(lo[0] + i) * step, (lo[1] + j) * step, (lo[2] + k) * step];
  /** Far outside one face is outside: no need to ask the others. */
  const value = (x: number, y: number, z: number, enough: number) => {
    let d = -Infinity;
    for (let i = 0; i < faces.length; i++) {
      const v = faces[i].field(x, y, z);
      if (v > d) d = v;
      if (d > enough) break;
    }
    return d;
  };
  const reach = B * step * 0.87 * 1.3;
  const cells: Array<[number, number, number]> = [];
  for (let k = 0; k + B < n[2]; k += B)
    for (let j = 0; j + B < n[1]; j += B)
      for (let i = 0; i + B < n[0]; i += B) {
        const [x, y, z] = at(i, j, k);
        const m = (B / 2) * step;
        if (Math.abs(value(x + m, y + m, z + m, reach)) > reach) continue;
        for (let c2 = 0; c2 <= B; c2++)
          for (let b2 = 0; b2 <= B; b2++)
            for (let a2 = 0; a2 <= B; a2++) {
              const q = id(i + a2, j + b2, k + c2);
              if (Number.isNaN(values[q])) values[q] = value(x + a2 * step, y + b2 * step, z + c2 * step, 2 * step);
            }
        for (let c2 = 0; c2 < B; c2++)
          for (let b2 = 0; b2 < B; b2++) for (let a2 = 0; a2 < B; a2++) cells.push([i + a2, j + b2, k + c2]);
      }

  // Where the surface crosses an edge of the grid, and which face it belongs to.
  const crossings = new Map<number, { p: Vec3; face: number }>();
  const strides = [1, nx, nx * ny];
  const crossing = (i: number, j: number, k: number, axis: number) => {
    const q = id(i, j, k);
    const [va, vb] = [values[q], values[q + strides[axis]]];
    if (va < 0 === vb < 0) return undefined;
    const known = crossings.get(q * 3 + axis);
    if (known) return known;
    const p = at(i, j, k);
    const from = p[axis];
    let face = 0;
    let [t0, t1, v0, v1] = [0, 1, va, vb];
    for (let r = 0; r < 3; r++) {
      const t = t0 + ((t1 - t0) * v0) / (v0 - v1);
      p[axis] = from + step * t;
      let v = -Infinity;
      for (let f = 0; f < faces.length; f++) {
        const w = faces[f].field(p[0], p[1], p[2]);
        if (w > v + 1e-7) [v, face] = [w, f];
      }
      if (Math.abs(v) < 1e-4) break;
      if (v < 0 === v0 < 0) [t0, v0] = [t, v];
      else [t1, v1] = [t, v];
    }
    const found = { p, face };
    crossings.set(q * 3 + axis, found);
    return found;
  };

  interface Corner {
    p: Vec3;
    /** One vertex of the mesh per face that meets here. */
    of: Map<number, number>;
  }
  const corners = new Map<number, Corner>();
  const [positions, normals, kinds]: number[][] = [[], [], []];
  for (const [i, j, k] of cells) {
    // Most cells are all inside or all outside.
    const q = id(i, j, k);
    const first = values[q] < 0;
    if (
      first === values[q + 1] < 0 &&
      first === values[q + strides[1]] < 0 &&
      first === values[q + strides[1] + 1] < 0 &&
      first === values[q + strides[2]] < 0 &&
      first === values[q + strides[2] + 1] < 0 &&
      first === values[q + strides[2] + strides[1]] < 0 &&
      first === values[q + strides[2] + strides[1] + 1] < 0
    )
      continue;
    const found: Array<{ p: Vec3; face: number }> = [];
    for (let s = 0; s < 4; s++) {
      const [a, b] = [s & 1, s >> 1];
      for (const c of [crossing(i, j + a, k + b, 0), crossing(i + b, j, k + a, 1), crossing(i + a, j + b, k, 2)])
        if (c) found.push(c);
    }
    if (!found.length) continue;
    const mean: Vec3 = [0, 0, 0];
    for (const c of found) for (let a = 0; a < 3; a++) mean[a] += c.p[a] / found.length;
    const active = [...new Set(found.map((c) => c.face))].slice(0, 3);
    let p = project(
      mean,
      active.map((f) => faces[f].field),
      active.length > 1 ? 8 : 3,
    );
    const centre = at(i + 0.5, j + 0.5, k + 0.5);
    const off = (v: Vec3) => Math.max(...[0, 1, 2].map((a) => Math.abs(v[a] - centre[a]))) / step;
    if (active.length === 1) {
      // An edge may cross this cell unseen, with the piece next door on its other side: go to it as well.
      for (let f = 0; f < faces.length; f++) {
        if (f === active[0] || Math.abs(faces[f].field(...p)) > step) continue;
        const edge = project(p, [faces[active[0]].field, faces[f].field], 8);
        if (off(edge) > 0.52 || value(...edge, step) > step * 0.05) continue;
        p = edge;
        break;
      }
    } else if (off(p) > 1.4) p = mean; // Two surfaces that graze each other can send the point far.
    corners.set(q, { p, of: new Map() });
  }

  const vertex = (corner: Corner, face: number) => {
    const known = corner.of.get(face);
    if (known !== undefined) return known;
    const index = positions.length / 3;
    const m = normalOf(faces[face].field, corner.p);
    positions.push(...corner.p);
    normals.push(...m);
    kinds.push(faces[face].kind);
    corner.of.set(face, index);
    return index;
  };
  const indices: number[] = [];
  const skin: number[] = [];
  const sides = new Map<string, number>();
  const edges: Array<{ line: Vec3[]; of: number }> = [];
  for (const [key, { face }] of crossings) {
    const axis = key % 3;
    const q = (key - axis) / 3;
    const [u, v] = [(axis + 1) % 3, (axis + 2) % 3];
    const ids = [q - strides[u] - strides[v], q - strides[v], q, q - strides[u]];
    const around = ids.map((c) => corners.get(c));
    if (around.some((c) => !c)) continue;
    const ring = around as Corner[];
    const quad = ring.map((c) => vertex(c, face));
    // The surface faces the way the field grows.
    const up = values[q] < 0;
    const order = up ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2];
    // Split along the shorter diagonal: long slivers catch the light.
    const span = (a: number, b: number) =>
      Math.hypot(ring[a].p[0] - ring[b].p[0], ring[a].p[1] - ring[b].p[1], ring[a].p[2] - ring[b].p[2]);
    const turn = span(1, 3) < span(0, 2) ? 1 : 0;
    const triangles = order.map((o) => quad[(o + turn) % 4]);
    indices.push(...triangles);
    if (faces[face].kind === faces[0].kind) skin.push(...triangles);
    for (let s = 0; s < 4; s++) {
      const [a, b] = [ring[s], ring[(s + 1) % 4]];
      const [ia, ib] = [ids[s], ids[(s + 1) % 4]];
      const name = ia < ib ? `${ia}:${ib}` : `${ib}:${ia}`;
      const kind = faces[face].kind;
      const other = sides.get(name);
      if (other === undefined) sides.set(name, kind);
      else if (other !== kind) edges.push({ line: [a.p, b.p], of: quad[s] });
    }
  }

  // Crumbs cut loose from the piece (a sliver between two cuts) are swept off.
  const root = Array.from({ length: positions.length / 3 }, (_, i) => i);
  const find = (i: number) => {
    while (root[i] !== i) i = root[i] = root[root[i]];
    return i;
  };
  for (const { of } of corners.values()) {
    const [first, ...others] = of.values();
    for (const o of others) root[find(o)] = find(first);
  }
  for (let i = 0; i < indices.length; i += 3) {
    root[find(indices[i + 1])] = find(indices[i]);
    root[find(indices[i + 2])] = find(indices[i]);
  }
  const weight = new Map<number, number>();
  for (let i = 0; i < indices.length; i += 3) weight.set(find(indices[i]), (weight.get(find(indices[i])) ?? 0) + 3);
  const kept = (list: number[]) => list.filter((_, i) => weight.get(find(list[i - (i % 3)]))! > indices.length * 0.04);

  const attribute = (values: number[], size: number) => new Float32BufferAttribute(values, size);
  const [position, normal] = [attribute(positions, 3), attribute(normals, 3)];
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", position);
  geometry.setAttribute("normal", normal);
  geometry.setAttribute("kind", attribute(kinds, 1));
  geometry.setIndex(kept(indices));
  const hull = new BufferGeometry();
  hull.setAttribute("position", position);
  hull.setAttribute("normal", normal);
  hull.setIndex(kept(skin));
  return {
    geometry,
    hull,
    edges: edges.filter((e) => weight.get(find(e.of))! > indices.length * 0.04).map((e) => e.line),
  };
}

/** The same piece on the other side of the plane of symmetry (z = 0). */
export function mirrored({ geometry, hull, edges }: SolidPiece): SolidPiece {
  const flip = (g: BufferGeometry) => {
    const out = g.clone();
    out.scale(1, 1, -1);
    const index = out.getIndex()!;
    for (let i = 0; i < index.count; i += 3) {
      const a = index.getX(i);
      index.setX(i, index.getX(i + 1));
      index.setX(i + 1, a);
    }
    return out;
  };
  return {
    geometry: flip(geometry),
    hull: flip(hull),
    edges: edges.map((l) => l.map((p): Vec3 => [p[0], p[1], -p[2]])),
  };
}
