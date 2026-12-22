import type { PoultryPlateName } from "./guide";

/**
 * The poultry gestures drawn flat, for the lists and the Open Graph images:
 * plain SVG path strings, usable in a Server Component. The outlines are those
 * of the 3D model (lib/poultry/bird.ts, lib/poultry/magret.ts) seen from the
 * side, or from above for the magret, traced once and kept here in thousandths.
 */

export interface PoultryPlate {
  viewBox: string;
  /** Closed shapes, from back to front. */
  shapes: string[];
  /** Thin marks. */
  marks: string[];
  /** Where the knife goes, in the accent colour. */
  cuts: string[];
}

type Outline = Array<[number, number]>;

const BODY: Outline = [
  [2, 12],
  [-148, 21],
  [-238, 42],
  [-274, 54],
  [-315, 72],
  [-376, 112],
  [-396, 138],
  [-402, 168],
  [-388, 204],
  [-334, 253],
  [-316, 294],
  [-274, 344],
  [-238, 366],
  [-184, 385],
  [-118, 395],
  [-46, 392],
  [38, 378],
  [158, 353],
  [224, 328],
  [254, 343],
  [272, 343],
  [288, 312],
  [290, 294],
  [275, 282],
  [276, 276],
  [297, 216],
  [326, 165],
  [356, 138],
  [404, 130],
  [428, 116],
  [429, 90],
  [398, 60],
  [254, 19],
  [152, 9],
];
const LEG: Outline = [
  [88, 11],
  [-8, 43],
  [-68, 90],
  [-107, 156],
  [-110, 216],
  [-89, 252],
  [-50, 274],
  [4, 289],
  [76, 319],
  [154, 321],
  [214, 331],
  [250, 349],
  [286, 346],
  [303, 324],
  [303, 306],
  [274, 274],
  [232, 261],
  [184, 228],
  [170, 198],
  [190, 168],
  [210, 132],
  [215, 96],
  [196, 44],
  [148, 11],
];
const WING: Outline = [
  [-260, 41],
  [-282, 60],
  [-282, 90],
  [-260, 109],
  [-200, 109],
  [-188, 113],
  [-203, 150],
  [-188, 173],
  [-140, 176],
  [-83, 150],
  [-30, 120],
  [-12, 90],
  [-20, 60],
  [-56, 42],
  [-104, 47],
  [-119, 35],
  [-164, 39],
];
const MAGRET: Outline = [
  [-126, -141],
  [-222, -111],
  [-288, -58],
  [-308, 4],
  [-278, 70],
  [-216, 114],
  [-126, 141],
  [-6, 144],
  [120, 128],
  [240, 98],
  [294, 71],
  [322, 28],
  [306, -16],
  [258, -47],
  [114, -106],
  [6, -137],
  [-84, -145],
];

/** A smooth line through points (Catmull-Rom, as cubic Béziers); y goes up. */
function smooth(points: Outline, closed = false): string {
  const n = points.length;
  const at = (i: number) => (closed ? points[(i + n) % n] : points[Math.min(n - 1, Math.max(0, i))]);
  const f = (v: number) => Math.round(v * 10) / 10;
  let d = `M${at(0)[0]} ${-at(0)[1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const p = [
      b[0] + (c[0] - a[0]) / 6,
      -b[1] - (c[1] - a[1]) / 6,
      c[0] - (e[0] - b[0]) / 6,
      -c[1] + (e[1] - b[1]) / 6,
    ];
    d += ` C${f(p[0])} ${f(p[1])} ${f(p[2])} ${f(p[3])} ${c[0]} ${-c[1]}`;
  }
  return closed ? `${d} Z` : d;
}

const KEEL: Outline = [
  [-322, 262],
  [-268, 332],
  [-170, 374],
  [-46, 376],
  [70, 356],
  [170, 334],
];
const FOLD: Outline = [
  [-122, 246],
  [-54, 290],
  [30, 318],
  [120, 340],
  [196, 338],
];

/** Parallel cuts in the skin of the magret, kept inside its outline. */
function hatching(sign: 1 | -1): string[] {
  const inside = (x: number, y: number) => {
    let hit = false;
    for (let i = 0, j = MAGRET.length - 1; i < MAGRET.length; j = i++) {
      const [[xi, yi], [xj, yj]] = [MAGRET[i], MAGRET[j]];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
  };
  const lines: string[] = [];
  for (let s = -360; s <= 360; s += 60) {
    const on: Outline = [];
    for (let t = -160; t <= 160; t += 4) if (inside(s + t, sign * t)) on.push([s + t, sign * t]);
    if (on.length > 12) lines.push(`M${on[2][0]} ${-on[2][1]} L${on[on.length - 3][0]} ${-on[on.length - 3][1]}`);
  }
  return lines;
}

const bird = [smooth(BODY, true), smooth(WING, true), smooth(LEG, true)];

export function poultryPlate(name: PoultryPlateName): PoultryPlate {
  if (name === "magret")
    return {
      viewBox: "-430 -200 870 400",
      shapes: [smooth(MAGRET, true)],
      marks: hatching(-1),
      cuts: hatching(1),
    };
  return {
    viewBox: "-450 -425 920 440",
    shapes: bird,
    marks: [],
    cuts:
      name === "poulet-cru"
        ? [smooth(FOLD), smooth(KEEL)]
        : [
            smooth(FOLD),
            ...[-230, -160, -90, -20, 50].map(
              (x) => `M${x} ${x < -200 ? -366 : -388} L${x - 44} ${x > -60 ? -312 : -286}`,
            ),
          ],
  };
}
