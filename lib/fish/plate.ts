import { curve, type Knots, type MedianFin, type Species } from "./body";

/**
 * A fish drawn flat, in profile, from the same species data as the 3D stage:
 * the outline, the fins, the marks of the head, and the two cuts of a fillet.
 * Plain SVG path strings, usable in a Server Component and in an Open Graph
 * image. Head on the left, back up.
 */

export interface FishPlate {
  /** viewBox of the drawing: "minX minY width height". */
  viewBox: string;
  width: number;
  height: number;
  body: string;
  fins: string[];
  /** Thin marks: gill cover, mouth, lateral line. */
  marks: string[];
  eye: { cx: number; cy: number; r: number };
  /** The cuts of the gesture: by default the oblique one behind the head, then the long one along the back. */
  cuts: string[];
}

const K = 1000;
const n = (v: number) => Math.round(v * K * 10) / 10;
const pt = (x: number, y: number) => `${n(x)} ${n(-y)}`;
const poly = (points: Array<[number, number]>, close = false) =>
  `M${points.map(([x, y]) => pt(x, y)).join(" L")}${close ? " Z" : ""}`;

/** A smooth line through points (Catmull-Rom, as cubic Béziers). */
function smooth(points: Array<[number, number]>): string {
  if (points.length < 3) return poly(points);
  let d = `M${pt(...points[0])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1: [number, number] = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: [number, number] = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${pt(...c1)} ${pt(...c2)} ${pt(...p2)}`;
  }
  return d;
}

/** What the drawing marks: the two cuts of a fillet, portions cut across, or slices on the bias. */
export type PlateCuts = "fillet" | "portions" | "slices";

export function fishPlate(species: Species, marked: PlateCuts = "fillet"): FishPlate {
  const top = curve(species.top);
  const bottom = curve(species.bottom);
  const steps = 48;
  const us = Array.from({ length: steps + 1 }, (_, i) => i / steps);

  const body =
    smooth(us.map((u): [number, number] => [u, top(u)])) +
    smooth(us.map((u): [number, number] => [1 - u, bottom(1 - u)])).replace(/^M/, " L") +
    " Z";

  const median = (fin: MedianFin): string => {
    const edge = fin.edge === "dorsal" ? top : bottom;
    const sign = fin.edge === "dorsal" ? 1 : -1;
    const count = fin.rays.length;
    const tips = fin.rays.map((h, i): [number, number] => {
      const u = fin.from + ((fin.to - fin.from) * i) / (count - 1);
      return [u + fin.lean * h, edge(u) + sign * h];
    });
    return smooth([[fin.from, edge(fin.from)], ...tips, [fin.to, edge(fin.to)]]);
  };

  const { caudal, pectoral } = species.fins;
  const tail = poly([
    [1, top(1)],
    [1 + caudal.length, caudal.spread],
    [1 + caudal.length - caudal.fork, 0],
    [1 + caudal.length, -caudal.spread],
    [1, bottom(1)],
  ]);

  // The pectoral fin: a leaf pointing back and slightly down.
  const dx = Math.cos(pectoral.droop);
  const dy = -Math.sin(pectoral.droop);
  const leaf = (t: number, w: number): [number, number] => [
    pectoral.u + dx * pectoral.length * t - dy * pectoral.width * w,
    pectoral.y + dy * pectoral.length * t + dx * pectoral.width * w,
  ];
  const pectoralPath =
    smooth([leaf(0, 0), leaf(0.45, 0.5), leaf(1, 0.12)]) +
    smooth([leaf(1, 0.12), leaf(0.5, -0.5), leaf(0, 0)]).replace(/^M/, " L");

  const line = (knots: Knots) => smooth(knots.map(([u, y]): [number, number] => [u, y]));

  // The two cuts of a fillet: en biais behind the gill cover, then along the dorsal fin.
  const { headCut, tail: end } = species.fillet;
  const head = Array.from({ length: 9 }, (_, i): [number, number] => {
    const s = 0.04 + (0.9 * i) / 8;
    const u = headCut(s);
    return [u, top(u) + (bottom(u) - top(u)) * s];
  });
  const back = Array.from({ length: 13 }, (_, i): [number, number] => {
    const u = headCut(0.04) + ((end - headCut(0.04)) * i) / 12;
    return [u, top(u) - 0.012];
  });

  // Portions: straight cuts across the thick of the fillet. Slices: leaning ones, closer, towards the tail.
  const across = (u: number, lean: number): Array<[number, number]> => [
    [u - lean, top(u - lean) - 0.012],
    [u, bottom(u) + 0.012],
  ];
  const portions = [0.4, 0.48, 0.56, 0.64].map((u) => poly(across(u, 0)));
  const slices = [0.52, 0.565, 0.61, 0.655, 0.7].map((u) => poly(across(u, 0.1)));

  const minX = -0.03;
  const maxX = 1 + caudal.length + 0.03;
  const maxY =
    Math.max(...species.fins.dorsal.flatMap((f) => f.rays)) + Math.max(...species.top.map((k) => k[1])) + 0.02;
  const minY =
    Math.min(...species.bottom.map((k) => k[1])) - Math.max(...species.fins.anal.flatMap((f) => f.rays)) - 0.02;

  return {
    viewBox: `${n(minX)} ${n(-maxY)} ${n(maxX - minX)} ${n(maxY - minY)}`,
    width: n(maxX - minX),
    height: n(maxY - minY),
    body,
    fins: [...species.fins.dorsal.map(median), ...species.fins.anal.map(median), tail, pectoralPath],
    marks: [line(species.head.opercle), line(species.head.mouth), line(species.lateralLine)],
    eye: { cx: n(species.head.eye.u), cy: n(-species.head.eye.y), r: n(species.head.eye.r) },
    cuts:
      marked === "portions" ? [smooth(head), ...portions] : marked === "slices" ? slices : [smooth(head), smooth(back)],
  };
}
