import type { Species } from "../body";

/**
 * Le saumon atlantique, Salmo salar, en livrée de mer (celle du saumon
 * d'élevage): a slender body tapering to a thin tail stalk, a small head, one
 * dorsal fin at mid-length, then the adipose fin, a flap with no rays that
 * marks the family; pelvic fins set far back, under the dorsal; a few black
 * spots, all above the lateral line. 58 to 61 vertebrae, and some thirty pin
 * bones left in each fillet.
 */
export const saumon: Species = {
  slug: "saumon",
  name: "Saumon",
  latin: "Salmo salar",
  look: {
    light: { flesh: "#f2895f", back: "#4a5f70", flank: "#dfe5e6", sheen: "#e9dcc4", fin: "#8b979d" },
    dark: { flesh: "#ee8259", back: "#5b7284", flank: "#d6dee0", sheen: "#e6d8c0", fin: "#87959c" },
    belly: "#fbf8f0",
    iris: "#d9c79a",
    inner: "#dfe3e0",
    seam: "#fbd3b8",
    darkFlesh: "#a2705c",
    marks: { kind: "spots", colour: "#20242a" },
  },
  x0: 0.575,
  top: [
    [0, 0.002],
    [0.03, 0.026],
    [0.08, 0.05],
    [0.15, 0.075],
    [0.22, 0.092],
    [0.32, 0.106],
    [0.45, 0.112],
    [0.6, 0.1],
    [0.75, 0.073],
    [0.88, 0.046],
    [0.95, 0.039],
    [1, 0.04],
  ],
  bottom: [
    [0, -0.008],
    [0.03, -0.03],
    [0.08, -0.052],
    [0.15, -0.077],
    [0.22, -0.095],
    [0.32, -0.11],
    [0.45, -0.116],
    [0.6, -0.104],
    [0.72, -0.08],
    [0.85, -0.047],
    [0.95, -0.037],
    [1, -0.038],
  ],
  halfWidth: [
    [0, 0.004],
    [0.03, 0.02],
    [0.08, 0.034],
    [0.15, 0.047],
    [0.25, 0.057],
    [0.4, 0.061],
    [0.55, 0.055],
    [0.7, 0.041],
    [0.85, 0.024],
    [1, 0.011],
  ],
  spine: [
    [0.17, 0.024],
    [0.3, 0.02],
    [0.5, 0.012],
    [0.75, 0.004],
    [1, 0],
  ],
  vertebrae: 59,
  spineFrom: 0.18,
  cavity: { from: 0.22, to: 0.64, x: 0.43, y: -0.05, rx: 0.2, ry: 0.052 },
  pinBones: { from: 0.225, to: 0.625 },
  fins: {
    dorsal: [
      {
        from: 0.44,
        to: 0.56,
        edge: "dorsal",
        rays: [0.05, 0.1, 0.108, 0.104, 0.097, 0.09, 0.082, 0.074, 0.066, 0.058, 0.05, 0.043],
        lean: 0.5,
      },
      { from: 0.795, to: 0.818, edge: "dorsal", rays: [0.012, 0.03, 0.036, 0.03], lean: 1.1, adipose: true },
    ],
    anal: [
      {
        from: 0.71,
        to: 0.795,
        edge: "ventral",
        rays: [0.03, 0.07, 0.08, 0.076, 0.069, 0.061, 0.053, 0.046, 0.039],
        lean: 0.5,
      },
    ],
    caudal: { length: 0.15, spread: 0.115, fork: 0.035 },
    pectoral: { u: 0.218, y: -0.056, length: 0.115, width: 0.044, droop: 0.3, flare: 0.2, rays: 7 },
    pelvic: { u: 0.53, y: -0.1, length: 0.08, width: 0.036, droop: 0.42, flare: 0.12, rays: 5 },
  },
  head: {
    eye: { u: 0.076, y: 0.014, r: 0.0115 },
    // The upper jaw reaches the back of the eye.
    mouth: [
      [0.002, -0.004],
      [0.04, -0.011],
      [0.075, -0.018],
      [0.094, -0.027],
    ],
    opercle: [
      [0.166, 0.05],
      [0.198, 0.03],
      [0.212, 0.001],
      [0.206, -0.032],
      [0.184, -0.06],
      [0.158, -0.074],
    ],
    preopercle: [
      [0.128, 0.034],
      [0.142, 0.004],
      [0.137, -0.028],
      [0.12, -0.05],
    ],
  },
  lateralLine: [
    [0.214, 0.026],
    [0.4, 0.018],
    [0.6, 0.009],
    [0.8, 0.002],
    [0.985, 0],
  ],
  scales: { from: 0.215, columns: 110, rows: 15 },
  fillet: {
    headCut: (s) => 0.19 + 0.11 * Math.pow(s, 0.75),
    tail: 0.98,
  },
};
