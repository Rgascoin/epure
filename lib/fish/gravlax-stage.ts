import { CircleGeometry, Group, Vector3 } from "three";
import type { Vec3 } from "./body";
import { slanted } from "./fillet";
import { FilletStage, type FilletPart, type FilletPose } from "./fillet-stage";
import { type Grip, type StepScene, Part, carry, clamp, easeInOut, phase } from "../plate/plate-stage";
import { type FishStageOptions } from "./fish-plate";

/**
 * « Trancher un saumon gravlax »: a cured piece, dill side up, its tail end
 * towards the cook. Every slice is a solid cut out of the piece by a blade
 * held almost flat; it leaves the skin behind and lands on a plate.
 */

interface GravlaxPose extends FilletPose {
  /** The first, uneven slice (l'entame) taken off. */
  opening: number;
  /** Slices taken so far. */
  slices: number;
  /** The plate they are laid on. */
  dish: number;
}

const FROM = 0.42;
const TO = 0.7;
const SLICES = 6;
/** Angle of the blade with the board, and where the first slice meets the skin. */
const ANGLE = 0.4;
const FIRST = 0.672;
const THICK = 0.0098;
/** The skin, and the brown muscle under it, stay on the board. */
const FLOOR = 0.26;
const DISH: Vec3 = [-0.33, 0, 0.01];

export class GravlaxStage extends FilletStage<GravlaxPose> {
  private readonly block = new Group();
  private readonly core: FilletPart;
  private readonly opening: FilletPart;
  private readonly slices: FilletPart[] = [];
  private readonly dish = new Part();

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: FishStageOptions) {
    super(canvas, host, options, { size: [0.62, 0.4, 0.045], at: [-0.07, -0.003, 0] });
    this.knifeSize = 1;
    const { shape } = this;
    const cot = 1 / Math.tan(ANGLE);
    const plane = (i: number) => slanted(shape, FIRST - i * THICK, cot);
    // The tail end towards the cook: along the fillet becomes along the depth of the board.
    this.block.rotation.y = Math.PI / 2;
    this.block.position.set(0.12, 0, -0.03);
    this.fillet.group.add(this.block);
    this.skin.group.add((this.skinBlock = new Group()));
    this.skinBlock.rotation.copy(this.block.rotation);
    this.skinBlock.position.copy(this.block.position);

    const flesh = { parent: this.block, back: () => 0.05, belly: () => 0.92, floor: FLOOR };
    this.core = this.piece({ ...flesh, name: "bloc", from: () => FROM, to: plane(SLICES), nu: 30, seams: ["to"] });
    this.opening = this.piece({ ...flesh, name: "entame", from: plane(0), to: () => TO, nu: 14, seams: ["from"] });
    for (let i = 0; i < SLICES; i++)
      this.slices.push(this.piece({ ...flesh, name: `tranche-${i + 1}`, from: plane(i + 1), to: plane(i), nu: 4 }));
    // What stays on the skin.
    const under = { parent: this.block, back: () => 0.05, belly: () => 0.92, ceiling: FLOOR };
    this.piece({ ...under, from: () => FROM, to: () => TO, nu: 40 });
    this.skinSheet({ from: () => FROM, to: () => TO, back: 0.05, belly: 0.92, name: "peau" }, this.skinBlock);
    for (const p of [this.core, this.opening, ...this.slices]) p.flesh.uniforms.uHerbs.value = 1;

    /* -------------------------------- plate ------------------------------- */
    const disc = (r: number, y: number, colour: string, order: number) => {
      const m = this.mesh(new CircleGeometry(r, 72), this.dish.add(this.fill(colour)), this.dish.group, order);
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
    };
    disc(0.185, 0.003, "#fbf8f1", -3);
    disc(0.142, 0.004, "#f1ece1", -2);
    const ring = (r: number, y: number): Vec3[] =>
      Array.from({ length: 73 }, (_, i) => {
        const a = (i / 72) * Math.PI * 2;
        return [r * Math.cos(a), y, r * Math.sin(a)];
      });
    this.strokes([ring(0.185, 0.0034)], this.dish.add(this.ink(1.6)), this.dish.group, -1);
    this.strokes([ring(0.142, 0.0044)], this.dish.add(this.ink(0.9)), this.dish.group, -1);
    this.dish.group.position.set(...DISH);
    this.pieces.set("assiette", this.dish.group);
    this.scene.add(this.dish.group);

    this.steps = this.script();
    this.start();
  }

  private skinBlock: Group;

  /** The blade in the plane of the cut, `t` from the flesh side (0) to the skin (1); `i` is the slice. */
  private slicing(i: number, t: number): Grip {
    const { shape } = this;
    const at = FIRST - i * THICK;
    const y = (1 - t) * 0.062 + t * FLOOR * 0.045;
    // Fish space to the board: the head is away from the cook, the tail towards them.
    const z = this.block.position.z - (shape.x(at) + y / Math.tan(ANGLE));
    // One long stroke, handle first.
    const pull = 0.05 * Math.sin(t * Math.PI * 1.5);
    return {
      tip: new Vector3(-0.075 + pull, y + 0.003, z),
      handle: new Vector3(1, 0.02, 0),
      edge: new Vector3(0, -Math.sin(ANGLE), Math.cos(ANGLE)),
    };
  }

  private script(): StepScene<GravlaxPose>[] {
    const aside: Grip = {
      tip: new Vector3(-0.13, 0.014, 0.33),
      handle: new Vector3(1, 0, 0.03).normalize(),
      edge: new Vector3(0, 0, -1),
    };
    const base: GravlaxPose = {
      ...this.basePose(),
      ...aside,
      pins: 1,
      opening: 0,
      slices: 0,
      dish: 1,
      target: new Vector3(-0.06, 0, 0.03),
      polar: 0.7,
      width: 0.98,
      height: 0.68,
    };
    return [
      // 1. Poser le morceau
      { start: { ...base, dish: 0, target: new Vector3(0.09, 0, 0.06), width: 0.8, height: 0.62 } },
      // 2. Entamer côté queue
      {
        start: {
          ...base,
          ...this.slicing(0, 0),
          dish: 0,
          target: new Vector3(0.09, 0, 0.06),
          width: 0.82,
          height: 0.62,
        },
        gesture: {
          duration: 3200,
          linear: true,
          apply: (pose, t) => {
            const cut = phase(t, 0.05, 0.62);
            pose.opening = phase(t, 0.64, 1);
            this.hold(pose, this.slicing(0, cut));
          },
        },
      },
      // 3. Trancher en biais
      {
        start: { ...base, opening: 2, ...this.slicing(1, 0) },
        gesture: {
          duration: 9000,
          linear: true,
          apply: (pose, t) => {
            const f = clamp(t / 0.92, 0, 1) * SLICES;
            const i = Math.min(SLICES - 1, Math.floor(f));
            const local = f - i;
            pose.slices = i + phase(local, 0.45, 1);
            const down = phase(local, 0.02, 0.5);
            const next = Math.min(SLICES, i + 2);
            if (local < 0.62) this.hold(pose, this.slicing(i + 1, down));
            else if (i < SLICES - 1)
              carry(pose, this.slicing(i + 1, 1), this.slicing(next, 0), phase(local, 0.62, 1), 0.04);
            else carry(pose, this.slicing(SLICES, 1), aside, phase(t, 0.94, 1), 0.06);
          },
        },
      },
      // 4. Dresser
      {
        start: {
          ...base,
          opening: 2,
          slices: SLICES,
          target: new Vector3(-0.15, 0, 0.0),
          polar: 0.5,
          width: 0.82,
          height: 0.56,
        },
      },
    ];
  }

  protected arrange(p: GravlaxPose, xray: number) {
    this.placeWhole(p, xray);
    this.dish.apply(p.dish, 0);

    const { shape } = this;
    // Lays a slice flat: turned about the line where the blade met the skin, then carried to `to`.
    const lay = (piece: FilletPart, at: number, k: number, to: Vector3, yaw: number) => {
      const g = piece.group;
      const e = easeInOut(clamp(k, 0, 1));
      const x = shape.x(at);
      g.rotation.set(0, yaw * e, -ANGLE * e, "YXZ");
      // The pivot stays put while the piece turns, then travels.
      const pivot = new Vector3(x, 0, 0).applyEuler(g.rotation);
      const goal = to
        .clone()
        .sub(this.block.position)
        .applyAxisAngle(UP, -Math.PI / 2);
      g.position.set(x, 0, 0).lerp(goal, e).sub(pivot);
      g.position.y += 0.09 * Math.sin(Math.PI * e);
      piece.contour.visible = k > 0.002;
    };
    lay(this.opening, FIRST, Math.min(1, p.opening), new Vector3(0.06, 0.003, 0.29), 0.12);
    this.opening.group.visible = p.opening < 1.9;
    this.slices.forEach((slice, i) => {
      const fan = i - (SLICES - 1) / 2;
      const to = new Vector3(DISH[0] + 0.012 + 0.01 * fan, 0.0085 + 0.0044 * i, DISH[2] - 0.012 + 0.03 * fan + 0.055);
      lay(slice, FIRST - i * THICK, p.slices - i, to, 0.12 * fan);
    });
    if (this.core.seams) this.core.seams.visible = p.opening > 0.001;
    if (this.opening.seams) this.opening.seams.visible = p.opening > 0.001;
  }
}

const UP = new Vector3(0, 1, 0);
