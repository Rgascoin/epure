import { Group, Vector3 } from "three";
import { type Grip, type StepScene, clamp, easeInOut, phase, type Vec3 } from "../plate/plate-stage";
import type { SolidPiece } from "../plate/solid";
import { BirdStage, WINGS, type BirdPose, type BirdStageOptions, type SideName } from "./bird-stage";
import { SLICES, SLICE_LEAN } from "./bird";

/**
 * « Découper une volaille rôtie »: the same bird out of the oven. The joints
 * give way by themselves; the breasts are sliced across once off the bone.
 */

export interface RoastStageOptions extends BirdStageOptions {
  /** The slices of a breast, near side then far side, from the tail end to the neck. */
  slices: Array<[SolidPiece, SolidPiece]>;
}

export class RoastStage extends BirdStage {
  private readonly slices: Record<SideName, Array<{ group: Group; cuts: { visible: boolean } }>> = { a: [], b: [] };

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: RoastStageOptions) {
    super(canvas, host, options, "roast");
    WINGS.forEach((side, i) => {
      const onCut = ([x, y]: Vec3) =>
        SLICES.slice(0, -1).some((s) => Math.abs(x - s.x - (y - 0.27) * SLICE_LEAN) < 0.002);
      for (const s of options.slices) this.slices[side].push(this.addSlice(`breast_${side}`, s[i], onCut));
    });
    this.asides();
    this.tally({ breast: -0.6, thigh: 0.06, drum: 0.44, wing: 0.8 }, [0.45, 0.07]);
    this.steps = this.script();
    this.start();
  }

  /** The blade across the breast set aside, in the plane of one slice: `k` runs from the skin to the board. */
  private slicing(i: number, far: boolean): (k: number) => Grip {
    const { x } = SLICES[Math.min(i, SLICES.length - 2)];
    const s = far ? -1 : 1;
    const { at, turn } = this.rigs.get("breast_a")!.frames[2];
    const back = turn.clone().invert();
    /** Where the plane of the slice passes, for a height and a depth on the board. */
    const on = (y: number, z: number) => {
      const p = new Vector3(0, y, z).sub(at).applyQuaternion(back);
      return new Vector3(x + (p.y - 0.27) * SLICE_LEAN + at.x, y, z);
    };
    return (k) => {
      const y = 0.25 - 0.235 * k;
      const tip = on(y, 0.34 + 0.05 * k);
      const handle = on(y + 0.03, 0.64 + 0.05 * k).sub(tip);
      const edge = on(y - 0.2, 0.34 + 0.05 * k).sub(tip);
      for (const v of [tip, handle, edge]) v.z *= s;
      return { tip, handle: handle.normalize(), edge: edge.normalize() };
    };
  }

  protected arrange(p: BirdPose, xray: number) {
    super.arrange(p, xray);
    // Cut slices lean away from the breast one after the other, like a hand of cards.
    for (const side of WINGS) {
      const done = p[`slices_${side}`] * (SLICES.length - 1);
      const rig = this.rigs.get(`breast_${side}`)!;
      const cut = done > 0.001;
      rig.solid.visible &&= !cut;
      rig.hull.visible &&= !cut;
      if (cut) for (const e of rig.edges) e.lines.visible = false;
      this.slices[side].forEach((slice, i) => {
        slice.group.visible = cut;
        slice.cuts.visible = done > i - 0.99;
        let open = 0;
        for (let j = i; j < SLICES.length - 1; j++) open += easeInOut(clamp(done - j, 0, 1));
        slice.group.position.set(0.016 * open, 0, 0);
      });
    }
  }

  private script(): StepScene<BirdPose>[] {
    const base = this.basePose();
    const { rest } = this;
    const [knee, kneeFar] = [this.onKnee(), this.onKnee(true)];
    const legsOff: Partial<BirdPose> = { cutLeg: 1, thigh_a: 2, drum_a: 2, thigh_b: 2, drum_b: 2 };
    const split: Partial<BirdPose> = { ...legsOff, cutKnee: 1, thigh_a: 3, drum_a: 3, thigh_b: 3, drum_b: 3 };
    const winged: Partial<BirdPose> = { ...split, cutWing: 1, wing_a: 2, wing_b: 2 };
    const boned: Partial<BirdPose> = { ...winged, cutBreast: 1, breast_a: 2, breast_b: 2 };
    const wide = { target: new Vector3(0.03, 0.03, 0.06), polar: 0.7, width: 1.95, height: 1.3 };
    const count = SLICES.length - 1;

    return [
      // 1. Laisser reposer
      {
        start: { ...base, azimuth: 0.28, polar: 0.88, target: new Vector3(0.02, 0.13, 0.12), width: 1.2, height: 0.82 },
      },
      // 2. Détacher les cuisses
      {
        start: {
          ...base,
          ...this.onLeg()(0),
          ...wide,
          azimuth: 0.2,
          target: new Vector3(0.1, 0.05, 0.06),
          width: 1.75,
          height: 1.2,
        },
        gesture: {
          duration: 8200,
          linear: true,
          apply: (pose, t) => {
            pose.cutLeg = phase(t, 0.02, 0.2);
            this.legs(pose, "a", phase(t, 0.2, 0.32) + phase(t, 0.42, 0.56));
            this.legs(pose, "b", phase(t, 0.74, 0.8) + phase(t, 0.88, 1));
            this.strokesOf(pose, t, [
              [0.02, 0.2, this.onLeg()],
              [0.3, 0.44, this.onHip()],
              [0.56, 0.74, this.onLeg(true)],
              [0.8, 0.9, this.onHip(true)],
              [0.98, 1, rest],
            ]);
          },
        },
      },
      // 3. Séparer le pilon du haut de cuisse
      {
        start: {
          ...base,
          ...legsOff,
          ...knee(0),
          target: new Vector3(0.6, 0.02, 0.4),
          polar: 0.55,
          width: 1,
          height: 0.76,
        },
        gesture: {
          duration: 5200,
          linear: true,
          apply: (pose, t) => {
            pose.cutKnee = phase(t, 0.03, 0.4);
            this.legs(pose, "a", 2 + phase(t, 0.42, 0.62));
            this.legs(pose, "b", 2 + phase(t, 0.84, 1));
            this.strokesOf(pose, t, [
              [0.03, 0.4, knee],
              [0.62, 0.84, kneeFar],
              [0.98, 1, rest],
            ]);
          },
        },
      },
      // 4. Détacher les ailes
      {
        start: {
          ...base,
          ...split,
          ...this.onWing()(0),
          target: new Vector3(-0.14, 0.03, 0.13),
          azimuth: -0.25,
          polar: 0.72,
          width: 1.6,
          height: 1.24,
        },
        gesture: {
          duration: 6000,
          linear: true,
          apply: (pose, t) => {
            pose.cutWing = phase(t, 0.02, 0.26);
            pose.wing_a = phase(t, 0.26, 0.36) + phase(t, 0.36, 0.52);
            pose.wing_b = phase(t, 0.76, 0.84) + phase(t, 0.84, 1);
            this.strokesOf(pose, t, [
              [0.02, 0.28, this.onWing()],
              [0.56, 0.76, this.onWing(true)],
              [0.96, 1, rest],
            ]);
          },
        },
      },
      // 5. Lever les blancs
      {
        start: {
          ...base,
          ...winged,
          ...this.onKeel()(0),
          azimuth: 0.1,
          target: new Vector3(0, 0.05, 0.06),
          polar: 0.7,
          width: 1.78,
          height: 1.2,
        },
        gesture: {
          duration: 8600,
          linear: true,
          apply: (pose, t) => {
            pose.cutBreast = phase(t, 0.02, 0.2);
            pose.breast_a = phase(t, 0.26, 0.38) + phase(t, 0.4, 0.54);
            pose.breast_b = phase(t, 0.76, 0.86) + phase(t, 0.86, 1);
            this.strokesOf(pose, t, [
              [0.02, 0.2, this.onKeel()],
              [0.26, 0.4, this.onRibs()],
              [0.54, 0.68, this.onKeel(true)],
              [0.74, 0.86, this.onRibs(true)],
              [0.98, 1, rest],
            ]);
          },
        },
      },
      // 6. Trancher les blancs
      {
        start: {
          ...base,
          ...boned,
          away: 1,
          ...this.slicing(0, false)(0),
          target: new Vector3(0.05, 0.04, 0.4),
          azimuth: 0.35,
          polar: 0.78,
          width: 1.12,
          height: 0.82,
        },
        gesture: {
          duration: 1000 * count + 1200,
          linear: true,
          apply: (pose, t) => {
            const f = clamp(t / 0.86, 0, 1) * count;
            const i = Math.min(count - 1, Math.floor(f));
            const local = f - i;
            pose.slices_a = (i + phase(local, 0.55, 1)) / count;
            pose.slices_b = phase(t, 0.86, 1);
            const grip = this.slicing(i, false);
            this.strokesOf(
              pose,
              local,
              [
                [0, 0.55, grip],
                [0.98, 1, i < count - 1 ? () => this.slicing(i + 1, false)(0) : () => grip(0)],
              ],
              0.03,
            );
            if (t > 0.86)
              this.strokesOf(pose, t, [
                [0.85, 0.86, () => grip(0)],
                [0.98, 1, rest],
              ]);
          },
        },
      },
      // 7. Servir, selon la volaille
      {
        start: { ...base, ...boned, away: 1, slices_a: 1, slices_b: 1, ...wide, polar: 0.56, width: 2.1 },
        gesture: {
          duration: 2600,
          linear: true,
          apply: (pose, t) => {
            this.gather(pose, t);
            this.hold(pose, rest());
          },
        },
      },
    ];
  }
}
