import type { Vec3 } from "../plate/plate-stage";
import {
  both,
  ellipsoid,
  grow,
  half,
  limb,
  melt,
  outside,
  plateShape,
  smin,
  type Face,
  type Field,
} from "../plate/solid";

/**
 * Le poulet prêt à cuire, as a cook meets it: plucked, drawn, without its head
 * nor its feet, lying on its back. Its body, its carcass and its bones are
 * distance fields (lib/plate/solid.ts); the pieces a knife separates are what
 * the body keeps on one side of a cut, down to the carcass.
 *
 * Conventions, in « bird space » (1 is about 30 cm):
 * - x runs from the neck (negative) to the parson's nose (croupion, positive);
 * - y is up: the back lies at y = 0, the breast is on top;
 * - z is across. Paired parts are described at z > 0 and mirrored.
 */

/* ------------------------------- landmarks -------------------------------- */

/** Joints: the hip and the knee, the hock where the foot was cut, then those of the folded wing. */
export const JOINTS = {
  hip: [0.13, 0.095, 0.1],
  knee: [-0.035, 0.195, 0.215],
  hock: [0.27, 0.315, 0.135],
  shoulder: [-0.215, 0.17, 0.125],
  elbow: [-0.055, 0.085, 0.245],
  wrist: [-0.25, 0.075, 0.275],
  tip: [-0.12, 0.05, 0.315],
} satisfies Record<string, Vec3>;
const { hip, knee, hock, shoulder, elbow, wrist, tip } = JOINTS;

export const mix3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/* ---------------------------------- body ---------------------------------- */

/** Both sides at once: |z|, rounded so that the two breasts meet in a soft furrow. */
const paired =
  (f: Field, soft = 0.0016): Field =>
  (x, y, z) =>
    f(x, y, Math.sqrt(z * z + soft));

const breast = melt(
  0.05,
  ellipsoid([-0.1, 0.255, 0.066], [0.225, 0.14, 0.132]),
  ellipsoid([0.06, 0.25, 0.055], [0.22, 0.115, 0.085]),
);
const trunk = melt(
  0.07,
  ellipsoid([-0.03, 0.16, 0], [0.335, 0.15, 0.175]),
  ellipsoid([0.16, 0.1, 0], [0.19, 0.095, 0.13]),
);
/** Le croupion, and the stump of the neck under its flap of skin. */
const tail = melt(
  0.05,
  ellipsoid([0.355, 0.085, 0], [0.055, 0.032, 0.04]),
  ellipsoid([0.4, 0.105, 0], [0.028, 0.02, 0.024]),
);
const neck = limb([-0.29, 0.155, 0], [-0.345, 0.165, 0], 0.07, 0.056);

/** Haut de cuisse and pilon, plump near the hip and near the knee. */
const thigh = melt(
  0.05,
  limb(mix3(hip, knee, 0.05), mix3(hip, knee, 0.92), 0.088, 0.07),
  ellipsoid([0.055, 0.125, 0.165], [0.125, 0.085, 0.085]),
);
const drum = melt(
  0.035,
  limb(knee, mix3(knee, hock, 0.42), 0.066, 0.064),
  limb(mix3(knee, hock, 0.4), mix3(knee, hock, 0.92), 0.06, 0.025),
  ellipsoid(hock, [0.028, 0.029, 0.028]),
);
const leg = melt(0.045, thigh, drum);
/** Le sot-l'y-laisse: the plump oval that sits in a hollow of the hip bone, on the back. */
const OYSTER: Vec3 = [0.085, 0.036, 0.066];
const oyster = ellipsoid(OYSTER, [0.056, 0.032, 0.042]);

/** The folded wing: aile, avant-bras, aileron. */
const wing = melt(
  0.022,
  limb(mix3(shoulder, elbow, 0.1), elbow, 0.052, 0.034),
  limb(elbow, wrist, 0.033, 0.026),
  limb(wrist, tip, 0.026, 0.011),
);

const flat = half([0, 0.004, 0], [0, -1, 0]);
/** The skin of the whole bird. */
export const skin: Field = (x, y, z) => {
  const a = Math.abs(z);
  let d = smin(trunk(x, y, z), paired(breast)(x, y, z), 0.06);
  d = smin(d, neck(x, y, z), 0.05);
  d = smin(d, tail(x, y, z), 0.05);
  d = smin(d, leg(x, y, a), 0.028);
  d = smin(d, wing(x, y, a), 0.016);
  // It rests on its back.
  return -smin(-d, -flat(x, y, z), 0.03);
};

/** The inside of the bird, open at the back: between the legs, above the croupion. */
export const cavity = melt(
  0.04,
  ellipsoid([-0.03, 0.155, 0], [0.24, 0.07, 0.085]),
  limb([0.12, 0.155, 0], [0.42, 0.205, 0], 0.03, 0.068),
);

/* --------------------------------- carcass -------------------------------- */

/** Le bréchet: the keel of the breastbone, deepest at the front, from the wishbone to its thin point. */
const KEEL: Array<[number, number]> = [
  [-0.235, 0.225],
  [-0.25, 0.3],
  [-0.225, 0.352],
  [-0.16, 0.366],
  [-0.05, 0.352],
  [0.08, 0.322],
  [0.2, 0.285],
  [0.205, 0.272],
  [0.05, 0.255],
  [-0.1, 0.23],
];
const keel = plateShape(KEEL, 0.003);
const ribcage = melt(
  0.05,
  ellipsoid([-0.06, 0.15, 0], [0.265, 0.105, 0.118]),
  ellipsoid([0.05, 0.19, 0], [0.21, 0.075, 0.078]),
);
const pelvis = melt(
  0.05,
  ellipsoid([0.17, 0.085, 0], [0.19, 0.066, 0.085]),
  limb([-0.2, 0.05, 0], [0.33, 0.06, 0], 0.045, 0.036),
);
const socket = ellipsoid(hip, [0.024, 0.024, 0.024]);
const bareCarcass = melt(0.02, melt(0.045, ribcage, pelvis), grow(keel, 0.004));
/** What a knife that follows the bones leaves: ribs, keel, back, pelvis, hollowed where the oyster sits. */
export const carcass: Field = (x, y, z) => {
  const a = Math.abs(z);
  const d = Math.min(bareCarcass(x, y, z), 1);
  return Math.max(d, -smin(oyster(x, y, a) - 0.002, socket(x, y, a), 0.012));
};

/* ----------------------------------- cuts ---------------------------------- */

/** Where the knife goes round the leg: its own shape, a little larger, and the oyster with it. */
export const aroundLeg = melt(0.02, grow(leg, 0.006), grow(oyster, 0.006));
export const aroundWing = melt(0.015, grow(wing, 0.004), grow(ellipsoid(shoulder, [0.05, 0.05, 0.045]), 0.004));
/** The knee, cut across the bend of the leg. */
const unit = (v: Vec3): Vec3 => {
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
};
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const towardsHock = unit(sub(hock, knee));
const towardsHip = unit(sub(hip, knee));
/** Where the foot was cut off: the end of the bone shows. */
const atHock = half(mix3(knee, hock, 1.03), sub(hock, knee));
/** Negative on the side of the thigh. */
export const atKnee = half(knee, sub(towardsHock, towardsHip));
/** Along the keel, on one side; then where the breast ends on the flank. */
export const alongKeel = half([0, 0, 0.0045], [0, 0, -1]);
const underBreast = half([-0.05, 0.206, 0.17], [0.36, -1, 0.25]);

/** What a face is made of, for the material. */
export const KIND = { skin: 0, flesh: 1, cavity: 2, bared: 3 } as const;

const face = (field: Field, kind: number): Face => ({ field, kind });
const body = [face(skin, KIND.skin), face(outside(cavity), KIND.cavity)];
const toTheBone = face(outside(carcass), KIND.flesh);

export type PieceName = "thigh" | "drum" | "wing" | "breast";
/** The pieces of one side (z > 0), and the box each one fits in. */
export const PIECES: Record<PieceName, { faces: Face[]; box: [Vec3, Vec3] }> = {
  thigh: {
    faces: [...body, face(aroundLeg, KIND.flesh), toTheBone, face(atKnee, KIND.flesh)],
    box: [
      [-0.16, -0.01, 0],
      [0.26, 0.3, 0.33],
    ],
  },
  drum: {
    faces: [
      ...body,
      face(aroundLeg, KIND.flesh),
      toTheBone,
      face(outside(atKnee), KIND.flesh),
      face(atHock, KIND.flesh),
    ],
    box: [
      [-0.16, 0.08, 0.03],
      [0.34, 0.38, 0.33],
    ],
  },
  wing: {
    faces: [...body, face(both(aroundWing, outside(aroundLeg)), KIND.flesh), toTheBone],
    box: [
      [-0.35, 0, 0.03],
      [0.02, 0.27, 0.36],
    ],
  },
  breast: {
    faces: [
      ...body,
      face(alongKeel, KIND.flesh),
      face(underBreast, KIND.flesh),
      face(outside(aroundLeg), KIND.flesh),
      face(outside(aroundWing), KIND.flesh),
      toTheBone,
    ],
    box: [
      [-0.4, 0.08, 0],
      [0.32, 0.43, 0.25],
    ],
  },
};

/** Slices of a breast, from the tail end to the neck: cut across the muscle, the blade leaning a little. */
export const SLICE_LEAN = 0.4;
const slicePlane = (x: number, towards: 1 | -1) => half([x, 0.27, 0], [towards, -towards * SLICE_LEAN, 0]);
const CUTS = [0.16, 0.095, 0.03, -0.035, -0.1, -0.165];
/** `x` is where the blade passes on the neck side of the slice. */
export const SLICES = [...CUTS, -0.5].map((x, i) => {
  const before = CUTS[i - 1];
  const faces = [...PIECES.breast.faces];
  if (i > 0) faces.push(face(slicePlane(before, 1), KIND.flesh));
  if (i < CUTS.length) faces.push(face(slicePlane(x, -1), KIND.flesh));
  const box: [Vec3, Vec3] = [
    [i < CUTS.length ? x - 0.08 : -0.4, 0.15, 0],
    [i > 0 ? before + 0.08 : 0.32, 0.43, 0.25],
  ];
  return { x, faces, box };
});

const across =
  (f: Field): Field =>
  (x, y, z) =>
    f(x, y, Math.abs(z));
export const breastRegion = both(alongKeel, underBreast);
/** What is left once every piece is off: the bones, and the skin of the back. */
export const CARCASS: { faces: Face[]; box: [Vec3, Vec3] } = {
  faces: [
    ...body,
    face((x, y, z) => {
      const c = carcass(x, y, z);
      const a = Math.abs(z);
      const taken = Math.min(aroundLeg(x, y, a), aroundWing(x, y, a), breastRegion(x, y, a));
      return Math.min(c, -taken);
    }, KIND.bared),
  ],
  box: [
    [-0.44, -0.01, -0.3],
    [0.44, 0.43, 0.3],
  ],
};

/** The same cut at the hock, and nowhere else on the bird. */
const bothHocks = across(melt(0, atHock, outside(ellipsoid(hock, [0.06, 0.06, 0.06]))));
/** The bird before the first cut: one piece, without a seam. */
export const WHOLE: { faces: Face[]; box: [Vec3, Vec3] } = {
  faces: [...body, face(bothHocks, KIND.flesh)],
  box: [
    [-0.44, -0.01, -0.36],
    [0.44, 0.43, 0.36],
  ],
};

/** The surface of a piece, on either side of the bird: what a note is pinned on. */
export const surfaceOf = (name: PieceName | "whole" | "carcass"): Field =>
  name === "whole"
    ? both(skin, bothHocks)
    : name === "carcass"
      ? both(...CARCASS.faces.map((f) => f.field))
      : across(both(...PIECES[name].faces.map((f) => f.field)));

/* ----------------------------------- bones --------------------------------- */

const knobbed = (a: Vec3, b: Vec3, r: number, ra: number, rb: number) =>
  melt(0.022, limb(a, b, r), ellipsoid(a, [ra, ra, ra]), ellipsoid(b, [rb, rb, rb]));

/** Fémur: its head turns in the hip, its other end makes the knee. */
const femur = melt(
  0.014,
  limb(mix3(hip, knee, 0.1), mix3(hip, knee, 0.93), 0.0125, 0.0145),
  ellipsoid(hip, [0.0175, 0.0175, 0.0175]),
  ellipsoid(mix3(hip, knee, 0.95), [0.024, 0.022, 0.022]),
);
/** Tibia, and the thin fibula beside it. */
const tibia = melt(
  0.012,
  limb(mix3(knee, hock, 0.07), hock, 0.0165, 0.0095),
  ellipsoid(mix3(knee, hock, 0.07), [0.022, 0.022, 0.02]),
  ellipsoid(mix3(knee, hock, 1.01), [0.0175, 0.019, 0.0175]),
);
const offset = (p: Vec3, by: Vec3): Vec3 => [p[0] + by[0], p[1] + by[1], p[2] + by[2]];
const fibula = limb(
  offset(mix3(knee, hock, 0.08), [0.006, -0.02, 0.014]),
  offset(mix3(knee, hock, 0.68), [0, -0.012, 0.004]),
  0.0055,
  0.002,
);
const [ulnaA, ulnaB] = [offset(elbow, [0, 0.008, 0.006]), offset(wrist, [0.012, 0.006, 0.004])];
const wingBones = melt(
  0.003,
  knobbed(shoulder, mix3(shoulder, elbow, 0.96), 0.0105, 0.019, 0.016),
  knobbed(ulnaA, ulnaB, 0.0075, 0.0125, 0.01),
  limb(offset(elbow, [-0.012, -0.012, -0.006]), offset(wrist, [0.014, -0.008, -0.004]), 0.005),
  knobbed(wrist, mix3(wrist, tip, 0.6), 0.006, 0.0095, 0.006),
  limb(mix3(wrist, tip, 0.62), mix3(wrist, tip, 0.94), 0.005, 0.003),
);

/** The ribs bow out from the spine to the breastbone, over the cavity. */
const RIBS = 6;
const rib = (i: number): { field: Field; box: [Vec3, Vec3] } => {
  const points = Array.from({ length: 9 }, (_, k): Vec3 => {
    const t = k / 8;
    const a = (-0.42 + 0.86 * t) * Math.PI;
    const wide = 0.121 - 0.0035 * Math.abs(i - 1.5);
    return [
      -0.17 + i * 0.044 + 0.05 * t + 0.03 * Math.sin(t * Math.PI),
      0.148 + 0.098 * Math.sin(a),
      wide * Math.cos(a),
    ];
  });
  const spans = points.slice(1).map((p, k) => limb(points[k], p, 0.0056));
  const at = (pick: (...n: number[]) => number, by: number) =>
    [0, 1, 2].map((a) => pick(...points.map((p) => p[a])) + by) as Vec3;
  return { field: melt(0.003, ...spans), box: [at(Math.min, -0.008), at(Math.max, 0.008)] };
};
/** Wishbone, coracoid and shoulder blade: what holds the wing. */
const girdle = melt(
  0.004,
  limb([-0.255, 0.235, 0.004], [-0.3, 0.26, 0.05], 0.0055),
  limb([-0.3, 0.26, 0.05], [-0.235, 0.185, 0.1], 0.0055, 0.005),
  limb([-0.215, 0.23, 0.02], [-0.225, 0.18, 0.108], 0.0105, 0.0125),
  limb([-0.215, 0.15, 0.106], [-0.02, 0.075, 0.082], 0.0085, 0.005),
);
const spine = melt(
  0.008,
  ...Array.from({ length: 9 }, (_, i) =>
    ellipsoid([-0.32 + i * 0.038, 0.13 - 0.082 * Math.min(1, (i / 5) ** 0.8), 0], [0.0175, 0.02, 0.019]),
  ),
  limb([0, 0.052, 0], [0.31, 0.066, 0], 0.017, 0.012),
  ellipsoid([0.31, 0.075, 0], [0.04, 0.014, 0.012]),
);
/** Os iliaque: a blade on each side of the back, hollow where the oyster lies, then the ischium. */
const pelvicBone = melt(
  0.012,
  melt(
    0.02,
    ellipsoid([0.06, 0.056, 0.045], [0.09, 0.012, 0.036]),
    ellipsoid([0.2, 0.085, 0.075], [0.09, 0.034, 0.0095]),
  ),
  limb([0.15, 0.08, 0.09], [0.31, 0.13, 0.062], 0.0055, 0.0045),
  both(ellipsoid(hip, [0.032, 0.032, 0.03]), outside(ellipsoid(offset(hip, [0, 0, 0.012]), [0.02, 0.02, 0.025]))),
);
/** The breastbone: a shallow boat under the keel. */
const sternum = melt(
  0.006,
  keel,
  both(
    ellipsoid([-0.03, 0.2, 0], [0.205, 0.058, 0.06]),
    outside(ellipsoid([-0.03, 0.186, 0], [0.22, 0.06, 0.068])),
    half([0, 0.236, 0], [0, -1, 0]),
  ),
);

export interface BonePart {
  field: Field;
  box: [Vec3, Vec3];
  /** Described at z > 0 and mirrored. */
  pair?: boolean;
}
/** The bones, piece by piece; small boxes keep them quick to mesh. */
export const BONES: Record<"thigh" | "drum" | "wing" | "carcass", BonePart[]> = {
  thigh: [
    {
      field: femur,
      box: [
        [-0.07, 0.06, 0.07],
        [0.16, 0.23, 0.25],
      ],
    },
  ],
  drum: [
    {
      field: melt(0.004, tibia, fibula),
      box: [
        [-0.07, 0.15, 0.1],
        [0.31, 0.36, 0.26],
      ],
    },
  ],
  wing: [
    {
      field: wingBones,
      box: [
        [-0.28, 0.03, 0.09],
        [-0.02, 0.2, 0.33],
      ],
    },
  ],
  carcass: [
    ...Array.from({ length: RIBS }, (_, i) => ({ ...rib(i), pair: true })),
    {
      field: girdle,
      pair: true,
      box: [
        [-0.32, 0.06, -0.01],
        [0, 0.275, 0.13],
      ],
    },
    {
      field: spine,
      box: [
        [-0.35, 0.02, -0.03],
        [0.36, 0.16, 0.03],
      ],
    },
    {
      field: pelvicBone,
      pair: true,
      box: [
        [-0.04, 0.035, 0],
        [0.33, 0.145, 0.14],
      ],
    },
    {
      field: sternum,
      box: [
        [-0.26, 0.19, -0.07],
        [0.22, 0.375, 0.07],
      ],
    },
  ],
};
