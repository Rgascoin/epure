import {
  Box3,
  type CanvasTexture,
  Group,
  type Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Quaternion,
  Vector3,
} from "three";
import type { Line2 } from "three/addons/lines/Line2.js";
import type { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import type { Anchor } from "../gestures/guide";
import { outlineMaterial } from "../plate/outline";
import { blotTexture } from "../plate/shadow";
import {
  type BasePose,
  type Board,
  type Grip,
  Part,
  PlateStage,
  type StageOptions,
  type Vec3,
  along,
  carry,
  clamp,
  phase,
} from "../plate/plate-stage";
import { project, surfaceLine, type Field, type SolidPiece } from "../plate/solid";
import { JOINTS, alongKeel, aroundLeg, aroundWing, breastRegion, mix3, skin, surfaceOf, type PieceName } from "./bird";
import { boneMaterial, poultryMaterial, poultryPalette, type PoultryPalette } from "./materials";
import type { BirdModel } from "./model";

/**
 * What the two chicken plates share: the bird on its board, its eight pieces
 * and its carcass, the way each piece leaves the bird, and the knife that
 * frees it. Raw or roasted, the anatomy and the order of the cuts are the
 * same; the plates differ by their colours, their steps and where the pieces
 * end up.
 *
 * A piece goes through keyframes: 0 on the bird, 1 opened, 2 set aside, 3 cut
 * from its neighbour or laid out. A pose says how far along each one is.
 */

export interface BirdStageOptions extends StageOptions {
  model: BirdModel;
}

/** Near side of the bird (a), then far side (b). */
export const WINGS = ["a", "b"] as const;
export type SideName = (typeof WINGS)[number];
export type PieceKey = `${PieceName}_${SideName}`;
export const PIECE_NAMES = ["thigh", "drum", "wing", "breast"] as const;

export type BirdPose = BasePose &
  Record<PieceKey, number> & {
    /** How far each cut is drawn. */
    cutLeg: number;
    cutKnee: number;
    cutWing: number;
    cutBreast: number;
    /** The carcass set aside, behind the pieces. */
    away: number;
    /** How far each breast is sliced (roasted bird). */
    slices_a: number;
    slices_b: number;
  };

/** A stroke of the knife: when it starts and ends, and where the blade is as it goes. */
export type Stroke = [from: number, to: number, grip: (k: number) => Grip];

export interface Frame {
  at: Vector3;
  turn: Quaternion;
}

interface PieceRig {
  key: PieceKey | "carcass";
  part: Part;
  solid: Mesh;
  hull: Mesh;
  /** Its contour, split by the piece on the other side: an edge shows once one of the two has moved. */
  edges: Array<{ lines: LineSegments2; beside: PieceKey | null }>;
  frames: Frame[];
  shadow: Mesh;
  shadowInk: MeshBasicMaterial;
  /** Its centre, in bird space. */
  centre: Vector3;
}

const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);
export const turnX = (a: number) => new Quaternion().setFromAxisAngle(X, a);
export const turnY = (a: number) => new Quaternion().setFromAxisAngle(Y, a);
const HALF = Math.PI / 2;
const still = (): Frame => ({ at: new Vector3(), turn: new Quaternion() });
/** The far side is the mirror image of the near one. */
export const mirror = (f: Frame): Frame => ({
  at: new Vector3(f.at.x, f.at.y, -f.at.z),
  turn: new Quaternion(-f.turn.x, -f.turn.y, f.turn.z, f.turn.w),
});
/** A turn about a point, then a shift. */
export function about(pivot: Vec3, turn: Quaternion, shift: Vec3 = [0, 0, 0]): Frame {
  const p = new Vector3(...pivot);
  return {
    turn,
    at: p
      .clone()
      .sub(p.clone().applyQuaternion(turn))
      .add(new Vector3(...shift)),
  };
}

export const BIRD_BOARD: Board = { size: [0.96, 0.68, 0.05], at: [0.02, -0.004, 0.02] };

/** The piece a point of the contour was cut along, on its side of the bird. */
function neighbour([x, y, z]: Vec3): PieceKey | null {
  const a = Math.abs(z);
  const side = z >= 0 ? "a" : "b";
  const near: Array<[number, PieceName]> = [
    [Math.abs(aroundLeg(x, y, a)), "thigh"],
    [Math.abs(aroundWing(x, y, a)), "wing"],
    [Math.abs(breastRegion(x, y, a)), "breast"],
  ];
  const [d, name] = near.sort((p, q) => p[0] - q[0])[0];
  return d < 0.004 ? `${name}_${side}` : null;
}

export abstract class BirdStage extends PlateStage<BirdPose> {
  declare protected readonly palette: PoultryPalette;
  declare protected readonly options: BirdStageOptions;
  protected readonly rigs = new Map<string, PieceRig>();
  private readonly whole = new Part();
  private readonly cuts: Record<"leg" | "knee" | "wing" | "breast", Line2>;
  protected readonly paths: Record<"leg" | "knee" | "wing" | "breast", Vec3[]>;
  private readonly pins = new WeakMap<object, Vec3>();
  private readonly blot: CanvasTexture;

  constructor(
    canvas: HTMLCanvasElement,
    host: HTMLElement,
    options: BirdStageOptions,
    private readonly look: "raw" | "roast",
    board = BIRD_BOARD,
  ) {
    super(canvas, host, options, poultryPalette(options.palette, look), board, "boning");
    this.knifeSize = 1.15;
    const { model } = options;
    this.blot = this.keep(blotTexture(this.palette.shadow));

    this.addWhole(model.whole);
    this.addPiece("carcass", model.carcass, model.bones.carcass);
    for (const name of PIECE_NAMES)
      WINGS.forEach((side, i) =>
        this.addPiece(`${name}_${side}`, model.pieces[name][i], name === "breast" ? [] : model.bones[name][i]),
      );

    this.paths = this.cutPaths();
    const cut = this.ink(3.4, this.palette.accent);
    const onBird = this.rigs.get("carcass")!.part.group;
    this.cuts = {
      leg: this.path(this.paths.leg, cut, onBird),
      wing: this.path(this.paths.wing, cut, onBird),
      breast: this.path(this.paths.breast, cut, onBird),
      knee: this.path(this.paths.knee, cut, this.rigs.get("thigh_a")!.part.group),
    };
    this.frameLegs();
  }

  /* -------------------------------- pieces -------------------------------- */

  private materials(part: Part, meat: "white" | "dark", grain: Vec3) {
    const { palette } = this;
    const outline = part.add(this.keep(outlineMaterial(palette, 1.5, 0.0001)), 0.5);
    this.outlines.push(outline);
    return {
      flesh: part.add(
        this.keep(poultryMaterial(palette, { meat, grain, roast: this.look === "roast" })),
        palette.ghost,
      ),
      outline,
    };
  }

  private addWhole(piece: SolidPiece) {
    const k = this.materials(this.whole, "dark", [0.3, 1, 0.2]);
    this.mesh(piece.geometry.clone(), k.flesh, this.whole.group);
    this.mesh(piece.hull.clone(), k.outline, this.whole.group, 1);
    const line = this.whole.add(this.ink(1.2), 0.3);
    this.strokes(piece.edges, line, this.whole.group);
    this.scene.add(this.whole.group);
  }

  private addPiece(key: PieceRig["key"], piece: SolidPiece, bones: SolidPiece["geometry"][]) {
    const part = new Part();
    const white = key.startsWith("wing") || key.startsWith("breast");
    const k = this.materials(part, white ? "white" : "dark", white ? [0.45, 0.2, 1] : [0.35, 1, 0.25]);
    const solid = this.mesh(piece.geometry.clone(), k.flesh, part.group);
    const hull = this.mesh(piece.hull.clone(), k.outline, part.group, 1);
    const inkEdges = part.add(this.ink(1.35), 0.45);
    const groups = new Map<PieceKey | null, Vec3[][]>();
    for (const line of piece.edges) {
      const beside = neighbour(line[0]);
      groups.set(beside, [...(groups.get(beside) ?? []), line]);
    }
    const edges = [...groups].map(([beside, lines]) => ({
      beside: beside === key ? null : beside,
      lines: this.strokes(lines, inkEdges, part.group),
    }));
    // Bones are drawn before the flesh: they show through once it turns to tracing paper.
    if (bones.length) {
      const bone = part.add(this.keep(boneMaterial(this.palette)));
      const rim = part.add(this.keep(outlineMaterial(this.palette, 1.1, 0.0001)));
      this.outlines.push(rim);
      for (const b of bones) {
        const g = b.clone();
        this.mesh(g, bone, part.group, -2);
        this.mesh(g, rim, part.group, -1);
      }
    }
    piece.geometry.computeBoundingBox();
    const box = piece.geometry.boundingBox!;
    const size = box.getSize(new Vector3());
    const shadowInk = this.keep(new MeshBasicMaterial({ map: this.blot, transparent: true, depthWrite: false }));
    const shadow = this.mesh(
      new PlaneGeometry(size.x * 1.5 + 0.06, Math.min(size.z, 0.55) * 1.5 + 0.06),
      shadowInk,
      this.scene,
      -3,
    );
    shadow.rotation.x = -Math.PI / 2;
    this.scene.add(part.group);
    this.rigs.set(key, {
      key,
      part,
      solid,
      hull,
      edges,
      frames: [still()],
      shadow,
      shadowInk,
      centre: box.getCenter(new Vector3()),
    });
  }

  /** A slice cut out of a piece: it moves with it, then on its own. */
  protected addSlice(key: PieceKey, piece: SolidPiece, onCut: (p: Vec3) => boolean) {
    const { part } = this.rigs.get(key)!;
    const k = this.materials(part, "white", [0.45, 0.2, 1]);
    const group = new Group();
    this.mesh(piece.geometry.clone(), k.flesh, group);
    this.mesh(piece.hull.clone(), k.outline, group, 1);
    const ink = part.add(this.ink(1.35), 0.45);
    this.strokes(
      piece.edges.filter((l) => !onCut(l[0])),
      ink,
      group,
    );
    // The lines of its two cuts wait until the blade has passed.
    const cuts = this.strokes(
      piece.edges.filter((l) => onCut(l[0])),
      ink,
      group,
    );
    group.visible = false;
    part.group.add(group);
    return { group, cuts };
  }

  /** A piece (or two that hold together) laid on the board: turned, centred on (x, z), touching the wood. */
  protected laid(keys: PieceRig["key"][], turn: Quaternion, x: number, z: number): Frame {
    const box = new Box3();
    const v = new Vector3();
    for (const key of keys) {
      const at = this.rigs.get(key)!.solid.geometry.getAttribute("position");
      for (let i = 0; i < at.count; i += 2) box.expandByPoint(v.fromBufferAttribute(at, i).applyQuaternion(turn));
    }
    const c = box.getCenter(new Vector3());
    return { turn, at: new Vector3(x - c.x, 0.001 - box.min.y, z - c.z) };
  }

  /** The keyframes that both plates share: legs and wings open on their joint, breasts fold outwards. */
  private frameLegs() {
    const open = about(JOINTS.hip, turnX(0.8), [0.012, 0.012, 0.045]);
    const wing = about(JOINTS.shoulder, turnY(0.5), [-0.03, 0.01, 0.05]);
    const breast = about([-0.05, 0.19, 0.16], turnX(0.55), [0, 0.035, 0.07]);
    this.frames(["thigh", "drum"], 1, open);
    this.frames(["wing"], 1, wing);
    this.frames(["breast"], 1, breast);
  }

  /** Sets a keyframe on the near side, and its mirror image on the far side. */
  protected frames(names: PieceName[], index: number, frame: Frame, far = mirror(frame)) {
    for (const name of names) {
      this.rigs.get(`${name}_a`)!.frames[index] = frame;
      this.rigs.get(`${name}_b`)!.frames[index] = far;
    }
  }

  /* --------------------------------- cuts --------------------------------- */

  private cutPaths(): Record<"leg" | "knee" | "wing" | "breast", Vec3[]> {
    // From the top of the thigh, along the fold where it meets the breast, round to the cavity.
    const leg = surfaceLine(
      [
        [-0.1, 0.25, 0.175],
        [-0.03, 0.285, 0.145],
        [0.06, 0.29, 0.11],
        [0.14, 0.27, 0.09],
        [0.19, 0.22, 0.095],
        [0.215, 0.15, 0.115],
      ],
      [skin, aroundLeg],
    );
    const wing = surfaceLine(
      [
        [-0.14, 0.17, 0.2],
        [-0.17, 0.215, 0.18],
        [-0.215, 0.22, 0.165],
        [-0.265, 0.18, 0.15],
        [-0.265, 0.13, 0.14],
      ],
      [skin, aroundWing],
      0.004,
      32,
    );
    const breast = surfaceLine(
      [
        [-0.32, 0.22, 0.004],
        [-0.25, 0.33, 0.004],
        [-0.1, 0.39, 0.004],
        [0.06, 0.36, 0.004],
        [0.18, 0.31, 0.004],
        [0.25, 0.27, 0.004],
      ],
      [skin, alongKeel],
      0.004,
    );
    // Across the bend of the leg, on the flesh side, from the hollow of the knee to its point.
    const inner = surfaceOf("thigh");
    const legInside: Field = (x, y, z) => Math.min(inner(x, y, z), surfaceOf("drum")(x, y, z));
    const { knee, hip, hock } = JOINTS;
    const fold = mix3(mix3(knee, hip, 0.7), mix3(knee, hock, 0.48), 0.5);
    const point: Vec3 = [2 * knee[0] - fold[0], 2 * knee[1] - fold[1], 2 * knee[2] - fold[2]];
    const start = mix3(knee, fold, 1.8);
    const end = mix3(knee, point, 0.8);
    const knees = Array.from({ length: 49 }, (_, i): Vec3 => {
      const p = mix3(start, end, i / 48);
      // From the middle of the bird outwards, up to the first flesh of the leg.
      let z = 0;
      while (z < 0.3 && legInside(p[0], p[1], z) > 0) z += 0.003;
      return [p[0], p[1], z - 0.004];
    }).filter((p) => p[2] < 0.29);
    return { leg, knee: knees, wing, breast };
  }

  /** A point of a rig at one of its keyframes, on the board. */
  protected at(key: PieceRig["key"], frame: number, p: Vec3) {
    const f = this.rigs.get(key)!.frames[frame];
    return new Vector3(...p).applyQuaternion(f.turn).add(f.at);
  }

  /* --------------------------------- knife -------------------------------- */

  /** Along the fold between thigh and breast. */
  protected onLeg = (far = false) => this.cutting(this.paths.leg, [0.7, 0.66, 0.24], [0.55, -0.8, 0], far);
  /** Under the opened leg, along the back: round the oyster, then through the joint. */
  protected onHip = (far = false) =>
    this.cutting(
      [
        [0.0, 0.06, 0.15],
        [0.06, 0.035, 0.12],
        [0.13, 0.035, 0.125],
        [0.22, 0.05, 0.13],
      ],
      [0.52, 0.8, 0.12],
      [0.8, -0.55, 0],
      far,
      0,
    );
  /** Round the shoulder. */
  protected onWing = (far = false) => this.cutting(this.paths.wing, [-0.72, 0.6, 0.34], [-0.45, -0.75, 0.2], far, 0.01);
  /** Along the keel, then down the ribs. */
  protected onKeel = (far = false) => this.cutting(this.paths.breast, [0.62, 0.76, 0.1], [0.7, -0.62, 0], far, 0.02);
  protected onRibs = (far = false) =>
    this.cutting(
      [
        [-0.2, 0.27, 0.06],
        [-0.04, 0.27, 0.08],
        [0.12, 0.25, 0.08],
      ],
      [0.6, 0.7, -0.35],
      [0.3, -0.75, 0.6],
      far,
      0,
    );
  /** Across the knee of a leg set aside, flesh up. */
  protected onKnee(far = false): (k: number) => Grip {
    const line = this.paths.knee.map((p) => this.at("thigh_a", 2, p));
    const s = far ? -1 : 1;
    const points = line.map((p) => new Vector3(p.x, p.y - 0.015, p.z * s));
    return (k) => ({
      tip: along(points, k, new Vector3()),
      handle: new Vector3(0.62, 0.62, 0.45).normalize(),
      edge: new Vector3(-0.3, -0.9, -0.2).normalize(),
    });
  }

  /* --------------------------------- layout ------------------------------- */

  /** The legs set aside, flesh up and the oyster in view, then cut in two; `drop` is where the wings and breasts wait. */
  protected asides() {
    const leg = this.laid(["thigh_a", "drum_a"], turnY(-1.25).multiply(turnX(HALF)), 0.62, 0.4);
    const apart = (dx: number, dz: number): Frame => ({
      at: leg.at.clone().add(new Vector3(dx, 0, dz)),
      turn: leg.turn,
    });
    this.frames(["thigh", "drum"], 2, leg);
    this.frames(["thigh"], 3, apart(-0.09, -0.05));
    this.frames(["drum"], 3, apart(0.03, 0.09));
    this.frames(["wing"], 2, this.laid(["wing_a"], turnX(-0.5), -0.6, 0.46));
    this.frames(["breast"], 2, this.laid(["breast_a"], turnX(-0.5), 0, 0.5));
  }

  /** The eight pieces in two rows, skin up, and the carcass behind them. */
  protected tally(x: Record<PieceName, number>, rows: [number, number]) {
    for (const side of WINGS) {
      const near = side === "a";
      const up = (a: number, yaw = 0) => {
        const turn = turnY(yaw).multiply(turnX(-a));
        return near ? turn : mirror({ turn, at: new Vector3() }).turn;
      };
      // On the far row, the slice of the knee faces away from the cook too.
      const round = near ? 0 : Math.PI;
      const set = (name: PieceName, index: number, turn: Quaternion) =>
        (this.rigs.get(`${name}_${side}`)!.frames[index] = this.laid(
          [`${name}_${side}`],
          turn,
          x[name],
          rows[near ? 0 : 1],
        ));
      set("breast", 3, up(0.5));
      set("thigh", 4, up(HALF, round));
      set("drum", 4, up(HALF, round));
      set("wing", 3, up(HALF * 0.8));
    }
    this.rigs.get("carcass")!.frames[1] = { turn: new Quaternion(), at: new Vector3(0, 0, -0.38) };
  }

  /** Everything goes to its place on the board; `t` runs from 0 to 1. */
  protected gather(pose: BirdPose, t: number) {
    pose.away = Math.max(pose.away, phase(t, 0, 0.45));
    // The knife leaves the board: it goes to the sink.
    pose.tool = 0.5 * phase(t, 0, 0.35);
    for (const s of WINGS) {
      this.legs(pose, s, 3 + phase(t, 0.2, 0.9));
      pose[`wing_${s}`] = 2 + phase(t, 0.3, 1);
      pose[`breast_${s}`] = 2 + phase(t, 0.1, 0.8);
    }
  }

  /* --------------------------------- poses -------------------------------- */

  protected basePose(): BirdPose {
    const none = Object.fromEntries(PIECE_NAMES.flatMap((n) => WINGS.map((s) => [`${n}_${s}`, 0]))) as Record<
      PieceKey,
      number
    >;
    return {
      ...none,
      cutLeg: 0,
      cutKnee: 0,
      cutWing: 0,
      cutBreast: 0,
      away: 0,
      slices_a: 0,
      slices_b: 0,
      board: 1,
      tool: 0,
      grip: 0,
      ...this.rest(),
      target: new Vector3(0.02, 0.1, 0.05),
      azimuth: 0,
      polar: 0.85,
      width: 1.25,
      height: 0.86,
    };
  }

  protected hold(pose: Grip, g: Grip) {
    pose.tip.copy(g.tip);
    pose.handle.copy(g.handle);
    pose.edge.copy(g.edge);
  }

  /** The knife through a gesture: strokes (from, to, where it is), carried from one to the next in between. */
  protected strokesOf(pose: Grip, t: number, strokes: Stroke[], rise = 0.12) {
    const i = strokes.findIndex((s) => t < s[1]);
    const next = i < 0 ? strokes.length - 1 : i;
    const [from, to, grip] = strokes[next];
    if (i < 0) this.hold(pose, grip(1));
    else if (t >= from || i === 0) this.hold(pose, grip(phase(t, from, to)));
    else carry(pose, strokes[i - 1][2](1), grip(0), phase(t, strokes[i - 1][1], from), rise);
  }

  /** The knife along a cut of the near side, or of the far one. */
  protected cutting(path: Vec3[], handle: Vec3, edge: Vec3, far = false, deep = 0.012): (k: number) => Grip {
    const s = far ? -1 : 1;
    const points = path.map((p) => new Vector3(p[0], p[1] - deep, p[2] * s));
    const [h, e] = [new Vector3(handle[0], handle[1], handle[2] * s), new Vector3(edge[0], edge[1], edge[2] * s)];
    return (k) => ({
      tip: along(points, k, new Vector3()),
      handle: h.clone().normalize(),
      edge: e.clone().normalize(),
    });
  }

  /** The knife laid down in front of the cook. */
  protected readonly rest = (): Grip => ({
    tip: new Vector3(-0.3, 0.012, 0.6),
    handle: new Vector3(1, 0, 0.02).normalize(),
    edge: new Vector3(0, 0, -1),
  });

  /** Moves both halves of a leg together. */
  protected legs(pose: BirdPose, side: SideName, k: number) {
    pose[`thigh_${side}`] = k;
    pose[`drum_${side}`] = k;
  }

  protected arrange(p: BirdPose, xray: number) {
    // As long as nothing has moved, the bird is one piece, without a seam.
    const moved = PIECE_NAMES.some((n) => WINGS.some((s) => p[`${n}_${s}`] > 0.001)) || p.away > 0.001;
    this.whole.apply(moved ? 0 : 1, xray);
    for (const rig of this.rigs.values()) {
      const k = rig.key === "carcass" ? p.away : p[rig.key];
      const last = rig.frames.length - 1;
      const i = Math.min(Math.max(0, last - 1), Math.floor(k));
      const t = clamp(k - i, 0, 1);
      const [a, b] = [rig.frames[i], rig.frames[Math.min(last, i + 1)]];
      const g = rig.part.group;
      g.quaternion.slerpQuaternions(a.turn, b.turn, t);
      // The centre of the piece travels in an arc, clear of what stays on the board.
      const from = TMP_A.copy(rig.centre).applyQuaternion(a.turn).add(a.at);
      const to = TMP_B.copy(rig.centre).applyQuaternion(b.turn).add(b.at);
      const travel = from.distanceTo(to);
      g.position.lerpVectors(from, to, t).sub(TMP_C.copy(rig.centre).applyQuaternion(g.quaternion));
      const lift = (i === 0 ? 0.12 : 0.55) * travel * Math.sin(Math.PI * t);
      g.position.y += lift;
      rig.part.apply(1, xray);
      rig.solid.visible = rig.hull.visible = moved;
      for (const { lines, beside } of rig.edges)
        lines.visible = k > 0.001 || (moved && (!beside || p[beside] > 0.001) && (rig.key === "carcass" || !!beside));
      const centre = TMP_A.copy(rig.centre).applyQuaternion(g.quaternion).add(g.position);
      rig.shadow.position.set(centre.x, 0.0015, centre.z);
      rig.shadowInk.opacity = (rig.key === "carcass" ? 1 : clamp(k - 0.6, 0, 1)) * clamp(1 - lift * 2.5, 0.15, 1);
      rig.shadow.visible = rig.shadowInk.opacity > 0.02;
    }
    this.drawn(this.cuts.leg, p.cutLeg, p.thigh_a * 3);
    this.drawn(this.cuts.wing, p.cutWing, p.wing_a * 3);
    this.drawn(this.cuts.breast, p.cutBreast, p.breast_a * 3);
    this.drawn(this.cuts.knee, p.cutKnee, (p.drum_a - 2) * 3);
  }

  protected turnsOver(from: BirdPose, to: BirdPose) {
    return PIECE_NAMES.some((n) => WINGS.some((s) => Math.abs(from[`${n}_${s}`] - to[`${n}_${s}`]) > 0.5));
  }

  protected locate(a: Exclude<Anchor, { on: "knife" }>, v: Vector3) {
    if (a.on === "board") v.set(a.x, a.y, a.z);
    if (a.on !== "bird") return;
    const key = a.piece ?? "carcass";
    let p = this.pins.get(a);
    if (!p) {
      p = a.inside
        ? a.at
        : project(a.at, [surfaceOf(a.piece ? (a.piece.split("_")[0] as PieceName | "carcass") : "whole")], 12);
      this.pins.set(a, p);
    }
    v.set(...p);
    this.rigs.get(key)!.part.group.localToWorld(v);
  }
}

const TMP_A = new Vector3();
const TMP_B = new Vector3();
const TMP_C = new Vector3();
