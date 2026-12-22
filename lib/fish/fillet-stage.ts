import {
  BackSide,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  MeshBasicMaterial,
  type ShaderMaterial,
  Vector3,
} from "three";
import type { Line2 } from "three/addons/lines/Line2.js";
import type { LineMaterial } from "three/addons/lines/LineMaterial.js";
import type { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import type { Vec3 } from "./body";
import { backCutPath, headCutPath, skinLine, skinPatch } from "./build";
import {
  filletPiece,
  filletPinBones,
  filletShape,
  filletSkin,
  type Across,
  type FilletShape,
  type PieceOptions,
} from "./fillet";
import type { Anchor } from "../gestures/guide";
import { outlineMaterial } from "../plate/outline";
import { filletMaterial, skinMaterial } from "./materials";
import {
  type BasePose,
  type Grip,
  Part,
  SIDES,
  type StepScene,
  carry,
  clamp,
  dir,
  easeInOut,
  phase,
  v3,
} from "../plate/plate-stage";
import { FishPlateStage, type FishStageOptions } from "./fish-plate";

/**
 * What the plates of a fillet share: the whole fish of the first step, with
 * the two cuts the fillet comes from, then the fillet itself, laid skin down
 * on the board and cut into solid pieces (lib/fish/fillet.ts).
 */

export interface FilletPose extends BasePose {
  /** Presence of the whole fish (first step), then of the fillet and of its skin. */
  whole: number;
  fillet: number;
  skin: number;
  /** Share of the pin bones pulled out. */
  pins: number;
}

/** One piece of flesh, with or without its own skin. */
export interface FilletPart {
  group: Group;
  flesh: ShaderMaterial;
  contour: LineMaterial;
  /** Contour of the faces that touch another piece: shown once the two are apart. */
  seams?: LineSegments2;
}

export const FILLET_BOARD = { size: [0.64, 0.44, 0.045], at: [0, -0.003, -0.05] } satisfies {
  size: [number, number, number];
  at: [number, number, number];
};

export abstract class FilletStage<P extends FilletPose> extends FishPlateStage<P> {
  protected readonly shape: FilletShape;
  protected readonly whole = new Part();
  private readonly fins = new Part();
  /** The fillet's flesh, and its skin: each fades as one. */
  protected readonly fillet = new Part();
  protected readonly skin = new Part();
  /** Pieces the notes can follow. */
  protected readonly pieces = new Map<string, Group>();
  protected pinLines: LineSegments2[] = [];
  protected readonly pins: ReturnType<typeof filletPinBones>;
  private readonly wholeCuts: LineMaterial;

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: FishStageOptions, board = FILLET_BOARD) {
    super(canvas, host, options, board);
    this.knifeSize = 0.8;
    this.shape = filletShape(this.body);
    this.pins = filletPinBones(this.shape);
    this.wholeCuts = this.ink(3.4, this.palette.accent);
    this.scene.add(this.fillet.group, this.skin.group);
  }

  /** The whole fish of the first step, on its side, with the cuts that free the fillet. */
  protected drawWhole() {
    const { body, palette, whole } = this;
    const sp = this.options.species;
    const outline = whole.add(this.keep(outlineMaterial(palette, 1.5)), 0.3);
    this.outlines.push(outline);
    const skin = whole.add(this.keep(skinMaterial(palette, sp.scales)), 0.86);
    for (const side of SIDES) {
      const patch = skinPatch(body, { side, from: () => 0, to: () => 1, nu: 96, ns: 24, ease: 1.25 });
      this.mesh(patch, skin, whole.group);
      this.mesh(patch, outline, whole.group, 1);
      const lateral = whole.add(palette.lateral ? this.ink(2.4, palette.lateral) : this.ink(1), 0.55);
      this.strokes([skinLine(body, sp.lateralLine, side, 48)], lateral, whole.group);
      this.path(headCutPath(body, side), this.wholeCuts, whole.group);
      this.path(backCutPath(body, side), this.wholeCuts, whole.group);
    }
    this.drawHead(whole, whole.add(this.ink(1), 0.55));
    this.drawFins(whole, this.fins);
    this.drawBones(whole);
    whole.group.rotation.x = -Math.PI / 2;
    whole.group.position.y = 0.074;
    this.scene.add(whole.group);
  }

  /** A solid piece of flesh, in its own group. */
  protected piece(
    o: PieceOptions & { name?: string; part?: Part; parent?: Group; flesh?: ShaderMaterial },
  ): FilletPart {
    const part = o.part ?? this.fillet;
    const sp = this.options.species;
    const { geometry, contour, seams: hidden } = filletPiece(this.shape, o);
    const flesh =
      o.flesh ??
      part.add(
        this.keep(filletMaterial(this.palette, { leaves: sp.vertebrae * 0.72, cavityTo: sp.cavity.to })),
        this.palette.ghost,
      );
    const line = part.add(this.ink(1.5), 0.2);
    const group = new Group();
    this.mesh(geometry, flesh, group);
    this.strokes(contour, line, group);
    const seams = hidden.length ? this.strokes(hidden, line, group) : undefined;
    if (seams) seams.visible = false;
    (o.parent ?? part.group).add(group);
    if (o.name) this.pieces.set(o.name, group);
    return { group, flesh, contour: line, seams };
  }

  /** The skin under a stretch of fillet: painted below, silvery on its inner side. */
  protected skinSheet(
    o: { from: Across; to: Across; back?: number; belly?: number; nu?: number; name?: string; part?: Part },
    parent?: Group,
  ): Group {
    const part = o.part ?? this.skin;
    const { geometry, contour } = filletSkin(this.shape, o);
    const group = new Group();
    this.mesh(geometry, part.add(this.keep(skinMaterial(this.palette, this.options.species.scales)), 0.86), group);
    const inner = part.add(
      this.keep(new MeshBasicMaterial({ color: this.palette.inner, side: BackSide, transparent: true })),
      0.6,
    );
    this.mesh(geometry, inner, group);
    this.strokes(contour, part.add(this.ink(1.4), 0.2), group);
    (parent ?? part.group).add(group);
    if (o.name) this.pieces.set(o.name, group);
    return group;
  }

  /** The row of pin bones: a short line in the flesh, and the point that shows. */
  protected drawPins(parent: Group) {
    const inside = this.fillet.add(this.ink(1.4));
    const shown = this.fillet.add(this.ink(3.6));
    this.boneInks.push(inside);
    // Tail first: drawing fewer of them removes the bones from the head, as the pliers do.
    const bones = [...this.pins.bones].reverse();
    const tips = [...this.pins.tips].reverse().map((p): Vec3[] => [
      [p[0] - 0.0012, p[1] - 0.003, p[2]],
      [p[0] + 0.0012, p[1], p[2]],
    ]);
    this.pinLines = [this.strokes(bones, inside, parent, 5), this.strokes(tips, shown, parent, 5)];
  }

  protected placeWhole(p: P, xray: number) {
    this.paleBones = p.whole * xray;
    this.whole.apply(p.whole, xray);
    this.fins.apply(p.whole, xray);
    this.wholeCuts.opacity = p.whole * (1 - 0.4 * xray);
    this.fillet.apply(p.fillet, xray);
    this.skin.apply(p.skin, xray);
    for (const line of this.pinLines) {
      const total = line.geometry.attributes.instanceStart.count;
      const left = Math.round(total * (1 - clamp(p.pins, 0, 1)));
      line.geometry.instanceCount = left;
      line.visible = left > 0;
    }
  }

  /** A mesh from loose triangles, for flat trimmings. */
  protected triangles(points: Vec3[]) {
    const geometry = this.keep(new BufferGeometry());
    geometry.setAttribute("position", new Float32BufferAttribute(points.flat(), 3));
    return geometry;
  }

  /** A flat strip between the two halves of a closed outline. */
  protected ribbon(outline: Vec3[]) {
    const n = outline.length / 2;
    const quads: Vec3[] = [];
    for (let i = 0; i < n - 1; i++) {
      const [a, b, c, d] = [outline[i], outline[i + 1], outline[2 * n - 1 - i], outline[2 * n - 2 - i]];
      quads.push(a, b, c, b, d, c);
    }
    return this.triangles(quads);
  }

  protected cut(points: Vec3[], ink: LineMaterial, parent: Group): Line2 {
    return this.path(points, ink, parent);
  }

  protected locate(a: Exclude<Anchor, { on: "knife" }>, out: Vector3) {
    if (a.on === "board") out.set(a.x, a.y, a.z);
    else if (a.on === "skin") {
      out.set(...this.body.onSkin(a.u, a.y, a.side ?? 1, 0.002));
      this.whole.group.localToWorld(out);
    } else if (a.on === "median") {
      out.set(this.body.x(a.u), a.y, 0.002);
      this.whole.group.localToWorld(out);
    } else if (a.on === "filet") {
      const p = this.shape.at(a.u, a.b, a.h ?? 1);
      out.set(...p);
      const group = a.piece ? this.pieces.get(a.piece) : undefined;
      (group ?? this.fillet.group).localToWorld(out);
    }
  }

  /* -------------------------------- poses --------------------------------- */

  /** Tools laid on the cook's side of the board. */
  protected readonly rest: Grip = {
    tip: new Vector3(-0.2, 0.014, 0.305),
    handle: dir(1, 0, 0.05),
    edge: new Vector3(0, 0, -1),
  };

  protected basePose(): FilletPose {
    return {
      whole: 0,
      fillet: 1,
      skin: 1,
      pins: 0,
      board: 1,
      tool: 0,
      grip: 0,
      tip: this.rest.tip.clone(),
      handle: this.rest.handle.clone(),
      edge: this.rest.edge.clone(),
      target: new Vector3(0, 0, 0.05),
      azimuth: 0,
      polar: 0.56,
      width: 1.02,
      height: 0.72,
    };
  }

  /** First step: the fish alone, like a plate in a book, the knife under it. */
  protected wholeScene(base: P): StepScene<P> {
    return {
      start: {
        ...base,
        whole: 1,
        fillet: 0,
        skin: 0,
        board: 0,
        tip: new Vector3(-0.2, 0, 0.32),
        target: new Vector3(0, 0, 0.055),
        polar: 0.1,
        width: 1.36,
        height: 0.84,
      },
    };
  }

  protected hold(pose: P, g: Grip) {
    pose.tip.copy(g.tip);
    pose.handle.copy(g.handle);
    pose.edge.copy(g.edge);
  }

  /** The blade standing across the fillet, `y` above the board, its tip past the back. */
  protected acrossGrip(u: number, y: number, z = -0.16): Grip {
    return { tip: new Vector3(this.shape.x(u), y, z), handle: dir(0, 0.1, 1), edge: dir(0, -1, 0.1) };
  }

  /** The point of the blade drawn along the fillet. */
  protected alongGrip(tip: Vector3): Grip {
    return { tip, handle: dir(0.5, 0.5, 0.7), edge: dir(0, -1, -0.25) };
  }

  /** The blade nearly flat across the fillet; `towards` is +1 for the head, −1 for the tail. */
  protected flatGrip(x: number, y: number, towards: 1 | -1): Grip {
    return { tip: new Vector3(x, y, -0.165), handle: dir(0, 0.06, 1), edge: dir(towards, -0.12, 0) };
  }

  protected readonly pull = new Vector3(0.024, 0.04, 0);
  protected pinchGrip(tip: Vector3): Grip {
    return { tip, handle: dir(0.75, 0.5, 0.43), edge: dir(-0.14, -0.52, 0.84) };
  }

  /** Désarêter: the pliers take the bones one after the other, from the head to the tail. */
  protected pinScene(start: P, each: number): StepScene<P> {
    const tips = this.pins.tips.map(v3);
    const above = tips[0].clone().add(new Vector3(0.03, 0.07, 0.02));
    const n = tips.length;
    const out = new Vector3();
    return {
      start: { ...start, tool: 1, ...this.pinchGrip(above) },
      gesture: {
        duration: each * n + 900,
        linear: true,
        apply: (pose, t) => {
          const f = clamp(t / 0.88, 0, 1) * n;
          const i = Math.min(n - 1, Math.floor(f));
          const local = f >= n ? 1 : f - i;
          const from = i === 0 ? above : tips[i - 1].clone().add(this.pull);
          const gripped = local >= 0.45;
          pose.pins = (i + (gripped ? 1 : 0)) / n;
          pose.grip = gripped && t < 0.9 ? 1 : 0;
          if (!gripped) carry(pose, this.pinchGrip(from), this.pinchGrip(tips[i]), easeInOut(local / 0.45), 0.01);
          else {
            out.copy(tips[i]).addScaledVector(this.pull, easeInOut((local - 0.45) / 0.55));
            this.hold(pose, this.pinchGrip(out));
            if (t > 0.88) carry(pose, this.pinchGrip(tips[n - 1].clone().add(this.pull)), this.rest, phase(t, 0.88, 1));
          }
        },
      },
    };
  }
}
