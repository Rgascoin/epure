import { BufferGeometry, Float32BufferAttribute, Matrix4, Shape, ShapeGeometry, Vector2, Vector3 } from "three";
import { curve, type Body, type Knots, type MedianFin, type PairedFin, type Side, type Vec3 } from "./body";

/**
 * Turns a fish body (lib/fish/body.ts) into pieces a knife can separate:
 * skin patches, the flesh faces a cut reveals, fins, bones and cut lines.
 * Everything is generated from the species' numbers; there is no model file.
 */

interface GridVertex {
  p: Vec3;
  n: Vec3;
  uv: [number, number];
}

/** A regular grid of quads; triangles are wound so that they face along the vertex normals. */
function grid(nu: number, ns: number, at: (a: number, b: number) => GridVertex): BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  for (let j = 0; j <= ns; j++) {
    for (let i = 0; i <= nu; i++) {
      const v = at(i / nu, j / ns);
      positions.push(...v.p);
      normals.push(...v.n);
      uvs.push(...v.uv);
    }
  }
  const row = nu + 1;
  // Winding: compare the face normal of a quad in the middle with its vertex normal.
  const a0 = Math.floor(ns / 2) * row + Math.floor(nu / 2);
  const P = (k: number) => new Vector3(positions[3 * k], positions[3 * k + 1], positions[3 * k + 2]);
  const face = P(a0 + 1)
    .sub(P(a0))
    .cross(P(a0 + row + 1).sub(P(a0)));
  const flip = face.dot(new Vector3(normals[3 * a0], normals[3 * a0 + 1], normals[3 * a0 + 2])) < 0;
  const indices: number[] = [];
  for (let j = 0; j < ns; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * row + i;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      if (flip) indices.push(a, d, b, a, c, d);
      else indices.push(a, b, d, a, d, c);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  return g;
}

type Along = (s: number) => number;
/** A stretch between the dorsal ridge (0) and the ventral one (1); the whole flank by default. */
type Band = readonly [number, number];
const within = (band: Band | undefined, b: number) => (band ? band[0] + (band[1] - band[0]) * b : b);

/** A patch of skin on one flank, between two positions along the body (each may vary from back to belly). */
export function skinPatch(
  body: Body,
  o: { side: Side; from: Along; to: Along; nu: number; ns: number; ease?: number; band?: Band },
): BufferGeometry {
  return grid(o.nu, o.ns, (a, b) => {
    const s = within(o.band, b);
    const u0 = o.from(s);
    const u = u0 + (o.to(s) - u0) * Math.pow(a, o.ease ?? 1);
    const th = body.theta(o.side, s);
    return { p: body.point(u, th), n: body.normal(u, th), uv: [u, s] };
  });
}

/** The same patch flattened onto the median plane: the flesh a fillet leaves behind, or its own inner side. */
export function medianFace(
  body: Body,
  o: { from: Along; to: Along; nu: number; ns: number; facing: Side; z?: number; band?: Band },
): BufferGeometry {
  return grid(o.nu, o.ns, (a, b) => {
    const s = within(o.band, b);
    const u0 = o.from(s);
    const u = u0 + (o.to(s) - u0) * a;
    return { p: [body.x(u), body.yAt(u, s), o.z ?? 0], n: [0, 0, o.facing], uv: [u, s] };
  });
}

/** The slice a cut across the body exposes (la tranche), from the skin to the median plane. */
export function cutFace(
  body: Body,
  o: { side: Side; at: Along; ns: number; facing: 1 | -1; band?: Band },
): BufferGeometry {
  return grid(4, o.ns, (a, b) => {
    const s = within(o.band, b);
    const u = o.at(s);
    const p = body.point(u, body.theta(o.side, s));
    return { p: [p[0], p[1], p[2] * (1 - a)], n: [o.facing, 0, 0], uv: [u, s] };
  });
}

/** The slice a cut along the fillet exposes (when its ventral edge is trimmed off), from the skin to the median plane. */
export function edgeFace(
  body: Body,
  o: { side: Side; at: number; from: Along; to: Along; nu: number; z?: number },
): BufferGeometry {
  const th = body.theta(o.side, o.at);
  const u0 = o.from(o.at);
  const u1 = o.to(o.at);
  return grid(o.nu, 3, (a, b) => {
    const u = u0 + (u1 - u0) * a;
    const p = body.point(u, th);
    return { p: [p[0], p[1], p[2] + ((o.z ?? 0) - p[2]) * b], n: [0, -1, 0], uv: [u, o.at] };
  });
}

/* -------------------------------------------------------------------------- */
/*  Lines                                                                      */
/* -------------------------------------------------------------------------- */

/** Polylines flattened into the segment pairs LineSegmentsGeometry expects. */
export function segments(lines: Vec3[][]): number[] {
  const out: number[] = [];
  for (const line of lines) {
    for (let i = 0; i < line.length - 1; i++) out.push(...line[i], ...line[i + 1]);
  }
  return out;
}

/** A smooth line through (u, y) points, laid on the skin of one flank. */
export function skinLine(body: Body, knots: Knots, side: Side, samples = 24, lift = 0.0018): Vec3[] {
  const us = curve(knots.map((k, i) => [i, k[0]] as const));
  const ys = curve(knots.map((k, i) => [i, k[1]] as const));
  const last = knots.length - 1;
  const out: Vec3[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * last;
    out.push(body.onSkin(us(t), ys(t), side, lift));
  }
  return out;
}

/** A circle drawn on the skin (the eye). */
export function skinCircle(body: Body, u: number, y: number, r: number, side: Side, lift = 0.0026): Vec3[] {
  const out: Vec3[] = [];
  for (let i = 0; i <= 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    out.push(body.onSkin(u + r * Math.cos(a), y + r * Math.sin(a), side, lift));
  }
  return out;
}

/** The oblique cut behind the head, from the nape to the belly. */
export function headCutPath(body: Body, side: Side, lift = 0.0024, samples = 40): Vec3[] {
  const { headCut } = body.species.fillet;
  const out: Vec3[] = [];
  for (let i = 0; i <= samples; i++) {
    const s = 0.02 + (0.98 * i) / samples;
    const u = headCut(s);
    const th = body.theta(side, s);
    const p = body.point(u, th);
    const n = body.normal(u, th);
    out.push([p[0] + n[0] * lift, p[1] + n[1] * lift, p[2] + n[2] * lift]);
  }
  return out;
}

/** The cut along the back, flush with the dorsal fins, from the nape to the caudal peduncle. */
export function backCutPath(body: Body, side: Side, lift = 0.0024, samples = 64): Vec3[] {
  const { headCut, tail } = body.species.fillet;
  const s = 0.045;
  const th = body.theta(side, s);
  const u0 = headCut(s);
  const out: Vec3[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = u0 + ((tail - u0) * i) / samples;
    const p = body.point(u, th);
    const n = body.normal(u, th);
    out.push([p[0] + n[0] * lift, p[1] + n[1] * lift, p[2] + n[2] * lift]);
  }
  return out;
}

/** The contour of a trimmed fillet's flesh, drawn once it has left its skin. */
export function fleshContour(body: Body, side: Side, split: number, samples = 40): Vec3[] {
  const { headCut, tail } = body.species.fillet;
  const z = -side * 0.0022;
  const out: Vec3[] = [];
  const at = (u: number, s: number) => out.push([body.x(u), body.yAt(u, s), z]);
  for (let i = 0; i <= samples; i++) at(headCut(0) + ((tail - headCut(0)) * i) / samples, 0);
  for (let i = 1; i <= 8; i++) at(tail, (split * i) / 8);
  for (let i = 1; i <= samples; i++) at(tail + ((headCut(split) - tail) * i) / samples, split);
  for (let i = 1; i <= 12; i++) at(headCut(split * (1 - i / 12)), split * (1 - i / 12));
  return out;
}

/** Where the ventral edge is trimmed off a fillet (parer), drawn on its flesh side from the tail to the head. */
export function trimPath(body: Body, side: Side, split: number, samples = 48): Vec3[] {
  const { headCut, tail } = body.species.fillet;
  const u0 = headCut(split);
  const out: Vec3[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = tail + ((u0 - tail) * i) / samples;
    out.push([body.x(u), body.yAt(u, split), -side * 0.0026]);
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/*  Fins                                                                       */
/* -------------------------------------------------------------------------- */

export interface Fin {
  geometry: BufferGeometry;
  outline: Vec3[];
  rays: Vec3[][];
}

function shapeOf(points: Array<[number, number]>): ShapeGeometry {
  return new ShapeGeometry(new Shape(points.map((p) => new Vector2(p[0], p[1]))));
}

/** A dorsal or anal fin: rays rising from the body, a membrane between their tips. */
export function medianFin(body: Body, fin: MedianFin): Fin {
  const dir = fin.edge === "dorsal" ? 1 : -1;
  const edge = (u: number) => (fin.edge === "dorsal" ? body.top(u) : body.bottom(u)) - dir * 0.006;
  const n = fin.rays.length;
  const bases: Array<[number, number]> = [];
  const tips: Array<[number, number]> = [];
  for (let k = 0; k < n; k++) {
    const u = fin.from + ((fin.to - fin.from) * k) / (n - 1);
    const h = fin.rays[k];
    bases.push([body.x(u), edge(u)]);
    tips.push([body.x(u) + fin.lean * h, edge(u) + dir * (h + 0.006)]);
  }
  const outline: Array<[number, number]> = [[body.x(fin.from - 0.006), edge(fin.from - 0.006)]];
  for (let k = 0; k < n; k++) {
    outline.push(tips[k]);
    if (fin.spiny && k < n - 1) {
      // The membrane sags between two spines.
      const sag = 0.16 * ((fin.rays[k] + fin.rays[k + 1]) / 2);
      outline.push([(tips[k][0] + tips[k + 1][0]) / 2 - 0.2 * sag, (tips[k][1] + tips[k + 1][1]) / 2 - dir * sag]);
    }
  }
  const endU = fin.to + 0.014;
  outline.push([body.x(endU), edge(endU)]);
  const polygon = [...outline];
  for (let i = 1; i < 8; i++) {
    const u = endU + ((fin.from - 0.006 - endU) * i) / 8;
    polygon.push([body.x(u), edge(u)]);
  }
  return {
    geometry: shapeOf(polygon),
    outline: outline.map((p) => [p[0], p[1], 0] as Vec3),
    rays: (fin.adipose ? [] : bases).map((b, k) => [
      [b[0], b[1], 0],
      [tips[k][0], tips[k][1], 0],
    ]),
  };
}

const quad = (a: [number, number], c: [number, number], b: [number, number], t: number): [number, number] => [
  (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];

/** The tail fin (caudale), slightly forked. */
export function caudalFin(body: Body): Fin {
  const c = body.species.fins.caudal;
  const rootU = 0.955;
  const end = body.x(1);
  const r1: [number, number] = [body.x(rootU), body.top(rootU) - 0.004];
  const r2: [number, number] = [body.x(rootU), body.bottom(rootU) + 0.004];
  const t1: [number, number] = [end + c.length, c.spread];
  const t2: [number, number] = [end + c.length, -c.spread];
  const notch: [number, number] = [end + c.length - c.fork, 0];
  const upper = (t: number) => quad(r1, [end + c.length * 0.45, c.spread * 0.78], t1, t);
  const trailUp = (t: number) => quad(t1, [end + c.length - c.fork * 0.55, c.spread * 0.42], notch, t);
  const trailDown = (t: number) => quad(notch, [end + c.length - c.fork * 0.55, -c.spread * 0.42], t2, t);
  const lower = (t: number) => quad(t2, [end + c.length * 0.45, -c.spread * 0.78], r2, t);
  const outline: Array<[number, number]> = [];
  for (const part of [upper, trailUp, trailDown, lower]) {
    for (let i = 0; i < 10; i++) outline.push(part(i / 10));
  }
  outline.push(r2);
  const rays: Vec3[][] = [];
  const count = 15;
  for (let k = 0; k < count; k++) {
    const t = k / (count - 1);
    const tip = t < 0.5 ? trailUp(0.06 + t * 2 * 0.94) : trailDown((t - 0.5) * 2 * 0.94);
    const baseY = (body.top(0.985) - 0.006) * (1 - 2 * t);
    rays.push([
      [body.x(0.985), baseY, 0],
      [tip[0], tip[1], 0],
    ]);
  }
  return { geometry: shapeOf(outline), outline: outline.map((p) => [p[0], p[1], 0] as Vec3), rays };
}

/** A pectoral or pelvic fin, standing slightly off one flank. */
export function pairedFin(body: Body, fin: PairedFin, side: Side): Fin {
  const L = fin.length;
  const w = fin.width;
  const flat: Array<[number, number]> = [
    [0, -0.16 * w],
    [0.4 * L, -0.5 * w],
    [0.8 * L, -0.5 * w],
    [0.96 * L, -0.26 * w],
    [L, 0.02 * w],
    [0.93 * L, 0.3 * w],
    [0.6 * L, 0.44 * w],
    [0.25 * L, 0.34 * w],
    [0, 0.16 * w],
  ];
  const origin = new Vector3(...body.onSkin(fin.u, fin.y, side, 0.003));
  const along = new Vector3(Math.cos(fin.droop), -Math.sin(fin.droop), side * Math.sin(fin.flare)).normalize();
  const across = new Vector3(Math.sin(fin.droop), Math.cos(fin.droop), 0);
  across.addScaledVector(along, -across.dot(along)).normalize();
  const matrix = new Matrix4().makeBasis(along, across, new Vector3().crossVectors(along, across)).setPosition(origin);
  const to3 = (p: [number, number]): Vec3 => {
    const v = new Vector3(p[0], p[1], 0).applyMatrix4(matrix);
    return [v.x, v.y, v.z];
  };
  const geometry = shapeOf(flat);
  geometry.applyMatrix4(matrix);
  const rays: Vec3[][] = [];
  for (let k = 0; k < fin.rays; k++) {
    const t = k / (fin.rays - 1);
    const a = -0.46 + t * 0.84;
    rays.push([to3([0.16 * L, a * 0.36 * w]), to3([L * (0.84 + 0.12 * Math.sin(t * Math.PI)), a * w * 0.92])]);
  }
  return { geometry, outline: [...flat, flat[0]].map(to3), rays };
}

/* -------------------------------------------------------------------------- */
/*  Bones                                                                      */
/* -------------------------------------------------------------------------- */

export interface Skeleton {
  /** The backbone (arête centrale). */
  spine: Vec3[][];
  /** Neural and haemal spines, ribs, fin supports. */
  bones: Vec3[][];
  /** The outline of the abdominal cavity. */
  cavity: Vec3[];
  /** Intramuscular bones of one fillet, and the dots they leave on its flesh side, from the tail to the head. */
  pinBones: (side: Side) => { bones: Vec3[][]; dots: Vec3[][] };
}

export function skeleton(body: Body): Skeleton {
  const sp = body.species;
  /** Bones sit just off the median plane, on the side they are looked at from. */
  const z = -0.001;
  const count = sp.vertebrae;
  const us = Array.from({ length: count }, (_, k) => sp.spineFrom + ((0.988 - sp.spineFrom) * k) / (count - 1));

  const backbone: Vec3[] = [];
  for (let i = 0; i <= 60; i++) {
    const u = sp.spineFrom + ((0.992 - sp.spineFrom) * i) / 60;
    backbone.push([body.x(u), body.spineY(u), z]);
  }
  const skull: Vec3[] = [
    [body.x(sp.spineFrom), body.spineY(sp.spineFrom), z],
    [body.x(0.12), 0.036, z],
    [body.x(0.05), 0.02, z],
    [body.x(0.012), 0.002, z],
  ];
  const jaw: Vec3[] = [
    [body.x(0.012), -0.006, z],
    [body.x(0.08), -0.03, z],
    [body.x(0.15), -0.04, z],
  ];

  // The skull is only hinted at: two lines that carry the backbone to the snout.
  const bones: Vec3[][] = [skull, jaw];
  for (const u of us) {
    const x = body.x(u);
    const y = body.spineY(u);
    bones.push([
      [x, y - 0.007, z],
      [x, y + 0.007, z],
    ]);
    const tipU = Math.min(0.995, u + 0.034);
    const up = body.top(tipU) - y;
    bones.push([
      [x, y, z],
      [x + 0.01, y + 0.42 * up, z],
      [body.x(tipU), y + 0.76 * up, z],
    ]);
    if (u >= sp.cavity.from && u <= sp.cavity.to) {
      // Ribs (côtes, les arêtes ventrales) wrap the abdominal cavity on both flanks.
      const k = (u - sp.cavity.from) / (sp.cavity.to - sp.cavity.from);
      const reach = 0.84 * (1 - 0.42 * k * k);
      for (const side of [1, -1] as const) {
        const rib: Vec3[] = [];
        for (let i = 0; i <= 7; i++) {
          const t = i / 7;
          const ru = u + 0.05 * t;
          const ry = y - t * reach * (y - body.bottom(ru));
          // They leave the backbone, then follow the wall of the cavity, well inside the skin.
          const wall = Math.abs(body.onSkin(ru, ry, side)[2]);
          rib.push([body.x(ru), ry, side * 0.74 * wall * Math.sin(Math.min(1, t * 2.4) * (Math.PI / 2)) + z]);
        }
        bones.push(rib);
      }
    } else if (u > sp.cavity.to) {
      const down = y - body.bottom(tipU);
      bones.push([
        [x, y, z],
        [x + 0.01, y - 0.42 * down, z],
        [body.x(tipU), y - 0.76 * down, z],
      ]);
    }
  }
  // Fin supports (ptérygophores) under each ray of the median fins.
  for (const fin of [...sp.fins.dorsal, ...sp.fins.anal]) {
    if (fin.adipose) continue;
    const dir = fin.edge === "dorsal" ? 1 : -1;
    const n = fin.rays.length;
    for (let k = 0; k < n; k++) {
      const u = fin.from + ((fin.to - fin.from) * k) / (n - 1);
      const edge = (fin.edge === "dorsal" ? body.top(u) : body.bottom(u)) - dir * 0.008;
      bones.push([
        [body.x(u), edge, z],
        [body.x(u) - 0.012, edge - dir * 0.03, z],
      ]);
    }
  }

  const cavity: Vec3[] = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    cavity.push([body.x(sp.cavity.x) + sp.cavity.rx * Math.cos(a), sp.cavity.y + sp.cavity.ry * Math.sin(a), z]);
  }

  const pinBones = (side: Side) => {
    // Tail first: drawing fewer of them removes the bones from the head, as the pliers do.
    const inFillet = us.filter((u) => u >= sp.pinBones.from && u <= sp.pinBones.to).reverse();
    return {
      bones: inFillet.map((u): Vec3[] => [
        [body.x(u), body.spineY(u) + 0.004, side * 0.004],
        [body.x(u) + 0.018, body.spineY(u) + 0.012, side * 0.55 * body.width(u)],
      ]),
      // On the flesh side of the fillet, each bone shows as a point.
      dots: inFillet.map((u): Vec3[] => [
        [body.x(u) + 0.002, body.spineY(u) + 0.004, -side * 0.002],
        [body.x(u) + 0.0045, body.spineY(u) + 0.0052, -side * 0.002],
      ]),
    };
  };

  return { spine: [backbone], bones, cavity, pinBones };
}
