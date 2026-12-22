import type { BufferGeometry } from "three";
import { meshSolid, mirrored, type SolidPiece } from "../plate/solid";
import { BONES, CARCASS, PIECES, SLICES, WHOLE, type PieceName } from "./bird";

/** The bird, meshed once per visit. The two sides are one another's mirror image. */
export interface BirdModel {
  whole: SolidPiece;
  carcass: SolidPiece;
  /** Near side (z > 0), then far side. */
  pieces: Record<PieceName, [SolidPiece, SolidPiece]>;
  bones: Record<"thigh" | "drum" | "wing", [BufferGeometry[], BufferGeometry[]]> & { carcass: BufferGeometry[] };
}

const STEP = 0.0095;
const BONE_STEP = 0.0055;

/** Lets the page breathe between two pieces. */
export const breathe = () => new Promise<void>((done) => setTimeout(done));

let model: Promise<BirdModel> | undefined;

async function build(): Promise<BirdModel> {
  const mesh = async (o: { faces: Parameters<typeof meshSolid>[0]; box: Parameters<typeof meshSolid>[1] }) => {
    await breathe();
    return meshSolid(o.faces, o.box, STEP);
  };
  const two = (s: SolidPiece): [SolidPiece, SolidPiece] => [s, mirrored(s)];
  const whole = await mesh(WHOLE);
  const carcass = await mesh(CARCASS);
  const pieces = {
    thigh: two(await mesh(PIECES.thigh)),
    drum: two(await mesh(PIECES.drum)),
    wing: two(await mesh(PIECES.wing)),
    breast: two(await mesh(PIECES.breast)),
  };
  const bones: BirdModel["bones"] = { thigh: [[], []], drum: [[], []], wing: [[], []], carcass: [] };
  for (const name of ["thigh", "drum", "wing", "carcass"] as const) {
    for (const b of BONES[name]) {
      await breathe();
      const near = meshSolid([{ field: b.field, kind: 0 }], b.box, BONE_STEP);
      if (name !== "carcass") {
        bones[name][0].push(near.geometry);
        bones[name][1].push(mirrored(near).geometry);
      } else {
        bones.carcass.push(near.geometry);
        if (b.pair) bones.carcass.push(mirrored(near).geometry);
      }
    }
  }
  return { whole, carcass, pieces, bones };
}

export const loadBird = () => (model ??= build());

let slices: Promise<Array<[SolidPiece, SolidPiece]>> | undefined;
/** The slices of a roasted breast, on top of the bird. */
export const loadSlices = () =>
  (slices ??= (async () => {
    const out: Array<[SolidPiece, SolidPiece]> = [];
    for (const s of SLICES) {
      await breathe();
      const near = meshSolid(s.faces, s.box, STEP);
      out.push([near, mirrored(near)]);
    }
    return out;
  })());
