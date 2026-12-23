/**
 * Pure helpers of the recipe films. A film is a function of time: nothing here
 * keeps a state or calls Math.random, so that any instant can be drawn on its
 * own (scrubbing, chapters, still pictures, frame-by-frame video export).
 */

export const TAU = Math.PI * 2;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const deg = (d: number) => (d * Math.PI) / 180;

/** Where `t` stands between `a` and `b`, from 0 to 1, without easing. What lasts no time is a step. */
export const span = (t: number, a: number, b: number) => (a === b ? (t < a ? 0 : 1) : clamp((t - a) / (b - a)));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;
/** Overshoots a little, then settles: how a prop lands on the table. */
export const spring = (t: number) => {
  const c = 1.45;
  return t <= 0 ? 0 : t >= 1 ? 1 : 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
/** Eased progress of a phase that runs from `a` to `b`. */
export const phase = (t: number, a: number, b: number) => easeInOut(span(t, a, b));
/** Rises between `a` and `b`, holds, then falls between `c` and `d`. */
export const hold = (t: number, a: number, b: number, c: number, d: number) =>
  smooth(span(t, a, b)) * (1 - smooth(span(t, c, d)));

/** Seeded generator (mulberry32): the same seed always sets the same table. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lattice = (x: number, y: number, z: number) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/** Smooth value noise, from 0 to 1. */
export function noise(x: number, y = 0, z = 0) {
  const [ix, iy, iz] = [Math.floor(x), Math.floor(y), Math.floor(z)];
  const [fx, fy, fz] = [smooth(x - ix), smooth(y - iy), smooth(z - iz)];
  const at = (dx: number, dy: number, dz: number) => lattice(ix + dx, iy + dy, iz + dz);
  const plane = (dz: number) => lerp(lerp(at(0, 0, dz), at(1, 0, dz), fx), lerp(at(0, 1, dz), at(1, 1, dz), fx), fy);
  return lerp(plane(0), plane(1), fz);
}

/** Three octaves of `noise`, from 0 to 1. */
export const fbm = (x: number, y = 0, z = 0) =>
  0.57 * noise(x, y, z) + 0.29 * noise(x * 2.1 + 5, y * 2.1, z * 2.1) + 0.14 * noise(x * 4.3, y * 4.3 + 9, z * 4.3);

/** Height above its resting place of something dropped from `h` at `t0`: a fall, then one small bounce. */
export function fall(t: number, t0: number, h: number, bounce = 0.07) {
  const drop = Math.sqrt(h / 9);
  const s = t - t0;
  if (s <= 0) return h;
  if (s < drop) return h - 9 * s * s;
  const back = Math.sqrt((h * bounce) / 9);
  const u = s - drop - back;
  return u < back ? Math.max(0, h * bounce - 9 * u * u) : 0;
}
export const fallTime = (h: number) => Math.sqrt(h / 9);

/** `n` points spread evenly in a disc of radius `r`, in a natural disorder. */
export function scatter(n: number, r: number, rand: () => number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    let best: [number, number] = [0, 0];
    let far = -1;
    for (let k = 0; k < 14; k++) {
      const a = rand() * TAU;
      const d = Math.sqrt(rand()) * r;
      const p: [number, number] = [Math.cos(a) * d, Math.sin(a) * d];
      const near = out.reduce((m, q) => Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])), Infinity);
      if (near > far) [best, far] = [p, near];
    }
    out.push(best);
  }
  return out;
}
