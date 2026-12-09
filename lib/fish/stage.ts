import {
  BackSide,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  type Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { Line2 } from "three/addons/lines/Line2.js";
import { LineGeometry } from "three/addons/lines/LineGeometry.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import { createBody, type Body, type Side, type Species, type Vec3 } from "./body";
import {
  backCutPath,
  caudalFin,
  cutFace,
  edgeFace,
  fleshContour,
  headCutPath,
  medianFace,
  medianFin,
  pairedFin,
  segments,
  skeleton,
  skinCircle,
  skinLine,
  skinPatch,
  trimPath,
  type Fin,
} from "./build";
import type { Note } from "./guide";
import { createPalette, fleshMaterial, outlineMaterial, skinMaterial } from "./materials";

/**
 * The 3D plate of a « geste »: a fish laid on a board, a knife, pliers, and
 * one pose per step of the guide. The fish is made of three pieces a cook
 * separates (the carcass and the two fillets); each fillet can in turn lose
 * its ventral edge, its pin bones and its skin. The plate renders on demand
 * (no idle loop) and reports where the handwritten notes go, so that they
 * stay crisp HTML.
 */

export interface NotePoint {
  id: string;
  x: number;
  y: number;
}

export interface StageOptions {
  species: Species;
  /** Background of the plate, the site's accent, and whether the plate is the dark one. */
  palette: { paper: string; accent: string; dark: boolean };
  /** Notes of each step, pinned on the fish. */
  notes: Note[][];
  reducedMotion: boolean;
  onNotes: (points: NotePoint[]) => void;
}

interface Pose {
  /** Rotation of the fish about its length: −π/2 shows a flank back up, +π/2 lays it back towards the cook. */
  roll: number;
  /** Turned over for the second fillet: π puts the head on the right, the back still towards the cook. */
  turn: number;
  /** Fins still on (1) or trimmed, ébarbées (0). */
  fins: number;
  board: number;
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
  /** Share of the pin bones pulled out, and whether the pliers hold one. */
  pins: number;
  grip: number;
  /** Lever la peau: the blade travels up to 0.8, then the flesh leaves its skin. */
  peel: number;
  /** In hand: the knife (0) or the pliers (1). */
  tool: number;
  tip: Vector3;
  handle: Vector3;
  edge: Vector3;
  target: Vector3;
  azimuth: number;
  polar: number;
  /** Width and height of the scene that must fit in view. */
  width: number;
  height: number;
}

const NUMBERS = [
  "roll",
  "turn",
  "fins",
  "board",
  "fillet",
  "second",
  "cutHead",
  "cutBack",
  "cutHead2",
  "cutBack2",
  "park",
  "carcass",
  "first",
  "focus",
  "trimCut",
  "trim",
  "pins",
  "grip",
  "peel",
  "tool",
  "azimuth",
  "polar",
  "width",
  "height",
] as const satisfies ReadonlyArray<keyof Pose>;

interface StepScene {
  start: Pose;
  /** `linear` gestures run several phases one after the other and ease each of them on their own. */
  gesture?: { duration: number; linear?: boolean; apply: (pose: Pose, t: number) => void };
}

interface Motion {
  from: Pose;
  to: Pose;
  t0: number;
  duration: number;
  gesture: boolean;
}

const BOARD_Y = -0.074;
const BLADE = 0.42;
const PLIERS = 0.26;
/** The ventral edge that is trimmed off a fillet starts here, between back (0) and belly (1). */
const SPLIT = 0.8;
/** How far the first fillet is set aside, and the second one brought to the middle. */
const PARK = 0.6;
const FOCUS = 0.29;
const SIDES = [1, -1] as const;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Progress of one phase of a gesture, eased. */
const phase = (t: number, a: number, b: number) => easeInOut(clamp((t - a) / (b - a), 0, 1));
const v3 = (p: Vec3) => new Vector3(p[0], p[1], p[2]);
const dir = (x: number, y: number, z: number) => new Vector3(x, y, z).normalize();
const lift = (roll: number) => 0.06 * Math.cos(roll) ** 2;

function clonePose(p: Pose): Pose {
  return {
    ...p,
    tip: p.tip.clone(),
    handle: p.handle.clone(),
    edge: p.edge.clone(),
    target: p.target.clone(),
  };
}

function mixPose(a: Pose, b: Pose, t: number, out: Pose) {
  for (const k of NUMBERS) out[k] = a[k] + (b[k] - a[k]) * t;
  out.tip.lerpVectors(a.tip, b.tip, t);
  out.handle.lerpVectors(a.handle, b.handle, t).normalize();
  out.edge.lerpVectors(a.edge, b.edge, t).normalize();
  out.target.lerpVectors(a.target, b.target, t);
}

function along(path: Vector3[], t: number, out: Vector3) {
  const f = clamp(t, 0, 1) * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(f));
  return out.lerpVectors(path[i], path[i + 1], f - i);
}

/** How a tool is held: where its tip is, where its handle points, where its cutting edge faces. */
interface Grip {
  tip: Vector3;
  handle: Vector3;
  edge: Vector3;
}

/** Carries the tool from one grip to another, lifting it off the board on the way. */
function carry(pose: Pose, from: Grip, to: Grip, k: number, rise = 0.07) {
  pose.tip.lerpVectors(from.tip, to.tip, k);
  pose.tip.y += rise * Math.sin(Math.PI * k);
  pose.handle.lerpVectors(from.handle, to.handle, k).normalize();
  pose.edge.lerpVectors(from.edge, to.edge, k).normalize();
}

type Fadable = ShaderMaterial | MeshBasicMaterial | LineMaterial;

/** A piece of the scene that can fade as a whole, and turn to tracing paper for « Voir les arêtes ». */
class Part {
  readonly group = new Group();
  private readonly entries: Array<{ material: Fadable; base: number; ghost: number }> = [];

  /** `ghost` is how much of the material fades when the bones are shown. */
  add<T extends Fadable>(material: T, ghost = 0, base = 1): T {
    this.entries.push({ material, base, ghost });
    return material;
  }

  apply(alpha: number, xray: number) {
    this.group.visible = alpha > 0.01;
    for (const { material, base, ghost } of this.entries) {
      const opacity = base * (1 - ghost * xray) * alpha;
      if (material instanceof LineMaterial || material instanceof MeshBasicMaterial) {
        material.opacity = opacity;
      } else {
        material.uniforms.uOpacity.value = opacity;
        material.transparent = opacity < 0.999;
      }
    }
  }
}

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
  pins: LineSegments2[];
  /** The contour of the flesh, shown once it has left its skin. */
  contour: LineSegments2;
  trimLine: Line2;
}

export class FishStage {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(24, 1, 0.05, 30);
  private readonly body: Body;
  private readonly carcass = new Part();
  private readonly fins = new Part();
  private readonly first: Fillet;
  private readonly second: Fillet;
  private readonly knife = new Group();
  private readonly pliers = new Group();
  private readonly pulled: LineSegments2;
  private readonly resize: ResizeObserver;
  private readonly disposables: Array<{ dispose: () => void }> = [];

  private readonly outlines: ShaderMaterial[] = [];
  /** Inks that show through the flesh when « Voir les arêtes » is on. */
  private readonly boneInks: LineMaterial[] = [];
  private readonly cutInks: Record<Side, LineMaterial>;
  private readonly cutLines: Record<Side, { head: Line2; back: Line2 }>;
  private readonly trimInk: LineMaterial;
  private readonly boardFill: MeshBasicMaterial;
  private readonly boardInk: LineMaterial;
  private readonly shadow: MeshBasicMaterial;
  private readonly boardGroup = new Group();
  private readonly hinge: number;
  /** Where the flesh of a fillet starts and ends along the fish, for the blade that lifts the skin. */
  private readonly span: [number, number];

  private readonly steps: StepScene[];
  private pose: Pose;
  private motion: Motion | null = null;
  private step = 0;
  private xray = 0;
  private xrayTarget = 0;
  private user = { azimuth: 0, polar: 0, zoom: 1 };
  private raf = 0;
  private last = 0;
  private size = new Vector2(1, 1);
  private pointers = new Map<number, { x: number; y: number; type: string }>();
  private pinch = 0;
  private disposed = false;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly host: HTMLElement,
    private readonly options: StageOptions,
  ) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    this.renderer.setClearColor(0x000000, 0);
    this.body = createBody(options.species);
    const body = this.body;
    const sp = options.species;
    const palette = createPalette(options.palette);
    const { headCut, tail } = sp.fillet;
    this.hinge = body.bottom(0.4);
    this.span = [body.x(headCut(0)), body.x(tail)];

    /* ------------------------------ helpers ------------------------------ */
    const ink = (linewidth: number, color = palette.ink) =>
      this.keep(new LineMaterial({ color, linewidth, transparent: true, depthWrite: false }));
    const fill = (color: string, opacity = 1) =>
      this.keep(
        new MeshBasicMaterial({ color, side: DoubleSide, transparent: true, opacity, depthWrite: opacity === 1 }),
      );
    const mesh = (geometry: BufferGeometry, material: Mesh["material"], parent: Object3D, order = 0) => {
      this.keep(geometry);
      const m = new Mesh(geometry, material);
      m.renderOrder = order;
      parent.add(m);
      return m;
    };
    const strokes = (lines: Vec3[][], material: LineMaterial, parent: Object3D, order = 2) => {
      const geometry = this.keep(new LineSegmentsGeometry().setPositions(segments(lines)));
      const line = new LineSegments2(geometry, material);
      line.renderOrder = order;
      parent.add(line);
      return line;
    };
    const path = (points: Vec3[], material: LineMaterial, parent: Object3D) => {
      const geometry = this.keep(new LineGeometry().setPositions(points.flat()));
      const line = new Line2(geometry, material);
      line.renderOrder = 7;
      parent.add(line);
      return line;
    };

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

    /* ------------------------- drawing on the head ------------------------ */
    const skinInk = carcass.add(ink(1.5), 0.55);
    const head: Vec3[][] = [];
    const fine: Vec3[][] = [];
    for (const side of SIDES) {
      head.push(skinLine(body, sp.head.opercle, side), skinLine(body, sp.head.mouth, side, 12));
      head.push(skinCircle(body, sp.head.eye.u, sp.head.eye.y, sp.head.eye.r, side));
      fine.push(skinLine(body, sp.head.preopercle, side, 14));
      // The eye: a golden iris, the pupil and a glint, as small discs laid on the skin.
      const th = body.theta(side, body.sAt(sp.head.eye.u, sp.head.eye.y));
      const out = v3(body.normal(sp.head.eye.u, th));
      const disc = (radius: number, color: string, off: number, du = 0, dy = 0) => {
        const centre = v3(body.onSkin(sp.head.eye.u + du, sp.head.eye.y + dy, side, off));
        const m = mesh(new CircleGeometry(radius, 24), carcass.add(fill(color)), fish);
        m.position.copy(centre);
        m.lookAt(centre.clone().add(out));
      };
      const r = sp.head.eye.r;
      disc(r, palette.iris, 0.002);
      disc(r * 0.55, palette.ink, 0.003, -0.002);
      disc(r * 0.17, "#ffffff", 0.004, -0.006, r * 0.3);
    }
    strokes(head, skinInk, fish);
    strokes(fine, ck.fine, fish);

    /* -------------------------------- fins -------------------------------- */
    const finRay = `#${new Color(palette.fin).lerp(new Color(palette.ink), 0.62).getHexString()}`;
    const addFin = (fin: Fin, part: Part, fillMaterial: MeshBasicMaterial, inkMaterial: LineMaterial) => {
      mesh(fin.geometry, fillMaterial, part.group, 1);
      strokes([fin.outline, ...fin.rays], inkMaterial, part.group);
    };
    const finFill = this.fins.add(fill(palette.fin, 0.9), 0.7, 0.9);
    const finInk = this.fins.add(ink(1, finRay), 0.45);
    for (const fin of [...sp.fins.dorsal, sp.fins.anal]) addFin(medianFin(body, fin), this.fins, finFill, finInk);
    for (const side of SIDES) {
      addFin(pairedFin(body, sp.fins.pectoral, side), this.fins, finFill, finInk);
      addFin(pairedFin(body, sp.fins.pelvic, side), this.fins, finFill, finInk);
    }
    fish.add(this.fins.group);
    addFin(caudalFin(body), carcass, carcass.add(fill(palette.fin, 0.9), 0.7, 0.9), carcass.add(ink(1, finRay)));

    /* -------------------------------- bones ------------------------------- */
    const bones = skeleton(body);
    const boneThick = carcass.add(ink(3.4));
    const boneThin = carcass.add(ink(1.5));
    this.boneInks.push(boneThick, boneThin);
    // Drawn on both sides of the median plane: the carcass is looked at from each flank in turn.
    for (const side of SIDES) {
      const flank = (lines: Vec3[][]) => lines.map((l) => l.map((q): Vec3 => [q[0], q[1], -side * q[2]]));
      strokes(flank(bones.spine), boneThick, fish, 6);
      strokes(flank([...bones.bones, bones.cavity]), boneThin, fish, 6);
    }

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
      meatFree.add(new Mesh(meat, fleshFree), new Mesh(edge, fleshFree));
      strip.add(new Mesh(edge, k.slice));
      mesh(medianFace(body, { ...face, ns: 4, band: belly }), edgeFlesh, strip, -2);
      mesh(cutFace(body, { side, at: headCut, ns: 16, facing: 1, band: back }), k.slice, meatOn, -2);
      mesh(cutFace(body, { side, at: () => tail, ns: 16, facing: -1, band: back }), k.slice, meatFree, -2);
      mesh(cutFace(body, { side, at: headCut, ns: 4, facing: 1, band: belly }), k.slice, strip, -2);
      mesh(cutFace(body, { side, at: () => tail, ns: 4, facing: -1, band: belly }), k.slice, strip, -2);
      for (const group of [meatOn, meatFree, strip]) {
        group.traverse((o) => {
          if (o instanceof Mesh && (o.material === k.flesh || o.material === fleshFree || o.material === k.slice))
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
        pins: [strokes(pins.bones, pinInk, main, 6), strokes(pins.dots, dotInk, main, 6)],
        contour,
        trimLine: path(trimPath(body, side, SPLIT), this.trimInk, main),
      };
    };
    this.first = buildFillet(-1);
    this.second = buildFillet(1);
    // Only the second fillet is skinned on the plate: the first one keeps its flesh in one piece.
    this.first.fleshFree.uniforms.uClip.value.set(1e3, -1);
    this.scene.add(fish, this.first.part.group, this.second.part.group);

    /* --------------------------- board and shadow ------------------------- */
    const plank = new Shape();
    const [bw, bd, br] = [0.9, 0.56, 0.05];
    plank.moveTo(-bw + br, -bd);
    plank.lineTo(bw - br, -bd);
    plank.quadraticCurveTo(bw, -bd, bw, -bd + br);
    plank.lineTo(bw, bd - br);
    plank.quadraticCurveTo(bw, bd, bw - br, bd);
    plank.lineTo(-bw + br, bd);
    plank.quadraticCurveTo(-bw, bd, -bw, bd - br);
    plank.lineTo(-bw, -bd + br);
    plank.quadraticCurveTo(-bw, -bd, -bw + br, -bd);
    this.boardFill = fill(palette.board);
    this.boardInk = ink(2.2, palette.boardRim);
    mesh(new ShapeGeometry(plank, 6), this.boardFill, this.boardGroup, -5);
    const rim = plank.getPoints(6).map((p): Vec3 => [p.x, p.y, 0]);
    strokes([[...rim, rim[0]]], this.boardInk, this.boardGroup, -4);
    this.boardGroup.rotation.x = -Math.PI / 2;
    this.boardGroup.position.set(0, BOARD_Y, -0.08);
    this.scene.add(this.boardGroup);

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

    /* -------------------------------- knife ------------------------------- */
    // Couteau filet de sole: the origin is the tip, +x runs to the handle, −y is the cutting edge.
    const blade: Array<[number, number]> = [
      [0, 0],
      [0.1, 0.0125],
      [BLADE, 0.017],
      [BLADE, -0.014],
      [0.26, -0.0125],
      [0.09, -0.007],
    ];
    // A little thickness, so that the blade still reads when it is seen from its back.
    const thick = 0.0036;
    const toolInk = ink(1.5);
    const steel = mesh(
      new ExtrudeGeometry(new Shape(blade.map((p) => new Vector2(p[0], p[1]))), { depth: thick, bevelEnabled: false }),
      fill(palette.steel),
      this.knife,
    );
    steel.position.z = -thick / 2;
    strokes(
      [thick / 2 + 0.0004, -thick / 2 - 0.0004].flatMap((z): Vec3[][] => [
        [...blade, blade[0]].map((p): Vec3 => [p[0], p[1], z]),
        [
          [0.05, -0.0015, z],
          [0.26, -0.0065, z],
          [BLADE, -0.008, z],
        ],
      ]),
      toolInk,
      this.knife,
      9,
    );
    const grip = new Shape();
    const [g0, g1, gy, gr] = [BLADE, BLADE + 0.27, 0.02, 0.012];
    grip.moveTo(g0, -gy + 0.004);
    grip.lineTo(g1 - gr, -gy);
    grip.quadraticCurveTo(g1, -gy, g1, -gy + gr);
    grip.lineTo(g1, gy - gr);
    grip.quadraticCurveTo(g1, gy, g1 - gr, gy);
    grip.lineTo(g0, gy - 0.002);
    grip.closePath();
    const handle = mesh(
      new ExtrudeGeometry(grip, { depth: 0.02, bevelEnabled: false }),
      fill(palette.grip),
      this.knife,
    );
    handle.position.z = -0.01;
    for (const x of [BLADE + 0.07, BLADE + 0.19]) {
      for (const z of [0.0104, -0.0104]) {
        const rivet = mesh(new CircleGeometry(0.0048, 14), fill(palette.rivet), this.knife);
        rivet.position.set(x, 0, z);
      }
    }

    /* ------------------------------- pliers ------------------------------- */
    // Pince à désarêter: two flat jaws that meet at the tip (the origin) and are joined at the back.
    const P = PLIERS;
    const jaws: Array<[number, number]> = [
      [0, 0.003],
      [P, 0.017],
      [P + 0.028, 0.012],
      [P + 0.036, 0],
      [P + 0.028, -0.012],
      [P, -0.017],
      [0, -0.003],
      [0, -0.0012],
      [P - 0.01, -0.0105],
      [P + 0.008, 0],
      [P - 0.01, 0.0105],
      [0, 0.0012],
    ];
    const wide = 0.014;
    const tongs = mesh(
      new ExtrudeGeometry(new Shape(jaws.map((p) => new Vector2(p[0], p[1]))), { depth: wide, bevelEnabled: false }),
      fill(palette.steel),
      this.pliers,
    );
    tongs.position.z = -wide / 2;
    strokes(
      [wide / 2 + 0.0004, -wide / 2 - 0.0004].map((z) => [...jaws, jaws[0]].map((p): Vec3 => [p[0], p[1], z])),
      toolInk,
      this.pliers,
      9,
    );
    // The bone the pliers have just pulled out.
    this.pulled = strokes(
      [
        [
          [0.006, 0, 0],
          [-0.03, 0, 0],
        ],
      ],
      ink(1.6),
      this.pliers,
      9,
    );
    for (const tool of [this.knife, this.pliers]) {
      tool.traverse((o) => (o.renderOrder = Math.max(o.renderOrder, 8)));
      this.scene.add(tool);
    }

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
    this.pose = this.finalPose(0);

    /* ------------------------------- wiring ------------------------------- */
    this.resize = new ResizeObserver(() => this.fit());
    this.resize.observe(host);
    canvas.addEventListener("pointerdown", this.onPointerDown);
    canvas.addEventListener("pointermove", this.onPointerMove);
    canvas.addEventListener("pointerup", this.onPointerUp);
    canvas.addEventListener("pointercancel", this.onPointerUp);
    canvas.addEventListener("wheel", this.onWheel, { passive: false });
    canvas.addEventListener("dblclick", this.recenter);
    this.fit();
  }

  /* ------------------------------ public API ------------------------------ */

  setStep(index: number, immediate = false) {
    const i = clamp(index, 0, this.steps.length - 1);
    this.step = i;
    if (immediate || this.options.reducedMotion) {
      this.motion = null;
      this.user = { azimuth: 0, polar: 0, zoom: 1 };
      this.pose = this.finalPose(i);
    } else {
      const to = clonePose(this.steps[i].start);
      const from = this.foldUser();
      const flips = Math.abs(to.roll - from.roll) > 0.1 || Math.abs(to.turn - from.turn) > 0.1;
      this.motion = { from, to, t0: performance.now(), duration: flips ? 1500 : 950, gesture: false };
    }
    this.request();
  }

  /** Plays the gesture of the current step again. */
  replay() {
    const scene = this.steps[this.step];
    if (!scene.gesture || this.options.reducedMotion) return;
    this.motion = {
      from: this.foldUser(),
      to: clonePose(scene.start),
      t0: performance.now(),
      duration: 450,
      gesture: false,
    };
    this.request();
  }

  /** « Voir les arêtes »: skin and flesh turn to tracing paper, bones show through. */
  setXray(on: boolean) {
    this.xrayTarget = on ? 1 : 0;
    if (this.options.reducedMotion) this.xray = this.xrayTarget;
    this.request();
  }

  /** Draws again, for instance once the notes exist in the page and need their positions. */
  refresh() {
    this.request();
  }

  recenter = () => {
    this.user = { azimuth: 0, polar: 0, zoom: 1 };
    this.request();
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.resize.disconnect();
    const c = this.canvas;
    c.removeEventListener("pointerdown", this.onPointerDown);
    c.removeEventListener("pointermove", this.onPointerMove);
    c.removeEventListener("pointerup", this.onPointerUp);
    c.removeEventListener("pointercancel", this.onPointerUp);
    c.removeEventListener("wheel", this.onWheel);
    c.removeEventListener("dblclick", this.recenter);
    for (const d of this.disposables) d.dispose();
    this.renderer.dispose();
  }

  /* -------------------------------- motion -------------------------------- */

  private keep<T extends { dispose: () => void }>(resource: T): T {
    this.disposables.push(resource);
    return resource;
  }

  private finalPose(i: number): Pose {
    const pose = clonePose(this.steps[i].start);
    this.steps[i].gesture?.apply(pose, 1);
    return pose;
  }

  /** The current pose with the visitor's own orbit folded in, so a transition starts from what is on screen. */
  private foldUser(): Pose {
    const from = clonePose(this.pose);
    from.azimuth += this.user.azimuth;
    from.polar = clamp(from.polar + this.user.polar, 0.06, 1.4);
    from.width /= this.user.zoom;
    from.height /= this.user.zoom;
    this.user = { azimuth: 0, polar: 0, zoom: 1 };
    return from;
  }

  private request() {
    if (!this.raf && !this.disposed) this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now;
    let busy = false;

    const m = this.motion;
    if (m) {
      const t = clamp((now - m.t0) / m.duration, 0, 1);
      const scene = this.steps[this.step];
      if (m.gesture) {
        mixPose(m.from, m.from, 0, this.pose);
        scene.gesture?.apply(this.pose, scene.gesture.linear ? t : easeInOut(t));
      } else {
        mixPose(m.from, m.to, easeInOut(t), this.pose);
      }
      if (t >= 1) {
        this.motion =
          !m.gesture && scene.gesture
            ? {
                from: clonePose(scene.start),
                to: scene.start,
                t0: now,
                duration: scene.gesture.duration,
                gesture: true,
              }
            : null;
      }
      busy = true;
    }

    if (Math.abs(this.xray - this.xrayTarget) > 0.002) {
      this.xray += (this.xrayTarget - this.xray) * Math.min(1, dt * 7);
      busy = true;
    } else {
      this.xray = this.xrayTarget;
    }

    this.draw();
    if (busy || this.pointers.size) {
      this.request();
    } else {
      this.last = 0;
    }
  };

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
    const away = 0.3 * easeInOut(clamp((p.peel - 0.8) / 0.2, 0, 1));
    // Freed flesh rides a little higher and further, so that the skin shows along its edge.
    const freed = clamp(p.peel / 0.06, 0, 1);
    s.meatOn.position.y = away;
    s.meatFree.position.set(0, away + 0.012 * freed, -s.side * 0.012 * freed);
    s.contour.visible = p.peel >= 0.8;
    this.first.contour.visible = false;
  }

  private draw() {
    const p = this.pose;
    const x = this.xray;
    this.place(p);

    // Presence of each piece, and « Voir les arêtes ».
    this.carcass.apply(p.carcass, x);
    this.fins.apply(p.carcass * p.fins, x);
    this.first.part.apply(p.first, x);
    this.second.part.apply(1, x);
    this.shadow.opacity = p.carcass;
    const through = x > 0.5;
    for (const material of this.boneInks) material.depthTest = !through;

    this.boardGroup.visible = p.board > 0.01;
    this.boardFill.opacity = p.board;
    this.boardInk.opacity = p.board;

    // Cut lines are drawn as far as the blade has gone, and leave once the piece is off.
    const drawn = (line: Line2, progress: number, gone: number) => {
      const total = line.geometry.attributes.instanceStart.count;
      line.geometry.instanceCount = Math.round(total * clamp(progress, 0, 1));
      line.visible = progress > 0.001 && gone < 0.3;
    };
    drawn(this.cutLines[-1].head, p.cutHead, p.fillet);
    drawn(this.cutLines[-1].back, p.cutBack, p.fillet);
    drawn(this.cutLines[1].head, p.cutHead2, p.second);
    drawn(this.cutLines[1].back, p.cutBack2, p.second);
    this.cutInks[-1].opacity = (1 - clamp(p.fillet / 0.25, 0, 1)) * p.carcass;
    this.cutInks[1].opacity = (1 - clamp(p.second / 0.25, 0, 1)) * p.carcass;
    drawn(this.second.trimLine, p.trimCut, p.trim);
    this.first.trimLine.visible = false;
    this.trimInk.opacity = 1 - clamp(p.trim / 0.25, 0, 1);

    // Pin bones leave the second fillet one by one, from the head.
    for (const line of this.second.pins) {
      const total = line.geometry.attributes.instanceStart.count;
      const left = Math.round(total * (1 - clamp(p.pins, 0, 1)));
      line.geometry.instanceCount = left;
      line.visible = left > 0;
    }

    // The tool in hand: x from the tip to the handle, −y along the cutting edge.
    const ax = p.handle;
    const ay = TMP_A.copy(p.edge).multiplyScalar(-1);
    ay.addScaledVector(ax, -ay.dot(ax)).normalize();
    const az = TMP_B.crossVectors(ax, ay);
    TMP_M.makeBasis(ax, ay, az);
    for (const [tool, size] of [
      [this.knife, clamp(1 - 2 * p.tool, 0, 1)],
      [this.pliers, clamp(2 * p.tool - 1, 0, 1)],
    ] as const) {
      tool.visible = size > 0.01;
      tool.scale.setScalar(Math.max(size, 0.001));
      tool.quaternion.setFromRotationMatrix(TMP_M);
      tool.position.copy(p.tip);
    }
    this.pulled.visible = p.grip > 0.5;

    // Camera: fit the width, and the height on narrow screens.
    const aspect = this.size.x / this.size.y;
    const tanV = Math.tan((this.camera.fov * Math.PI) / 360);
    const zoom = this.user.zoom;
    const distance = Math.max(p.width / zoom / 2 / (tanV * aspect), p.height / zoom / 2 / tanV);
    const polar = clamp(p.polar + this.user.polar, 0.06, 1.4);
    const azimuth = p.azimuth + this.user.azimuth;
    this.camera.position.set(
      p.target.x + distance * Math.sin(polar) * Math.sin(azimuth),
      p.target.y + distance * Math.cos(polar),
      p.target.z + distance * Math.sin(polar) * Math.cos(azimuth),
    );
    this.camera.lookAt(p.target);

    this.renderer.render(this.scene, this.camera);
    this.reportNotes();
  }

  private reportNotes() {
    const p = this.pose;
    // The flank that faces up.
    const up: Side = p.roll < 0 || p.turn > Math.PI / 2 ? 1 : -1;
    const points: NotePoint[] = [];
    for (const note of this.options.notes[this.step] ?? []) {
      const a = note.anchor;
      const v = TMP_A;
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
      } else {
        const pliers = p.tool > 0.5;
        v.set(a.t * (pliers ? PLIERS : BLADE), 0, 0);
        (pliers ? this.pliers : this.knife).localToWorld(v);
      }
      v.project(this.camera);
      points.push({ id: note.id, x: (v.x * 0.5 + 0.5) * this.size.x, y: (-v.y * 0.5 + 0.5) * this.size.y });
    }
    this.options.onNotes(points);
  }

  private fit() {
    const w = Math.max(1, this.host.clientWidth);
    const h = Math.max(1, this.host.clientHeight);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.size.set(w, h);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    for (const outline of this.outlines) {
      outline.uniforms.uResolution.value.set(w * ratio, h * ratio);
      outline.uniforms.uThickness.value = 1.5 * ratio;
    }
    // Draw now: a resized canvas is cleared, and waiting for the next frame would flash.
    if (!this.disposed) this.draw();
  }

  /* ------------------------------- pointers ------------------------------- */

  private onPointerDown = (e: PointerEvent) => {
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });
    this.canvas.setPointerCapture(e.pointerId);
    this.pinch = 0;
    this.request();
  };

  private onPointerMove = (e: PointerEvent) => {
    const prev = this.pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    prev.x = e.clientX;
    prev.y = e.clientY;
    if (this.pointers.size >= 2) {
      const [a, b] = [...this.pointers.values()];
      const span = Math.hypot(a.x - b.x, a.y - b.y);
      if (this.pinch) this.user.zoom = clamp((this.user.zoom * span) / this.pinch, 0.7, 3);
      this.pinch = span;
    } else {
      this.user.azimuth -= dx * 0.006;
      // On a touch screen, a vertical drag scrolls the page (touch-action: pan-y).
      if (prev.type !== "touch") this.user.polar -= dy * 0.005;
    }
    this.request();
  };

  private onPointerUp = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId);
    this.pinch = 0;
  };

  private onWheel = (e: WheelEvent) => {
    // Only a pinch on a trackpad (or Ctrl + wheel) zooms: a plain wheel keeps scrolling the page.
    if (!e.ctrlKey) return;
    e.preventDefault();
    this.user.zoom = clamp(this.user.zoom * Math.exp(-e.deltaY * 0.01), 0.7, 3);
    this.request();
  };
}

const TMP_A = new Vector3();
const TMP_B = new Vector3();
const TMP_C = new Vector3();
const TMP_D = new Vector3();
const TMP_M = new Matrix4();
