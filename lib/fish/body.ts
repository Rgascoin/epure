/**
 * The body of a fish as a parametric surface, with no 3D library involved:
 * this file is plain maths, shared by the 3D stage and (later) by anything
 * that needs to place a label or draw a 2D plate.
 *
 * Conventions, in « fish space »:
 * - x runs from the snout (negative) to the tail (positive);
 * - y is up: the back (dos) is +y, the belly (ventre) −y;
 * - z is across: the two flanks are z > 0 and z < 0.
 * - `u` is the position along the standard length: 0 at the tip of the
 *   snout, 1 at the end of the caudal peduncle (the tail fin comes after).
 * - `s` goes around one flank: 0 on the dorsal ridge, 1 on the ventral ridge.
 */

export type Knots = ReadonlyArray<readonly [number, number]>;
export type Vec3 = [number, number, number];
/** +1 or −1: which flank, by the sign of z. */
export type Side = 1 | -1;

/** Monotone cubic interpolation (Fritsch–Carlson): smooth, and it never overshoots its knots. */
export function curve(knots: Knots): (t: number) => number {
  const n = knots.length;
  const xs = knots.map((k) => k[0]);
  const ys = knots.map((k) => k[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) d[i] = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]);
  const m: number[] = new Array<number>(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const sq = a * a + b * b;
    if (sq > 9) {
      const t = 3 / Math.sqrt(sq);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * m[i + 1]
    );
  };
}

/** A fin drawn in the median plane: its base runs along the back or the belly. */
export interface MedianFin {
  /** Where the base starts and ends, along the standard length. */
  from: number;
  to: number;
  edge: "dorsal" | "ventral";
  /** Height of each ray, front to back, as a share of the standard length. */
  rays: number[];
  /** How far the tips lean towards the tail, as a share of their height. */
  lean: number;
  /** Spiny fins have a scalloped membrane between hard rays. */
  spiny?: boolean;
  /** The adipose fin of the salmon: a flap of flesh, with neither rays nor bones. */
  adipose?: boolean;
}

/** A paired fin (pectoral, pelvic), attached to each flank. */
export interface PairedFin {
  u: number;
  /** Height of the attachment on the flank. */
  y: number;
  length: number;
  width: number;
  /** Direction it points to, in the (x, y) plane, in radians below the horizontal. */
  droop: number;
  /** How far it stands off the body, in radians. */
  flare: number;
  rays: number;
}

/** Colours that change with the theme of the plate. */
export interface LookColours {
  flesh: string;
  back: string;
  flank: string;
  /** Warm glint on the gill cover. */
  sheen: string;
  fin: string;
}

/** The coat of a species (la robe), and its flesh. */
export interface Look {
  light: LookColours;
  dark: LookColours;
  belly: string;
  iris: string;
  /** The inner side of the skin, once the flesh is off. */
  inner: string;
  /** Lines between the leaves of flesh, and the darker muscle that runs under the skin. */
  seam: string;
  darkFlesh: string;
  /** What is drawn on the skin: a few round spots above the lateral line, or marbling and speckles. */
  marks?: { kind: "spots" | "mottle"; colour: string };
  /** Colour of the lateral line, when it is lighter than the skin. */
  lateral?: string;
}

export interface Species {
  slug: string;
  name: string;
  latin: string;
  look: Look;
  /** Offset that centres the whole fish (tail fin included) on x = 0. */
  x0: number;
  /** Profiles along the standard length, as shares of that length. */
  top: Knots;
  bottom: Knots;
  halfWidth: Knots;
  /** Height of the backbone (arête centrale) along the body. */
  spine: Knots;
  /** Number of vertebrae drawn, and where the backbone starts behind the skull. */
  vertebrae: number;
  spineFrom: number;
  /** The abdominal cavity: ribs in front of `to`, haemal spines behind. */
  cavity: { from: number; to: number; x: number; y: number; rx: number; ry: number };
  /** Intramuscular bones (pin bones) stay in the fillet, over this stretch. */
  pinBones: { from: number; to: number };
  fins: {
    dorsal: MedianFin[];
    anal: MedianFin[];
    caudal: { length: number; spread: number; fork: number };
    pectoral: PairedFin;
    pelvic: PairedFin;
  };
  head: {
    eye: { u: number; y: number; r: number };
    /** Polylines on the flank, as (u, y) pairs. */
    mouth: Knots;
    opercle: Knots;
    preopercle: Knots;
    /** A barbel under the chin (barbillon), as (u, y) pairs in the median plane. */
    barbel?: Knots;
  };
  lateralLine: Knots;
  /** Where the scales start, and how many columns and rows of them are drawn. */
  scales: { from: number; columns: number; rows: number };
  /** The fillet: an oblique cut behind the head (u for each s), and where it ends. */
  fillet: { headCut: (s: number) => number; tail: number };
}

export interface Body {
  species: Species;
  x: (u: number) => number;
  top: (u: number) => number;
  bottom: (u: number) => number;
  width: (u: number) => number;
  spineY: (u: number) => number;
  /** Angle around the body for a flank and a position between back (0) and belly (1). */
  theta: (side: Side, s: number) => number;
  /** Height on the flank for a position between back (0) and belly (1). */
  yAt: (u: number, s: number) => number;
  /** Inverse of `yAt`. */
  sAt: (u: number, y: number) => number;
  point: (u: number, theta: number) => Vec3;
  normal: (u: number, theta: number) => Vec3;
  /** A point on the skin of one flank, at a given height, lifted off the surface by `lift`. */
  onSkin: (u: number, y: number, side: Side, lift?: number) => Vec3;
}

export function createBody(species: Species): Body {
  const top = curve(species.top);
  const bottom = curve(species.bottom);
  const width = curve(species.halfWidth);
  const spineY = curve(species.spine);
  const x = (u: number) => u - species.x0;
  const theta = (side: Side, s: number) => (side > 0 ? s * Math.PI : 2 * Math.PI - s * Math.PI);

  const point = (u: number, th: number): Vec3 => {
    const t = top(u);
    const b = bottom(u);
    const c = Math.cos(th);
    // The belly is a little fuller than the back.
    return [x(u), (t + b) / 2 + ((t - b) / 2) * c, width(u) * Math.sin(th) * (1 - 0.1 * c)];
  };

  const normal = (u: number, th: number): Vec3 => {
    const e = 1e-3;
    const uc = Math.min(1 - e, Math.max(0.004, u));
    const a = point(uc + e, th);
    const b = point(uc - e, th);
    const c = point(uc, th + e);
    const d = point(uc, th - e);
    const du: Vec3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const dt: Vec3 = [c[0] - d[0], c[1] - d[1], c[2] - d[2]];
    let n: Vec3 = [du[1] * dt[2] - du[2] * dt[1], du[2] * dt[0] - du[0] * dt[2], du[0] * dt[1] - du[1] * dt[0]];
    const len = Math.hypot(n[0], n[1], n[2]);
    if (len < 1e-12) return [0, Math.cos(th), Math.sin(th)];
    n = [n[0] / len, n[1] / len, n[2] / len];
    // Outwards: away from the axis of the body.
    const p = point(uc, th);
    const yc = (top(uc) + bottom(uc)) / 2;
    if (n[1] * (p[1] - yc) + n[2] * p[2] < 0) n = [-n[0], -n[1], -n[2]];
    return n;
  };

  const yAt = (u: number, s: number) => {
    const t = top(u);
    const b = bottom(u);
    return (t + b) / 2 + ((t - b) / 2) * Math.cos(s * Math.PI);
  };
  const sAt = (u: number, y: number) => {
    const t = top(u);
    const b = bottom(u);
    const c = Math.min(1, Math.max(-1, (y - (t + b) / 2) / Math.max(1e-6, (t - b) / 2)));
    return Math.acos(c) / Math.PI;
  };
  const onSkin = (u: number, y: number, side: Side, lift = 0): Vec3 => {
    const th = theta(side, sAt(u, y));
    const p = point(u, th);
    if (!lift) return p;
    const n = normal(u, th);
    return [p[0] + n[0] * lift, p[1] + n[1] * lift, p[2] + n[2] * lift];
  };

  return { species, x, top, bottom, width, spineY, theta, yAt, sAt, point, normal, onSkin };
}
