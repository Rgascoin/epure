import {
  BackSide,
  CanvasTexture,
  Group,
  Mesh,
  MeshBasicMaterial,
  type BufferGeometry,
  type Object3D,
  PlaneGeometry,
  type ShaderMaterial,
  Vector3,
} from "three";
import type { Line2 } from "three/addons/lines/Line2.js";
import type { LineMaterial } from "three/addons/lines/LineMaterial.js";
import type { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import type { Side, Vec3 } from "./body";
import {
  backCutPath,
  cutFace,
  edgeFace,
  fleshContour,
  headCutPath,
  medianFace,
  skinLine,
  skinPatch,
  trimPath,
} from "./build";
import type { Anchor } from "../gestures/guide";
import { outlineMaterial } from "../plate/outline";
import { fleshMaterial, skinMaterial } from "./materials";
import {
  type BasePose,
  type Fadable,
  type Grip,
  Part,
  SIDES,
  along,
  carry,
  clamp,
  dir,
  easeInOut,
  phase,
  v3,
} from "../plate/plate-stage";
import { FishPlateStage, type FishStageOptions } from "./fish-plate";

/**
 * The plate of « Lever les filets »: a whole fish laid on a board, and one
 * pose per step of the guide. The fish is made of three pieces a cook
 * separates (the carcass and the two fillets); each fillet can in turn lose
 * its ventral edge, its pin bones and its skin.
 */

interface Pose extends BasePose {
  /** Rotation of the fish about its length: −π/2 shows a flank back up, +π/2 lays it back towards the cook. */
  roll: number;
  /** Turned over for the second fillet: π puts the head on the right, the back still towards the cook. */
  turn: number;
  /** Fins still on (1) or trimmed, ébarbées (0). */
  fins: number;
  /** First fillet in place (0) or lifted and turned flesh up (1); `second` is the same for the other one. */
  fillet: number;
  second: number;
  cutHead: number;
  cutBack: number;
  cutHead2: number;
  cutBack2: number;
  /** The first fillet set aside, on the cook's side of the board. */
  park: number;
  /** Presence of the carcass and of the first fillet: they leave the board for the finishing steps. */
  carcass: number;
  first: number;
  /** The second fillet brought to the middle of the board. */
  focus: number;
  /** Parer: the cut along the ventral edge, then the edge leaving (1) and gone (2). */
  trimCut: number;
  trim: number;
  /** Share of the pin bones pulled out. */
  pins: number;
  /** Lever la peau: the blade travels up to 0.8, then the flesh leaves its skin. */
  peel: number;
}

const BOARD_Y = -0.074;
/** The ventral edge that is trimmed off a fillet starts here, between back (0) and belly (1). */
const SPLIT = 0.8;
/** How far the first fillet is set aside, and the second one brought to the middle. */
const PARK = 0.6;
const FOCUS = 0.29;
const lift = (roll: number) => 0.06 * Math.cos(roll) ** 2;

/** One fillet: its skin and flesh, its ventral edge, its pin bones, and the rig that turns it over. */
interface Fillet {
  side: Side;
  part: Part;
  pivot: Group;
  /** Same coordinates as the fish: what the notes and the paths are measured in. */
  frame: Group;
  strip: Group;
  /** The flesh still on the skin, and the flesh the blade has already freed. */
  meatOn: Group;
  meatFree: Group;
  fleshOn: ShaderMaterial;
  fleshFree: ShaderMaterial;
  sliceFree: ShaderMaterial;
  pins: LineSegments2[];
  /** The contour of the flesh, shown once it has left its skin. */
  contour: LineSegments2;
  trimLine: Line2;
}

export class FishStage extends FishPlateStage<Pose> {
  private readonly carcass = new Part();
  private readonly fins = new Part();
  private readonly first: Fillet;
  private readonly second: Fillet;
  private readonly cutInks: Record<Side, LineMaterial>;
  private readonly cutLines: Record<Side, { head: Line2; back: Line2 }>;
  private readonly trimInk: LineMaterial;
  private readonly shadow: MeshBasicMaterial;
  private readonly hinge: number;
  /** Where the flesh of a fillet starts and ends along the fish, for the blade that lifts the skin. */
  private readonly span: [number, number];

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: FishStageOptions) {
    super(canvas, host, options, { size: [0.9, 0.56, 0.05], at: [0, BOARD_Y, -0.08] });
    const { body, palette } = this;
    const sp = options.species;
    const { headCut, tail } = sp.fillet;
    this.hinge = body.bottom(0.4);
    this.span = [body.x(headCut(0)), body.x(tail)];

    const ink = this.ink.bind(this);
    const mesh = this.mesh.bind(this);
    const strokes = this.strokes.bind(this);
    const path = this.path.bind(this);

    const cavity: [number, number, number, number] = [body.x(sp.cavity.x), sp.cavity.y, sp.cavity.rx, sp.cavity.ry];
    const flesh = (part: Part, shade = 0) =>
      part.add(this.keep(fleshMaterial(palette, { cavity, midline: 0.02, shade })), palette.ghost);
    /** The materials of one piece: each piece fades on its own. */
    const kit = (part: Part) => {
      const outline = part.add(this.keep(outlineMaterial(palette, 1.5)), 0.3);
      this.outlines.push(outline);
      return {
        skin: part.add(this.keep(skinMaterial(palette, sp.scales)), 0.86),
        outline,
        flesh: flesh(part),
        slice: flesh(part, 0.1),
        fine: part.add(ink(1), 0.55),
      };
    };
    const skinMesh = (geometry: BufferGeometry, k: ReturnType<typeof kit>, parent: Object3D, inner?: Fadable) => {
      mesh(geometry, k.skin, parent);
      // After the skin: when the skin turns to tracing paper, only the silhouette of the hull shows.
      mesh(geometry, k.outline, parent, 1);
      // The inner side of the skin, seen once the flesh is off; drawn over the hull it shares its depth with.
      if (inner) mesh(geometry, inner, parent, 2);
    };

    /* ------------------------------ carcass ------------------------------ */
    const carcass = this.carcass;
    const fish = carcass.group;
    const ck = kit(carcass);
    for (const side of SIDES) {
      skinMesh(skinPatch(body, { side, from: () => 0, to: headCut, nu: 30, ns: 20, ease: 1.5 }), ck, fish);
      skinMesh(skinPatch(body, { side, from: () => tail, to: () => 1, nu: 3, ns: 20 }), ck, fish);
      // The slices the two cuts leave on the head and on the tail.
      mesh(cutFace(body, { side, at: headCut, ns: 20, facing: 1 }), ck.slice, fish, -2);
      mesh(cutFace(body, { side, at: () => tail, ns: 20, facing: -1 }), ck.slice, fish, -2);
    }
    // The flesh left on the bones, in the median plane.
    mesh(medianFace(body, { from: headCut, to: () => tail, nu: 48, ns: 14, facing: 1 }), ck.flesh, fish, -2);

    this.drawHead(carcass, ck.fine);
    this.drawFins(carcass, this.fins);
    const bones = this.drawBones(carcass);

    /* ------------------------------ cut lines ----------------------------- */
    const headPaths: Record<Side, Vec3[]> = { 1: headCutPath(body, 1), [-1]: headCutPath(body, -1) };
    const backPaths: Record<Side, Vec3[]> = { 1: backCutPath(body, 1), [-1]: backCutPath(body, -1) };
    this.cutInks = { 1: ink(3.4, palette.accent), [-1]: ink(3.4, palette.accent) };
    this.cutLines = {
      1: {
        head: path(headPaths[1], this.cutInks[1], fish),
        back: path([...backPaths[1]].reverse(), this.cutInks[1], fish),
      },
      [-1]: { head: path(headPaths[-1], this.cutInks[-1], fish), back: path(backPaths[-1], this.cutInks[-1], fish) },
    };
    this.trimInk = ink(3.4, palette.accent);

    /* ------------------------------- fillets ------------------------------ */
    const lateralS = body.sAt(sp.lateralLine[0][0], sp.lateralLine[0][1]);
    const lateral = sp.lateralLine.filter((k) => k[0] > headCut(lateralS) + 0.02);
    const buildFillet = (side: Side): Fillet => {
      const part = new Part();
      const k = kit(part);
      const fleshFree = flesh(part);
      const sliceFree = flesh(part, 0.1);
      const edgeFlesh = flesh(part);
      const inner = part.add(
        this.keep(
          new MeshBasicMaterial({
            color: palette.inner,
            side: BackSide,
            transparent: true,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            polygonOffsetUnits: -1,
          }),
        ),
        0.45,
      );
      const pivot = new Group();
      const frame = new Group();
      const main = new Group();
      const strip = new Group();
      const meatOn = new Group();
      const meatFree = new Group();
      frame.position.set(0, -this.hinge, 0);
      part.group.add(pivot);
      pivot.add(frame);
      frame.add(main, strip);
      main.add(meatOn, meatFree);

      const whole = { side, from: headCut, to: () => tail };
      const back = [0, SPLIT] as const;
      const belly = [SPLIT, 1] as const;
      skinMesh(skinPatch(body, { ...whole, nu: 64, ns: 16, band: back }), k, main, inner);
      skinMesh(skinPatch(body, { ...whole, nu: 64, ns: 4, band: belly }), k, strip, inner);

      // The flesh side, just off the median plane so that it never fights with the carcass's own.
      const face = { from: headCut, to: () => tail, nu: 48, facing: -side as Side, z: side * 0.0008 };
      const meat = this.keep(medianFace(body, { ...face, ns: 12, band: back }));
      // Trimming leaves a slice along the belly: the thickness of the fillet, and of the edge taken off.
      const edge = this.keep(edgeFace(body, { ...whole, at: SPLIT, nu: 48, z: face.z }));
      meatOn.add(new Mesh(meat, k.flesh), new Mesh(edge, k.flesh));
      meatFree.add(new Mesh(meat, fleshFree), new Mesh(edge, sliceFree));
      mesh(cutFace(body, { side, at: headCut, ns: 16, facing: 1, band: back }), sliceFree, meatFree, -2);
      strip.add(new Mesh(edge, k.slice));
      mesh(medianFace(body, { ...face, ns: 4, band: belly }), edgeFlesh, strip, -2);
      mesh(cutFace(body, { side, at: headCut, ns: 16, facing: 1, band: back }), k.slice, meatOn, -2);
      mesh(cutFace(body, { side, at: () => tail, ns: 16, facing: -1, band: back }), k.slice, meatFree, -2);
      mesh(cutFace(body, { side, at: headCut, ns: 4, facing: 1, band: belly }), k.slice, strip, -2);
      mesh(cutFace(body, { side, at: () => tail, ns: 4, facing: -1, band: belly }), k.slice, strip, -2);
      for (const group of [meatOn, meatFree, strip]) {
        group.traverse((o) => {
          if (
            o instanceof Mesh &&
            (o.material === k.flesh || o.material === fleshFree || o.material === sliceFree || o.material === k.slice)
          )
            o.renderOrder = -2;
        });
      }
      const contour = strokes([fleshContour(body, side, SPLIT)], part.add(ink(1.3)), meatFree);

      // On the skin, the lateral line starts behind the cut and leaves with the fillet.
      const start: [number, number] = [headCut(lateralS) + 0.006, body.yAt(headCut(lateralS), lateralS) - 0.002];
      strokes([skinLine(body, [start, ...lateral], side, 40)], k.fine, main);

      const pinInk = part.add(ink(1.3));
      const dotInk = part.add(ink(4.2));
      const pins = bones.pinBones(side);
      this.boneInks.push(pinInk);
      return {
        side,
        part,
        pivot,
        frame,
        strip,
        meatOn,
        meatFree,
        fleshOn: k.flesh,
        fleshFree,
        sliceFree,
        pins: [strokes(pins.bones, pinInk, main, 6), strokes(pins.dots, dotInk, main, 6)],
        contour,
        trimLine: path(trimPath(body, side, SPLIT), this.trimInk, main),
      };
    };
    this.first = buildFillet(-1);
    this.second = buildFillet(1);
    // Only the second fillet is skinned on the plate: the first one keeps its flesh in one piece.
    this.first.fleshFree.uniforms.uClip.value.set(1e3, -1);
    this.first.sliceFree.uniforms.uClip.value.set(1e3, -1);
    this.scene.add(fish, this.first.part.group, this.second.part.group);

    /* ------------------------------- shadow ------------------------------- */
    const blot = document.createElement("canvas");
    blot.width = blot.height = 128;
    const ctx = blot.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
      g.addColorStop(0, `rgba(20,15,11,${palette.shadow})`);
      g.addColorStop(0.6, `rgba(20,15,11,${palette.shadow * 0.35})`);
      g.addColorStop(1, "rgba(20,15,11,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    this.shadow = this.keep(
      new MeshBasicMaterial({ map: this.keep(new CanvasTexture(blot)), transparent: true, depthWrite: false }),
    );
    const shadow = mesh(new PlaneGeometry(1.32, 0.46), this.shadow, this.scene, -3);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.02, BOARD_Y + 0.0015, 0);

    /* -------------------------------- steps ------------------------------- */
    const rest: Grip = {
      tip: new Vector3(-0.2, BOARD_Y + 0.012, 0.335),
      handle: dir(1, 0, 0.05),
      edge: new Vector3(0, 0, -1),
    };
    const base: Pose = {
      roll: Math.PI / 2,
      turn: 0,
      fins: 0,
      board: 1,
      fillet: 0,
      second: 0,
      cutHead: 0,
      cutBack: 0,
      cutHead2: 0,
      cutBack2: 0,
      park: 0,
      carcass: 1,
      first: 1,
      focus: 0,
      trimCut: 0,
      trim: 0,
      pins: 0,
      grip: 0,
      peel: 0,
      tool: 0,
      ...rest,
      target: new Vector3(),
      azimuth: 0,
      polar: 0.8,
      width: 1.4,
      height: 0.8,
    };
    // Where things are on the board once the fish is laid, turned over, then reduced to one fillet.
    const turned: Pose = { ...base, cutHead: 1, cutBack: 1, fillet: 1, turn: Math.PI, park: 1 };
    const work: Pose = { ...turned, cutHead2: 1, cutBack2: 1, second: 1, carcass: 0, first: 0, focus: 1 };
    const bake = (pose: Pose, object: Object3D, points: Vec3[]) => {
      this.place(pose);
      this.scene.updateMatrixWorld(true);
      return points.map((p) => object.localToWorld(v3(p)));
    };
    const headWorld = bake(base, fish, headPaths[-1]);
    const backWorld = bake(base, fish, backPaths[-1]);
    const headWorld2 = bake(turned, fish, headPaths[1]);
    // The second fillet is taken from the tail to the head.
    const backWorld2 = bake(turned, fish, [...backPaths[1]].reverse());
    const trimWorld = bake(work, this.second.frame, trimPath(body, 1, SPLIT));
    // Pin bones as the pliers meet them, from the head to the tail.
    const pinWorld = bake(
      work,
      this.second.frame,
      bones
        .pinBones(1)
        .dots.map((d) => d[0])
        .reverse(),
    );
    const [headEnd, tailEnd, farEdge] = bake(work, this.second.frame, [
      [this.span[0], 0, 0],
      [this.span[1], 0, 0],
      [body.x(0.4), body.top(0.4), 0],
    ]);

    const headGrip = (tip: Vector3, mirror: 1 | -1): Grip => ({
      tip,
      // The blade lies along the cut, tip towards the belly, the handle on the cook's side.
      handle: dir(-0.34 * mirror, 0.34, 0.88),
      edge: dir(-0.42 * mirror, -0.9, 0),
    });
    const backGrip = (tip: Vector3): Grip => ({ tip, handle: dir(0.52, 0.44, 0.73), edge: dir(0, -0.34, -1) });
    const hold = (pose: Pose, g: Grip) => {
      pose.tip.copy(g.tip);
      pose.handle.copy(g.handle);
      pose.edge.copy(g.edge);
    };
    const last = <T>(list: T[]) => list[list.length - 1];

    // Second fillet: the knife ends beside the fish, out of the way of the two fillets.
    const aside: Grip = {
      tip: new Vector3(-0.3, BOARD_Y + 0.012, -0.545),
      handle: new Vector3(1, 0, 0),
      edge: new Vector3(0, 0, 1),
    };
    const trimGrip = (tip: Vector3): Grip => ({ tip, handle: dir(0.5, 0.5, 0.7), edge: dir(0, -1, -0.25) });
    // Pliers: held from the right, their jaws facing the cook's eye.
    const pinch = (tip: Vector3): Grip => ({ tip, handle: dir(0.75, 0.5, 0.43), edge: dir(-0.14, -0.52, 0.84) });
    const pull = new Vector3(0.034, 0.04, 0);
    const pliersRest: Grip = {
      tip: new Vector3(-0.1, BOARD_Y + 0.012, 0.3),
      handle: dir(1, 0, 0.05),
      edge: new Vector3(0, 0, -1),
    };
    // Skin: the blade lies across the fillet, flat, its edge towards the head.
    const skinGrip = (x: number): Grip => ({
      tip: new Vector3(x, 0.006, farEdge.z - 0.035),
      handle: dir(0, 0.13, 1),
      edge: dir(headEnd.x > tailEnd.x ? 1 : -1, -0.14, 0),
    });
    const sweep = [
      tailEnd.x + (tailEnd.x < headEnd.x ? -0.02 : 0.02),
      headEnd.x + (tailEnd.x < headEnd.x ? 0.04 : -0.04),
    ];

    this.steps = [
      // 1. Prendre ses repères
      {
        start: {
          ...base,
          roll: -Math.PI / 2,
          fins: 1,
          board: 0,
          target: new Vector3(0, 0, 0.07),
          polar: 0.1,
          width: 1.4,
          height: 0.84,
        },
      },
      // 2. Inciser derrière la tête
      {
        start: {
          ...base,
          ...headGrip(headWorld[0], 1),
          target: new Vector3(-0.27, 0.03, 0.14),
          azimuth: -0.12,
          polar: 0.66,
          width: 1,
          height: 0.78,
        },
        gesture: {
          duration: 2000,
          apply: (pose, t) => {
            pose.cutHead = t;
            along(headWorld, t, pose.tip);
          },
        },
      },
      // 3. Longer l'arête dorsale
      {
        start: {
          ...base,
          cutHead: 1,
          ...backGrip(backWorld[0]),
          target: new Vector3(0.02, 0.02, 0.08),
          azimuth: 0.18,
          polar: 0.84,
          width: 1.4,
          height: 0.72,
        },
        gesture: {
          duration: 2600,
          apply: (pose, t) => {
            pose.cutBack = t;
            along(backWorld, t, pose.tip);
          },
        },
      },
      // 4. Dégager le filet
      {
        start: {
          ...base,
          cutHead: 1,
          cutBack: 1,
          target: new Vector3(0.02, 0, -0.07),
          polar: 0.6,
          width: 1.6,
          height: 1,
        },
        gesture: {
          duration: 2800,
          apply: (pose, t) => {
            pose.fillet = t;
          },
        },
      },
      // 5. Lever le second filet
      {
        start: {
          ...turned,
          ...headGrip(headWorld2[0], -1),
          target: new Vector3(0, 0, -0.07),
          polar: 0.56,
          width: 1.92,
          height: 1.3,
        },
        gesture: {
          duration: 7200,
          linear: true,
          apply: (pose, t) => {
            pose.cutHead2 = phase(t, 0.02, 0.24);
            pose.cutBack2 = phase(t, 0.32, 0.62);
            pose.second = phase(t, 0.68, 1);
            const headTip = along(headWorld2, pose.cutHead2, TMP_C);
            const backTip = along(backWorld2, pose.cutBack2, TMP_D);
            if (t <= 0.24) hold(pose, headGrip(headTip, -1));
            else if (t < 0.32) carry(pose, headGrip(headTip, -1), backGrip(backTip), phase(t, 0.24, 0.32));
            else if (t <= 0.62) hold(pose, backGrip(backTip));
            else carry(pose, backGrip(backTip), aside, phase(t, 0.62, 0.8));
          },
        },
      },
      // 6. Parer
      {
        start: {
          ...work,
          ...trimGrip(trimWorld[0]),
          target: new Vector3(0, 0, 0.07),
          polar: 0.52,
          width: 1.2,
          height: 0.8,
        },
        gesture: {
          duration: 3400,
          linear: true,
          apply: (pose, t) => {
            pose.trimCut = phase(t, 0.04, 0.58);
            pose.trim = phase(t, 0.66, 1);
            const tip = along(trimWorld, pose.trimCut, TMP_C);
            if (t <= 0.58) hold(pose, trimGrip(tip));
            else carry(pose, trimGrip(tip), rest, phase(t, 0.58, 0.82));
          },
        },
      },
      // 7. Désarêter
      {
        start: {
          ...work,
          trimCut: 1,
          trim: 2,
          tool: 1,
          ...pinch(pinWorld[0].clone().add(new Vector3(0.02, 0.07, 0.02))),
          target: new Vector3(0.1, 0, 0.03),
          polar: 0.55,
          width: 1.16,
          height: 0.7,
        },
        gesture: {
          duration: 620 * pinWorld.length + 900,
          linear: true,
          apply: (pose, t) => {
            const n = pinWorld.length;
            const f = clamp(t / 0.88, 0, 1) * n;
            const i = Math.min(n - 1, Math.floor(f));
            const local = f >= n ? 1 : f - i;
            const from =
              i === 0 ? pinWorld[0].clone().add(new Vector3(0.02, 0.07, 0.02)) : pinWorld[i - 1].clone().add(pull);
            const gripped = local >= 0.45;
            pose.pins = (i + (gripped ? 1 : 0)) / n;
            pose.grip = gripped && t < 0.9 ? 1 : 0;
            if (!gripped) carry(pose, pinch(from), pinch(pinWorld[i]), easeInOut(local / 0.45), 0.012);
            else {
              const out = TMP_C.copy(pinWorld[i]).addScaledVector(pull, easeInOut((local - 0.45) / 0.55));
              hold(pose, pinch(out));
              if (t > 0.88) carry(pose, pinch(TMP_D.copy(last(pinWorld)).add(pull)), pliersRest, phase(t, 0.88, 1));
            }
          },
        },
      },
      // 8. Lever la peau
      {
        start: {
          ...work,
          trimCut: 1,
          trim: 2,
          pins: 1,
          ...skinGrip(sweep[0]),
          target: new Vector3(0, 0, -0.03),
          polar: 0.56,
          width: 1.3,
          height: 1.04,
        },
        gesture: {
          duration: 4600,
          linear: true,
          apply: (pose, t) => {
            const travel = phase(t, 0.06, 0.7);
            pose.peel = 0.8 * travel + 0.2 * phase(t, 0.76, 1);
            const blade = skinGrip(sweep[0] + (sweep[1] - sweep[0]) * travel);
            if (t <= 0.7) hold(pose, blade);
            else carry(pose, blade, rest, phase(t, 0.7, 0.9));
          },
        },
      },
    ];
    this.start();
  }

  /** Puts every piece where a pose says: the fish, its two fillets, what has been cut off them. */
  private place(p: Pose) {
    const fish = this.carcass.group;
    // The fish, lifted a little while it turns over so that it clears the board.
    fish.rotation.set(p.roll, p.turn, 0);
    fish.position.set(0, lift(p.roll), 0);

    // A fillet follows the fish until it is lifted; the first one then stays where it landed.
    const rollA = p.roll + (Math.PI / 2 - p.roll) * p.fillet;
    const a = this.first.part.group;
    a.rotation.set(rollA, p.turn * (1 - p.fillet), 0);
    a.position.set(0, lift(rollA), PARK * p.park);
    const b = this.second.part.group;
    b.rotation.set(p.roll, p.turn, 0);
    b.position.set(0, lift(p.roll), FOCUS * p.focus);

    // A fillet opens about the belly, like a page, then lands flesh up a little further away.
    for (const [fillet, progress] of [
      [this.first, p.fillet],
      [this.second, p.second],
    ] as const) {
      const f = easeInOut(clamp(progress, 0, 1));
      fillet.pivot.rotation.x = fillet.side * Math.PI * f;
      fillet.pivot.position.set(0, this.hinge - 0.04 * f, 0);
    }

    // The finishing steps happen on the second fillet. Once it is flesh up, the fish's own
    // −y points to the cook and +y away from them; −side·z is up.
    const s = this.second;
    s.strip.position.y = -0.05 * Math.min(1, p.trim) - 0.7 * Math.max(0, p.trim - 1);
    s.strip.visible = p.trim < 1.9;
    const travel = clamp(p.peel / 0.8, 0, 1);
    const threshold = this.span[1] + 0.02 - travel * (this.span[1] - this.span[0] + 0.06);
    s.fleshOn.uniforms.uClip.value.set(threshold, 1);
    s.fleshFree.uniforms.uClip.value.set(threshold, -1);
    s.sliceFree.uniforms.uClip.value.set(threshold, -1);
    const away = 0.3 * easeInOut(clamp((p.peel - 0.8) / 0.2, 0, 1));
    // Freed flesh rides a little higher and further, so that the skin shows along its edge.
    const freed = clamp(p.peel / 0.06, 0, 1);
    s.meatOn.position.y = away;
    s.meatFree.position.set(0, away + 0.012 * freed, -s.side * 0.012 * freed);
    s.contour.visible = p.peel >= 0.8;
    this.first.contour.visible = false;
  }

  protected turnsOver(from: Pose, to: Pose) {
    return Math.abs(to.roll - from.roll) > 0.1 || Math.abs(to.turn - from.turn) > 0.1;
  }

  protected arrange(p: Pose, x: number) {
    this.place(p);

    // Presence of each piece, and « Voir les arêtes ».
    this.paleBones = x * (1 - clamp(Math.max(p.fillet, p.second) * 3, 0, 1));
    this.carcass.apply(p.carcass, x);
    this.fins.apply(p.carcass * p.fins, x);
    this.first.part.apply(p.first, x);
    this.second.part.apply(1, x);
    this.shadow.opacity = p.carcass;
    this.drawn(this.cutLines[-1].head, p.cutHead, p.fillet);
    this.drawn(this.cutLines[-1].back, p.cutBack, p.fillet);
    this.drawn(this.cutLines[1].head, p.cutHead2, p.second);
    this.drawn(this.cutLines[1].back, p.cutBack2, p.second);
    this.cutInks[-1].opacity = (1 - clamp(p.fillet / 0.25, 0, 1)) * p.carcass;
    this.cutInks[1].opacity = (1 - clamp(p.second / 0.25, 0, 1)) * p.carcass;
    this.drawn(this.second.trimLine, p.trimCut, p.trim);
    this.first.trimLine.visible = false;
    this.trimInk.opacity = 1 - clamp(p.trim / 0.25, 0, 1);

    // Pin bones leave the second fillet one by one, from the head.
    for (const line of this.second.pins) {
      const total = line.geometry.attributes.instanceStart.count;
      const left = Math.round(total * (1 - clamp(p.pins, 0, 1)));
      line.geometry.instanceCount = left;
      line.visible = left > 0;
    }
  }

  protected locate(a: Exclude<Anchor, { on: "knife" }>, v: Vector3) {
    const p = this.pose;
    // The flank that faces up.
    const up: Side = p.roll < 0 || p.turn > Math.PI / 2 ? 1 : -1;
    if (a.on === "skin") {
      v.set(...this.body.onSkin(a.u, a.y, a.side ?? up, 0.002));
      this.carcass.group.localToWorld(v);
    } else if (a.on === "median") {
      v.set(this.body.x(a.u), a.y, up * 0.002);
      this.carcass.group.localToWorld(v);
    } else if (a.on === "fillet") {
      const fillet = a.second ? this.second : this.first;
      // On the flesh side by default; `skin` is the inner side of the skin, under the flesh.
      const z = a.part === "skin" ? fillet.side * 0.5 * this.body.width(a.u) : -fillet.side * 0.002;
      v.set(this.body.x(a.u), a.y, z);
      const group = a.part === "strip" ? fillet.strip : a.part === "meat" ? fillet.meatFree : fillet.frame;
      group.localToWorld(v);
    }
  }
}

const TMP_C = new Vector3();
const TMP_D = new Vector3();
