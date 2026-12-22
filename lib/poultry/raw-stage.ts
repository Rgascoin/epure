import { Vector3 } from "three";
import { type StepScene, phase } from "../plate/plate-stage";
import { BirdStage, type BirdPose, type BirdStageOptions } from "./bird-stage";

/**
 * « Découper un poulet en 8 morceaux »: the raw bird, taken apart joint by
 * joint. The near side shows each gesture slowly, the far side repeats it.
 */

export class RawChickenStage extends BirdStage {
  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: BirdStageOptions) {
    super(canvas, host, options, "raw");

    this.asides();
    this.tally({ breast: -0.6, thigh: -0.09, drum: 0.31, wing: 0.7 }, [0.45, 0.07]);
    this.steps = this.script();
    this.start();
  }

  private script(): StepScene<BirdPose>[] {
    const base = this.basePose();
    const { rest } = this;
    const [knee, kneeFar] = [this.onKnee(), this.onKnee(true)];
    const legsOff: Partial<BirdPose> = { cutLeg: 1, thigh_a: 2, drum_a: 2, thigh_b: 2, drum_b: 2 };
    const split: Partial<BirdPose> = { ...legsOff, cutKnee: 1, thigh_a: 3, drum_a: 3, thigh_b: 3, drum_b: 3 };
    const winged: Partial<BirdPose> = { ...split, cutWing: 1, wing_a: 2, wing_b: 2 };
    const wide = { target: new Vector3(0.03, 0.03, 0.06), polar: 0.7, width: 1.95, height: 1.3 };

    return [
      // 1. Prendre ses repères
      {
        start: { ...base, azimuth: 0.28, polar: 0.88, target: new Vector3(0.02, 0.13, 0.12), width: 1.2, height: 0.82 },
      },
      // 2. Inciser la peau de la cuisse
      {
        start: {
          ...base,
          ...this.onLeg()(0),
          azimuth: 0.3,
          polar: 0.78,
          target: new Vector3(0.06, 0.18, 0.06),
          width: 1.06,
          height: 0.78,
        },
        gesture: {
          duration: 2600,
          apply: (pose, t) => {
            pose.cutLeg = t;
            this.hold(pose, this.onLeg()(t));
          },
        },
      },
      // 3. Déboîter la hanche: bare hands
      {
        start: {
          ...base,
          cutLeg: 1,
          tool: 0.5,
          azimuth: 0.42,
          polar: 0.82,
          target: new Vector3(0.06, 0.12, 0.12),
          width: 1.12,
          height: 0.82,
        },
        gesture: { duration: 1800, apply: (pose, t) => this.legs(pose, "a", t) },
      },
      // 4. Lever la cuisse, le sot-l'y-laisse avec
      {
        start: { ...base, cutLeg: 1, thigh_a: 1, drum_a: 1, ...this.onHip()(0), ...wide },
        gesture: {
          duration: 7600,
          linear: true,
          apply: (pose, t) => {
            this.legs(pose, "a", 1 + phase(t, 0.24, 0.44));
            this.legs(pose, "b", phase(t, 0.62, 0.72) + phase(t, 0.82, 1));
            this.strokesOf(pose, t, [
              [0.02, 0.24, this.onHip()],
              [0.46, 0.62, this.onLeg(true)],
              [0.7, 0.82, this.onHip(true)],
              [0.96, 1, rest],
            ]);
          },
        },
      },
      // 5. Séparer le pilon du haut de cuisse
      {
        start: {
          ...base,
          ...legsOff,
          ...knee(0),
          target: new Vector3(0.6, 0.02, 0.4),
          polar: 0.55,
          azimuth: 0,
          width: 1,
          height: 0.76,
        },
        gesture: {
          duration: 5200,
          linear: true,
          apply: (pose, t) => {
            pose.cutKnee = phase(t, 0.03, 0.4);
            pose.thigh_a = pose.drum_a = 2 + phase(t, 0.42, 0.62);
            pose.thigh_b = pose.drum_b = 2 + phase(t, 0.84, 1);
            this.strokesOf(pose, t, [
              [0.03, 0.4, knee],
              [0.62, 0.84, kneeFar],
              [0.98, 1, rest],
            ]);
          },
        },
      },
      // 6. Détacher les ailes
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
      // 7. Lever les blancs
      {
        start: {
          ...base,
          ...winged,
          ...this.onKeel()(0),
          ...wide,
          azimuth: 0.1,
          target: new Vector3(0, 0.05, 0.06),
          width: 1.78,
          height: 1.3,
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
      // 8. Ranger les morceaux, garder la carcasse
      {
        start: {
          ...base,
          ...winged,
          cutBreast: 1,
          breast_a: 2,
          breast_b: 2,
          ...wide,
          azimuth: 0,
          polar: 0.56,
          width: 2.08,
        },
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
