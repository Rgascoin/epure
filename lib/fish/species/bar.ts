import type { Species } from "../body";

/**
 * Le bar (loup en Méditerranée), Dicentrarchus labrax : le poisson rond type,
 * deux filets. Every length is a share of the standard length (snout to the
 * end of the caudal peduncle), read off the usual proportions of the species:
 * body about four times longer than deep, head a quarter of the length, two
 * separate dorsal fins (the first one spiny), a slightly forked tail.
 */
export const bar: Species = {
  slug: "bar",
  name: "Bar",
  latin: "Dicentrarchus labrax",
  look: {
    light: { flesh: "#f4c6b3", back: "#3f7386", flank: "#d3e0e4", sheen: "#eec28f", fin: "#8fafba" },
    dark: { flesh: "#f3c3ae", back: "#4f8496", flank: "#cfdde1", sheen: "#f0c79a", fin: "#86a7b3" },
    belly: "#fbf6ea",
    iris: "#e8b248",
    inner: "#dbe5e8",
    seam: "#e9a78f",
    darkFlesh: "#b98672",
  },
  x0: 0.59,
  top: [
    [0, 0.004],
    [0.03, 0.034],
    [0.08, 0.064],
    [0.15, 0.095],
    [0.25, 0.118],
    [0.35, 0.125],
    [0.5, 0.118],
    [0.65, 0.098],
    [0.8, 0.07],
    [0.92, 0.049],
    [1, 0.045],
  ],
  bottom: [
    [0, -0.006],
    [0.03, -0.032],
    [0.08, -0.06],
    [0.15, -0.092],
    [0.25, -0.118],
    [0.35, -0.128],
    [0.5, -0.122],
    [0.65, -0.098],
    [0.8, -0.066],
    [0.92, -0.047],
    [1, -0.045],
  ],
  halfWidth: [
    [0, 0.004],
    [0.03, 0.022],
    [0.08, 0.042],
    [0.15, 0.058],
    [0.25, 0.068],
    [0.35, 0.07],
    [0.5, 0.064],
    [0.65, 0.05],
    [0.8, 0.032],
    [0.92, 0.018],
    [1, 0.011],
  ],
  spine: [
    [0.18, 0.034],
    [0.3, 0.03],
    [0.5, 0.02],
    [0.75, 0.008],
    [1, 0],
  ],
  vertebrae: 25,
  spineFrom: 0.19,
  cavity: { from: 0.235, to: 0.585, x: 0.41, y: -0.05, rx: 0.175, ry: 0.066 },
  pinBones: { from: 0.27, to: 0.6 },
  fins: {
    dorsal: [
      {
        from: 0.335,
        to: 0.555,
        edge: "dorsal",
        rays: [0.05, 0.08, 0.09, 0.088, 0.082, 0.073, 0.06, 0.045, 0.03],
        lean: 0.4,
        spiny: true,
      },
      {
        from: 0.585,
        to: 0.775,
        edge: "dorsal",
        rays: [0.06, 0.078, 0.076, 0.071, 0.065, 0.059, 0.053, 0.047, 0.041, 0.036, 0.031, 0.027],
        lean: 0.55,
      },
    ],
    anal: [
      {
        from: 0.635,
        to: 0.775,
        edge: "ventral",
        rays: [0.03, 0.05, 0.066, 0.068, 0.063, 0.057, 0.05, 0.043, 0.036, 0.03],
        lean: 0.55,
      },
    ],
    caudal: { length: 0.185, spread: 0.118, fork: 0.06 },
    pectoral: { u: 0.262, y: -0.036, length: 0.108, width: 0.05, droop: 0.28, flare: 0.2, rays: 6 },
    pelvic: { u: 0.3, y: -0.112, length: 0.085, width: 0.034, droop: 0.5, flare: 0.12, rays: 4 },
  },
  head: {
    eye: { u: 0.088, y: 0.022, r: 0.017 },
    mouth: [
      [0.002, -0.004],
      [0.04, -0.012],
      [0.078, -0.02],
      [0.088, -0.032],
    ],
    opercle: [
      [0.196, 0.062],
      [0.232, 0.036],
      [0.25, 0.002],
      [0.244, -0.036],
      [0.22, -0.07],
      [0.19, -0.09],
    ],
    preopercle: [
      [0.15, 0.04],
      [0.166, 0.004],
      [0.16, -0.036],
      [0.142, -0.064],
    ],
  },
  lateralLine: [
    [0.252, 0.044],
    [0.4, 0.032],
    [0.6, 0.014],
    [0.8, 0.003],
    [0.985, 0],
  ],
  scales: { from: 0.25, columns: 62, rows: 9 },
  fillet: {
    // En biais : from the nape, behind the opercle and the pectoral fin, down to the belly.
    headCut: (s) => 0.21 + 0.125 * Math.pow(s, 0.75),
    tail: 0.985,
  },
};
