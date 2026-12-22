import {
  BufferGeometry,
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
import { createBody, type Body, type Species, type Vec3 } from "./body";
import { caudalFin, medianFin, pairedFin, segments, skeleton, skinCircle, skinLine, type Fin } from "./build";
import type { Anchor, Note } from "./guide";
import { createPalette, type Palette } from "./materials";

/**
 * What every 3D plate shares, whatever lies on the board: the camera and the
 * visitor's hand on it, the knife and the pliers, the motion from one step to
 * the next, and where the handwritten notes go on screen (they stay crisp
 * HTML). A plate renders on demand, with no idle loop. A subclass builds its
 * pieces and its steps, says how a pose moves them (`arrange`), then calls
 * `start`.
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
  /** Where the notes go; `playing` while the gesture of the step is not finished. */
  onNotes: (points: NotePoint[], playing: boolean) => void;
}

/** What the page needs from a plate. */
export type Stage = Pick<PlateStage<BasePose>, "setStep" | "replay" | "setXray" | "refresh" | "recenter" | "dispose">;

/** How a tool is held: where its tip is, where its handle points, where its cutting edge faces. */
export interface Grip {
  tip: Vector3;
  handle: Vector3;
  edge: Vector3;
}

export interface BasePose extends Grip {
  board: number;
  /** In hand: the knife (0), the pliers (1) or nothing (0.5). */
  tool: number;
  /** Whether the pliers hold a bone. */
  grip: number;
  target: Vector3;
  azimuth: number;
  polar: number;
  /** Width and height of the scene that must fit in view. */
  width: number;
  height: number;
}

export interface StepScene<P extends BasePose> {
  start: P;
  /** `linear` gestures run several phases one after the other and ease each of them on their own. */
  gesture?: { duration: number; linear?: boolean; apply: (pose: P, t: number) => void };
}

interface Motion<P> {
  from: P;
  to: P;
  t0: number;
  duration: number;
  gesture: boolean;
}

export const BLADE = 0.42;
export const PLIERS = 0.26;
export const SIDES = [1, -1] as const;

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Progress of one phase of a gesture, eased. */
export const phase = (t: number, a: number, b: number) => easeInOut(clamp((t - a) / (b - a), 0, 1));
export const v3 = (p: Vec3) => new Vector3(p[0], p[1], p[2]);
export const dir = (x: number, y: number, z: number) => new Vector3(x, y, z).normalize();

function clonePose<P extends BasePose>(p: P): P {
  const out = { ...p };
  for (const k of Object.keys(p) as Array<keyof P>) {
    const v = p[k];
    if (v instanceof Vector3) (out[k] as unknown) = v.clone();
  }
  return out;
}

function mixPose<P extends BasePose>(a: P, b: P, t: number, out: P) {
  for (const k of Object.keys(out) as Array<keyof P>) {
    const [va, vb, vo] = [a[k], b[k], out[k]];
    if (typeof va === "number" && typeof vb === "number") (out[k] as unknown) = va + (vb - va) * t;
    else if (va instanceof Vector3 && vb instanceof Vector3 && vo instanceof Vector3) vo.lerpVectors(va, vb, t);
  }
  out.handle.normalize();
  out.edge.normalize();
}

export function along(path: Vector3[], t: number, out: Vector3) {
  const f = clamp(t, 0, 1) * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(f));
  return out.lerpVectors(path[i], path[i + 1], f - i);
}

/** Carries the tool from one grip to another, lifting it off the board on the way. */
export function carry(pose: Grip, from: Grip, to: Grip, k: number, rise = 0.07) {
  pose.tip.lerpVectors(from.tip, to.tip, k);
  pose.tip.y += rise * Math.sin(Math.PI * k);
  pose.handle.lerpVectors(from.handle, to.handle, k).normalize();
  pose.edge.lerpVectors(from.edge, to.edge, k).normalize();
}

export type Fadable = ShaderMaterial | MeshBasicMaterial | LineMaterial;

/** A piece of the scene that can fade as a whole, and turn to tracing paper for « Voir les arêtes ». */
export class Part {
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

export abstract class PlateStage<P extends BasePose> {
  private readonly renderer: WebGLRenderer;
  protected readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(24, 1, 0.05, 30);
  protected readonly body: Body;
  protected readonly palette: Palette;
  protected readonly knife = new Group();
  protected readonly pliers = new Group();
  /** Size of the knife: a fillet lies closer to the eye than a whole fish. */
  protected knifeSize = 1;
  private readonly pulled: LineSegments2;
  private readonly resize: ResizeObserver;
  private readonly disposables: Array<{ dispose: () => void }> = [];

  protected readonly outlines: ShaderMaterial[] = [];
  /** Inks that show through the flesh when « Voir les arêtes » is on. */
  protected readonly boneInks: LineMaterial[] = [];
  /** Bones seen through a whole fish turn pale on the dark plate, where ink would be lost. */
  protected paleBones = 0;
  protected readonly boardFill: MeshBasicMaterial;
  private readonly boardInk: LineMaterial;
  protected readonly boardGroup = new Group();

  protected steps: StepScene<P>[] = [];
  protected pose!: P;
  private motion: Motion<P> | null = null;
  protected step = 0;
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
    protected readonly options: StageOptions,
    /** Half width, half depth and corner radius of the board, then where its centre lies. */
    board: { size: [number, number, number]; at: [number, number, number] },
  ) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    this.renderer.setClearColor(0x000000, 0);
    this.body = createBody(options.species);
    this.palette = createPalette(options.palette, options.species.look);
    const palette = this.palette;
    const ink = this.ink.bind(this);
    const fill = this.fill.bind(this);
    const mesh = this.mesh.bind(this);
    const strokes = this.strokes.bind(this);

    /* -------------------------------- board ------------------------------- */
    const plank = new Shape();
    const [bw, bd, br] = board.size;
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
    this.boardGroup.position.set(...board.at);
    this.scene.add(this.boardGroup);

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
    this.resize = new ResizeObserver(() => this.fit());
  }

  /** Where a pose puts every piece, and how present each one is; `xray` is « Voir les arêtes », from 0 to 1. */
  protected abstract arrange(pose: P, xray: number): void;

  /** The point a note is pinned on (anywhere but on the tool in hand), in world coordinates. */
  protected abstract locate(anchor: Exclude<Anchor, { on: "knife" }>, out: Vector3): void;

  /** Whether going from one pose to the other turns the fish over, which takes a longer moment. */
  protected turnsOver(from: P, to: P): boolean {
    void [from, to];
    return false;
  }

  /** Called by the subclass once its pieces and its steps exist. */
  protected start() {
    this.pose = this.finalPose(0);
    this.resize.observe(this.host);
    const canvas = this.canvas;
    canvas.addEventListener("pointerdown", this.onPointerDown);
    canvas.addEventListener("pointermove", this.onPointerMove);
    canvas.addEventListener("pointerup", this.onPointerUp);
    canvas.addEventListener("pointercancel", this.onPointerUp);
    canvas.addEventListener("wheel", this.onWheel, { passive: false });
    canvas.addEventListener("dblclick", this.recenter);
    this.fit();
  }

  /* ------------------------------ drawing kit ----------------------------- */

  protected keep<T extends { dispose: () => void }>(resource: T): T {
    this.disposables.push(resource);
    return resource;
  }

  protected ink(linewidth: number, color = this.palette.ink) {
    return this.keep(new LineMaterial({ color, linewidth, transparent: true, depthWrite: false }));
  }

  protected fill(color: string, opacity = 1) {
    return this.keep(
      new MeshBasicMaterial({ color, side: DoubleSide, transparent: true, opacity, depthWrite: opacity === 1 }),
    );
  }

  protected mesh(geometry: BufferGeometry, material: Mesh["material"], parent: Object3D, order = 0) {
    this.keep(geometry);
    const m = new Mesh(geometry, material);
    m.renderOrder = order;
    parent.add(m);
    return m;
  }

  protected strokes(lines: Vec3[][], material: LineMaterial, parent: Object3D, order = 2) {
    const geometry = this.keep(new LineSegmentsGeometry().setPositions(segments(lines)));
    const line = new LineSegments2(geometry, material);
    line.renderOrder = order;
    parent.add(line);
    return line;
  }

  protected path(points: Vec3[], material: LineMaterial, parent: Object3D) {
    const geometry = this.keep(new LineGeometry().setPositions(points.flat()));
    const line = new Line2(geometry, material);
    line.renderOrder = 7;
    parent.add(line);
    return line;
  }

  /** Cut lines are drawn as far as the blade has gone, and leave once the piece is off. */
  protected drawn(line: Line2, progress: number, gone: number) {
    const total = line.geometry.attributes.instanceStart.count;
    line.geometry.instanceCount = Math.round(total * clamp(progress, 0, 1));
    line.visible = progress > 0.001 && gone < 0.3;
  }

  /** The marks of the head: gill cover, mouth, eyes, and the barbel of the fish that have one. */
  protected drawHead(part: Part, fine: LineMaterial) {
    const { body, palette } = this;
    const sp = this.options.species;
    const fish = part.group;
    const skinInk = part.add(this.ink(1.5), 0.55);
    const head: Vec3[][] = [];
    const thin: Vec3[][] = [];
    for (const side of SIDES) {
      head.push(skinLine(body, sp.head.opercle, side), skinLine(body, sp.head.mouth, side, 12));
      head.push(skinCircle(body, sp.head.eye.u, sp.head.eye.y, sp.head.eye.r, side));
      thin.push(skinLine(body, sp.head.preopercle, side, 14));
      // The eye: a golden iris, the pupil and a glint, as small discs laid on the skin.
      const th = body.theta(side, body.sAt(sp.head.eye.u, sp.head.eye.y));
      const out = v3(body.normal(sp.head.eye.u, th));
      const disc = (radius: number, color: string, off: number, du = 0, dy = 0) => {
        const centre = v3(body.onSkin(sp.head.eye.u + du, sp.head.eye.y + dy, side, off));
        const m = this.mesh(new CircleGeometry(radius, 24), part.add(this.fill(color)), fish, 3);
        m.position.copy(centre);
        m.lookAt(centre.clone().add(out));
      };
      const r = sp.head.eye.r;
      disc(r, palette.iris, 0.002);
      disc(r * 0.55, palette.ink, 0.003, -0.002);
      disc(r * 0.17, "#ffffff", 0.004, -0.006, r * 0.3);
    }
    if (sp.head.barbel) head.push(sp.head.barbel.map(([u, y]): Vec3 => [body.x(u), y, 0]));
    this.strokes(head, skinInk, fish);
    this.strokes(thin, fine, fish);
  }

  /** The fins: the ones a cook trims (ébarber) in `trimmed`, the tail fin with the fish itself. */
  protected drawFins(part: Part, trimmed: Part) {
    const { body, palette } = this;
    const { fins } = this.options.species;
    const finRay = `#${new Color(palette.fin).lerp(new Color(palette.ink), 0.62).getHexString()}`;
    const addFin = (fin: Fin, to: Part, fillMaterial: MeshBasicMaterial, inkMaterial: LineMaterial) => {
      this.mesh(fin.geometry, fillMaterial, to.group, 1);
      this.strokes([fin.outline, ...fin.rays], inkMaterial, to.group);
    };
    const finFill = trimmed.add(this.fill(palette.fin, 0.9), 0.7, 0.9);
    const finInk = trimmed.add(this.ink(1, finRay), 0.45);
    for (const fin of [...fins.dorsal, ...fins.anal]) addFin(medianFin(body, fin), trimmed, finFill, finInk);
    for (const side of SIDES) {
      addFin(pairedFin(body, fins.pectoral, side), trimmed, finFill, finInk);
      addFin(pairedFin(body, fins.pelvic, side), trimmed, finFill, finInk);
    }
    part.group.add(trimmed.group);
    addFin(caudalFin(body), part, part.add(this.fill(palette.fin, 0.9), 0.7, 0.9), part.add(this.ink(1, finRay)));
  }

  protected drawBones(part: Part) {
    const bones = skeleton(this.body);
    const boneThick = part.add(this.ink(3.4));
    const boneThin = part.add(this.ink(1.5));
    this.boneInks.push(boneThick, boneThin);
    // Drawn on both sides of the median plane: the carcass is looked at from each flank in turn.
    for (const side of SIDES) {
      const flank = (lines: Vec3[][]) => lines.map((l) => l.map((q): Vec3 => [q[0], q[1], -side * q[2]]));
      this.strokes(flank(bones.spine), boneThick, part.group, 6);
      this.strokes(flank([...bones.bones, bones.cavity]), boneThin, part.group, 6);
    }
    return bones;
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
      this.motion = {
        from,
        to,
        t0: performance.now(),
        duration: this.turnsOver(from, to) ? 1500 : 950,
        gesture: false,
      };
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

  private finalPose(i: number): P {
    const pose = clonePose(this.steps[i].start);
    this.steps[i].gesture?.apply(pose, 1);
    return pose;
  }

  /** The current pose with the visitor's own orbit folded in, so a transition starts from what is on screen. */
  private foldUser(): P {
    const from = clonePose(this.pose);
    from.azimuth += this.user.azimuth;
    from.polar = clamp(from.polar + this.user.polar, 0.06, 1.4);
    from.width /= this.user.zoom;
    from.height /= this.user.zoom;
    this.user = { azimuth: 0, polar: 0, zoom: 1 };
    return from;
  }

  protected request() {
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

  private draw() {
    const p = this.pose;
    this.arrange(p, this.xray);
    const through = this.xray > 0.5;
    for (const material of this.boneInks) {
      material.depthTest = !through;
      material.color.set(this.palette.ink).lerp(PALE, this.options.palette.dark ? this.paleBones : 0);
    }
    this.boardGroup.visible = p.board > 0.01;
    this.boardFill.opacity = p.board;
    this.boardInk.opacity = p.board;

    // The tool in hand: x from the tip to the handle, −y along the cutting edge.
    const ax = p.handle;
    const ay = TMP_A.copy(p.edge).multiplyScalar(-1);
    ay.addScaledVector(ax, -ay.dot(ax)).normalize();
    const az = TMP_B.crossVectors(ax, ay);
    TMP_M.makeBasis(ax, ay, az);
    for (const [tool, size] of [
      [this.knife, this.knifeSize * clamp(1 - 2 * p.tool, 0, 1)],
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
    const pliers = this.pose.tool > 0.5;
    const points: NotePoint[] = [];
    for (const note of this.options.notes[this.step] ?? []) {
      const a = note.anchor;
      const v = TMP_A;
      if (a.on === "knife") {
        v.set(a.t * (pliers ? PLIERS : BLADE), 0, 0);
        (pliers ? this.pliers : this.knife).localToWorld(v);
      } else this.locate(a, v);
      v.project(this.camera);
      points.push({ id: note.id, x: (v.x * 0.5 + 0.5) * this.size.x, y: (-v.y * 0.5 + 0.5) * this.size.y });
    }
    this.options.onNotes(points, this.motion !== null && Boolean(this.steps[this.step].gesture));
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

const PALE = new Color("#efe6d4");
const TMP_A = new Vector3();
const TMP_B = new Vector3();
const TMP_M = new Matrix4();
