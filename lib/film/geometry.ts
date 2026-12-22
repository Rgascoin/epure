import { BufferAttribute, BufferGeometry, Color, type Vector3 } from "three";
import { TAU, clamp } from "./math";

export type P3 = [number, number, number];
type Paint = (u: number, v: number, p: P3) => Color;

export interface Grid extends BufferGeometry {
  /** Moves every point again, for a shape that changes with time. */
  reshape: (at: (u: number, v: number) => P3, paint?: Paint) => void;
}

/**
 * A surface drawn from a function of (u, v). With `wrap`, v goes round and the
 * seam is invisible; `flat` lays its grain from above. Every food and every dish of the films is made of these.
 */
export function grid(
  nu: number,
  nv: number,
  at: (u: number, v: number) => P3,
  {
    wrap = false,
    flip = false,
    flat = false,
    paint,
  }: { wrap?: boolean; flip?: boolean; flat?: boolean; paint?: Paint } = {},
): Grid {
  const geometry = new BufferGeometry() as Grid;
  const count = (nu + 1) * (nv + 1);
  const position = new BufferAttribute(new Float32Array(count * 3), 3);
  const uv = new BufferAttribute(new Float32Array(count * 2), 2);
  geometry.setAttribute("position", position);
  geometry.setAttribute("uv", uv);
  if (paint) geometry.setAttribute("color", new BufferAttribute(new Float32Array(count * 3), 3));
  const index: number[] = [];
  for (let i = 0; i <= nu; i++) {
    for (let j = 0; j <= nv; j++) {
      const k = i * (nv + 1) + j;
      uv.setXY(k, i / nu, j / nv);
      if (i === nu || j === nv) continue;
      const [a, b, c, d] = [k, k + 1, k + nv + 1, k + nv + 2];
      if (flip) index.push(a, b, c, b, d, c);
      else index.push(a, c, b, b, c, d);
    }
  }
  geometry.setIndex(index);

  geometry.reshape = (fn, colour) => {
    const tint = geometry.getAttribute("color") as BufferAttribute | undefined;
    for (let i = 0; i <= nu; i++) {
      for (let j = 0; j <= nv; j++) {
        const k = i * (nv + 1) + j;
        const v = wrap && j === nv ? 0 : j / nv;
        const p = fn(i / nu, v);
        position.setXYZ(k, ...p);
        if (colour && tint) {
          const c = colour(i / nu, v, p);
          tint.setXYZ(k, c.r, c.g, c.b);
        }
      }
    }
    position.needsUpdate = true;
    if (tint) tint.needsUpdate = true;
    geometry.computeVertexNormals();
    if (wrap) {
      const n = geometry.getAttribute("normal") as BufferAttribute;
      for (let i = 0; i <= nu; i++) {
        const a = i * (nv + 1);
        const b = a + nv;
        const sum: P3 = [n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)];
        const l = Math.hypot(...sum) || 1;
        n.setXYZ(a, sum[0] / l, sum[1] / l, sum[2] / l);
        n.setXYZ(b, sum[0] / l, sum[1] / l, sum[2] / l);
      }
    }
    geometry.computeBoundingSphere();
  };
  geometry.reshape(at, paint);
  if (flat) for (let k = 0; k < count; k++) uv.setXY(k, position.getX(k) * 0.7 + 0.5, position.getZ(k) * 0.7 + 0.5);
  return geometry;
}

/** Turns a profile (radius, height) round the vertical axis. */
export function turned(profile: Array<[number, number]>, sides = 72) {
  const n = profile.length - 1;
  return grid(
    n,
    sides,
    (u, v) => {
      const [r, y] = profile[Math.round(u * n)];
      return [Math.cos(v * TAU) * r, y, -Math.sin(v * TAU) * r];
    },
    { wrap: true },
  );
}

/** Rounds the corners of a polyline, so that turned and folded shapes catch the light. */
export function soften(points: Array<[number, number]>, radius: number, steps = 5): Array<[number, number]> {
  const out: Array<[number, number]> = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
    const la = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const lc = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const ka = Math.min(0.48, radius / la);
    const kc = Math.min(0.48, radius / lc);
    const p = [b[0] + (a[0] - b[0]) * ka, b[1] + (a[1] - b[1]) * ka];
    const q = [b[0] + (c[0] - b[0]) * kc, b[1] + (c[1] - b[1]) * kc];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const w = [(1 - t) * (1 - t), 2 * t * (1 - t), t * t];
      out.push([p[0] * w[0] + b[0] * w[1] + q[0] * w[2], p[1] * w[0] + b[1] * w[1] + q[1] * w[2]]);
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

/** The outline of a rounded rectangle, walked at a steady pace: `v` from 0 to 1, anticlockwise seen from above. */
export function roundedRect(v: number, hw: number, hd: number, r: number): [number, number] {
  const radius = clamp(r, 0.0001, Math.min(hw, hd));
  const [w, d] = [hw - radius, hd - radius];
  const arc = (radius * Math.PI) / 2;
  const sides = [2 * d, arc, 2 * w, arc, 2 * d, arc, 2 * w, arc];
  const total = sides.reduce((a, b) => a + b, 0);
  let s = (((v % 1) + 1) % 1) * total;
  let i = 0;
  while (i < 7 && s > sides[i]) s -= sides[i++];
  const corner = (cx: number, cz: number, from: number): [number, number] => {
    const a = from + s / radius;
    return [cx + Math.cos(a) * radius, cz - Math.sin(a) * radius];
  };
  switch (i) {
    case 0:
      return [hw, d - s];
    case 1:
      return corner(w, -d, 0);
    case 2:
      return [w - s, -hd];
    case 3:
      return corner(-w, -d, Math.PI / 2);
    case 4:
      return [-hw, -d + s];
    case 5:
      return corner(-w, d, Math.PI);
    case 6:
      return [-w + s, hd];
    default:
      return corner(w, d, (3 * Math.PI) / 2);
  }
}

/** Sweeps a profile (distance from the outer wall, height) along a rounded rectangle: baking dishes, boards, trays. */
export function swept(profile: Array<[number, number]>, hw: number, hd: number, r: number, sides = 120) {
  const n = profile.length - 1;
  return grid(
    n,
    sides,
    (u, v) => {
      const [inset, y] = profile[Math.round(u * n)];
      if (inset >= Math.min(hw, hd)) return [0, y, 0];
      const [x, z] = roundedRect(v, hw - inset, hd - inset, Math.max(0.02, r - inset));
      return [x, y, z];
    },
    { wrap: true },
  );
}

/** A tube of varying radius along a curve given as a function. */
export function tube(
  at: (u: number, out: Vector3) => Vector3,
  radius: (u: number) => number,
  scratch: { p: Vector3; q: Vector3; n: Vector3; b: Vector3; up: Vector3 },
) {
  return (u: number, v: number): P3 => {
    const { p, q, n, b, up } = scratch;
    at(u, p);
    at(Math.min(1, u + 0.01), q)
      .sub(at(Math.max(0, u - 0.01), n))
      .normalize();
    n.crossVectors(q, up).normalize();
    b.crossVectors(q, n);
    const r = radius(u);
    const [c, s] = [Math.cos(v * TAU) * r, Math.sin(v * TAU) * r];
    return [p.x + n.x * c + b.x * s, p.y + n.y * c + b.y * s, p.z + n.z * c + b.z * s];
  };
}
