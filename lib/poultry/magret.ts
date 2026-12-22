import { Float32BufferAttribute } from "three";
import type { Vec3 } from "../plate/plate-stage";
import {
  ellipsoid,
  half,
  limb,
  melt,
  meshSolid,
  both,
  outside,
  project,
  type Face,
  type Field,
  type SolidPiece,
} from "../plate/solid";
import { breathe } from "./model";

/**
 * Le magret: the breast of a fattened duck, a thick muscle under a layer of
 * fat and its skin. Described lying on its skin, flesh up.
 *
 * x runs from the thick end (negative) to the thin one, y goes up from the
 * skin (0) through the fat to the flesh, z runs across. 1 is about 30 cm.
 */

/** Top of the layer of fat. */
export const FAT = 0.024;
const flatten =
  (f: Field): Field =>
  (x, _y, z) =>
    f(x, 0, z);
const outline = flatten(
  melt(0.09, ellipsoid([-0.07, 0, 0], [0.235, 1, 0.142]), ellipsoid([0.13, 0, 0.022], [0.19, 1, 0.09])),
);
const muscle = melt(
  0.05,
  ellipsoid([-0.07, FAT, 0], [0.235, 0.07, 0.142]),
  ellipsoid([0.13, FAT, 0.022], [0.19, 0.052, 0.09]),
);
/** A slab of fat under the muscle, `by` wider than it. */
const slab =
  (by: number): Field =>
  (x, y, z) => {
    const [a, b] = [outline(x, 0, z) - by + 0.008, Math.abs(y - FAT / 2) - FAT / 2 + 0.008];
    return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - 0.008;
  };
const above = half([0, FAT * 0.4, 0], [0, -1, 0]);
/** Once trimmed: the fat stops flush with the flesh. */
export const magret: Field = melt(0.008, both(muscle, above), slab(0.002));
const untrimmed = slab(0.028);

/** 0: the outside, 1: a slice, 2: a strip of fat. */
const face = (field: Field, kind: number): Face => ({ field, kind });
const BOX: [Vec3, Vec3] = [
  [-0.35, -0.005, -0.19],
  [0.36, 0.11, 0.19],
];
const trimming = (side: 1 | -1): Face[] => [
  face(untrimmed, 2),
  face(outside(slab(0.004)), 3),
  face(outside(magret), 3),
  face(half([0, 0, 0.012], [0, 0, -side]), 3),
];

/** Slices on the bias, about 1 cm thick. */
export const LEAN = 0.62;
export const CUTS = Array.from({ length: 11 }, (_, i) => 0.225 - i * 0.041);
const plane = (x: number, towards: 1 | -1) => half([x, 0.04, 0], [towards, -towards * LEAN, 0]);

/** The white sinew on the flesh side, near the thin end. */
export const NERVE = [0, 1, 2, 3].map((i): Vec3 => {
  const p = project([0.02 + 0.05 * i, 0.09, 0.018 + 0.005 * i], [magret, (x) => x - 0.02 - 0.05 * i], 12);
  return [p[0], p[1] + 0.001, p[2]];
});

export interface MagretModel {
  body: SolidPiece;
  trimmings: SolidPiece[];
  nerve: SolidPiece;
  /** From the thin end to the thick one. */
  slices: SolidPiece[];
}

/** How deep under the outside each point of a piece lies: a cooked slice is rosier at its heart. */
function withDepth(piece: SolidPiece): SolidPiece {
  const at = piece.geometry.getAttribute("position");
  const deep = Array.from({ length: at.count }, (_, i) => -magret(at.getX(i), at.getY(i), at.getZ(i)));
  piece.geometry.setAttribute("deep", new Float32BufferAttribute(deep, 1));
  return piece;
}

const STEP = 0.0085;
let model: Promise<MagretModel> | undefined;

async function build(): Promise<MagretModel> {
  const mesh = async (faces: Face[], box = BOX, step = STEP) => {
    await breathe();
    return withDepth(meshSolid(faces, box, step));
  };
  const slices: SolidPiece[] = [];
  for (let i = 0; i <= CUTS.length; i++) {
    const faces = [face(magret, 0)];
    if (i > 0) faces.push(face(plane(CUTS[i - 1], 1), 1));
    if (i < CUTS.length) faces.push(face(plane(CUTS[i], -1), 1));
    const box: [Vec3, Vec3] = [
      [i < CUTS.length ? CUTS[i] - 0.05 : BOX[0][0], BOX[0][1], BOX[0][2]],
      [i > 0 ? CUTS[i - 1] + 0.06 : BOX[1][0], BOX[1][1], BOX[1][2]],
    ];
    slices.push(await mesh(faces, box, 0.0065));
  }
  return {
    body: await mesh([face(magret, 0)]),
    trimmings: [await mesh(trimming(1), BOX, 0.0065), await mesh(trimming(-1), BOX, 0.0065)],
    nerve: await mesh(
      [face(melt(0.002, ...NERVE.slice(1).map((p, i) => limb(NERVE[i], p, 0.0046 - 0.0006 * i))), 0)],
      [
        [0, 0.07, 0],
        [0.18, 0.1, 0.05],
      ],
      0.0025,
    ),
    slices,
  };
}

export const loadMagret = () => (model ??= build());
