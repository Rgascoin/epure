import {
  CircleGeometry,
  Color,
  DoubleSide,
  Group,
  MeshBasicMaterial,
  PlaneGeometry,
  Quaternion,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  Vector3,
} from "three";
import type { Anchor } from "../gestures/guide";
import { outlineMaterial } from "../plate/outline";
import { platePalette } from "../plate/palette";
import { blotTexture } from "../plate/shadow";
import {
  type BasePose,
  type Grip,
  Part,
  PlateStage,
  type StageOptions,
  type StepScene,
  type Vec3,
  along,
  carry,
  clamp,
  easeInOut,
  phase,
} from "../plate/plate-stage";
import { project, type SolidPiece } from "../plate/solid";
import { CUTS, FAT, LEAN, magret, type MagretModel } from "./magret";

/**
 * « Quadriller un magret »: the breast of a duck trimmed on its flesh side,
 * turned over and scored, cooked, then sliced on the bias.
 */

interface MagretPose extends BasePose {
  /** Flesh up (0) or skin up (1). */
  flip: number;
  /** Each strip of fat: on (0), set aside (1), gone (2); then the sinew. */
  near: number;
  far: number;
  nerve: number;
  /** Cuts made in the skin, one way then the other, as shares of all of them. */
  score: number;
  cross: number;
  cooked: number;
  pan: number;
  slices: number;
}

export interface MagretStageOptions extends StageOptions {
  model: MagretModel;
}

/** Distance between two cuts of the skin: about 1 cm. */
const GAP = 0.036;
/** Cuts each way, the first one at `-SPAN` from the middle. */
const COUNT = 15;
const SPAN = ((COUNT - 1) / 2) * GAP;
const HEIGHT = 0.096;
const LIGHT = new Vector3(-0.45, 0.75, 0.5).normalize();

function magretMaterial() {
  const c = (v: string) => ({ value: new Color(v) });
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: {
      uSkin: c("#f3dcb4"),
      uFat: c("#fbf0d9"),
      uMeat: c("#a93b3c"),
      uSeam: c("#d98377"),
      uGold: c("#c8762c"),
      uMelt: c("#efc983"),
      uBrown: c("#8d6047"),
      uRose: c("#d4716a"),
      uInk: c("#1b1712"),
      uLight: { value: LIGHT },
      uCooked: { value: 0 },
      uScore: { value: 0 },
      uCross: { value: 0 },
      uOpacity: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute float kind;
      attribute float deep;
      varying float vKind;
      varying float vDeep;
      varying vec3 vLocal;
      varying vec3 vRest;
      varying vec3 vNormal;
      void main() {
        vKind = kind;
        vDeep = deep;
        vLocal = position;
        vRest = normal;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSkin;
      uniform vec3 uFat;
      uniform vec3 uMeat;
      uniform vec3 uSeam;
      uniform vec3 uGold;
      uniform vec3 uMelt;
      uniform vec3 uBrown;
      uniform vec3 uRose;
      uniform vec3 uInk;
      uniform vec3 uLight;
      uniform float uCooked;
      uniform float uScore;
      uniform float uCross;
      uniform float uOpacity;
      varying float vKind;
      varying float vDeep;
      varying vec3 vLocal;
      varying vec3 vRest;
      varying vec3 vNormal;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = p - i;
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }
      // One family of parallel cuts: x is the distance to the nearest one already made, in units of the gap.
      float cut(float s, float made) {
        float f = (s + ${SPAN.toFixed(4)}) / ${GAP.toFixed(4)};
        float i = floor(f + 0.5);
        return i < 0.0 || i >= floor(made * ${COUNT}.0 + 0.001) ? 1.0 : abs(f - i);
      }

      void main() {
        float light = dot(normalize(vNormal), uLight);
        float grain = noise(vLocal.xz * 26.0) * 0.6 + noise(vLocal.xz * 61.0) * 0.4;
        float edge = ${FAT.toFixed(4)} + 0.003 * (noise(vLocal.xz * 34.0) - 0.5);
        vec3 color;
        if (vLocal.y < edge || vKind > 1.5) {
          color = mix(uFat, mix(uFat, uGold, 0.45), uCooked * (vKind < 0.5 ? 1.0 : 0.45));
          // The skin itself: the underside, and a thin line where it is sliced.
          float skin = vKind < 0.5 || (vKind > 1.5 && vKind < 2.5) ? smoothstep(0.25, 0.6, -vRest.y) : 1.0 - smoothstep(0.0028, 0.0042, vLocal.y);
          vec3 coat = mix(uSkin, mix(uGold, uBrown, 0.75 * smoothstep(0.35, 0.8, grain)), uCooked);
          color = mix(color, coat, skin);
          if (vKind < 0.5) {
            float d = min(cut((vLocal.x + vLocal.z) * 0.7071, uScore), cut((vLocal.x - vLocal.z) * 0.7071, uCross));
            float px = fwidth(vLocal.x) / ${GAP.toFixed(4)} * 0.7;
            float wide = 0.075 + 0.05 * uCooked;
            float open = (1.0 - smoothstep(wide, wide + px, d)) * skin;
            color = mix(color, uInk, (1.0 - smoothstep(wide + 0.035, wide + 0.035 + px, d)) * skin * 0.6);
            color = mix(color, mix(uFat, uMelt, uCooked), open);
          }
        } else if (vKind < 0.5) {
          // The outside of the muscle, under its silvery film.
          float w = (vLocal.z * 0.9 + vLocal.x * 0.34) * 60.0 + 0.7 * grain;
          float line = 1.0 - smoothstep(0.1, 0.25 + fwidth(w), abs(fract(w) - 0.5));
          color = mix(uMeat, uSeam, line * 0.34 + 0.12 * grain);
          color = mix(color, mix(uBrown, uInk, 0.12 * grain), uCooked * 0.9);
        } else {
          // A slice: raw, or rosy at its heart and brown at the rim.
          vec2 q = vec2(vLocal.y * 1.3 + vLocal.x * 0.2, vLocal.z) * 88.0;
          vec3 raw = mix(uMeat, uSeam, 0.4 * smoothstep(0.55, 0.8, noise(q)));
          vec3 done = mix(uBrown, uRose, smoothstep(0.002, 0.017, vDeep));
          done = mix(done, uFat, 0.16 * smoothstep(0.55, 0.8, noise(q)));
          color = mix(raw, done, uCooked);
        }
        color = mix(color, mix(color, uInk, 0.5), (1.0 - smoothstep(-0.3, 0.5, light)) * 0.34);
        color = mix(color, vec3(1.0), smoothstep(0.8, 1.0, light) * 0.18);
        gl_FragColor = vec4(color, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
}

export class MagretStage extends PlateStage<MagretPose> {
  private readonly part = new Part();
  private readonly flesh: ShaderMaterial;
  private readonly whole = new Group();
  private readonly strips: Group[];
  private readonly nerve = new Group();
  private readonly slices: Group[];
  private readonly pan = new Part();
  private readonly shadow: MeshBasicMaterial;
  private readonly pins = new WeakMap<object, Vec3>();

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: MagretStageOptions) {
    super(
      canvas,
      host,
      options,
      platePalette(options.palette),
      { size: [0.62, 0.42, 0.045], at: [0.02, -0.004, 0.02] },
      "boning",
    );
    const { model } = options;
    const { part } = this;
    this.flesh = part.add(this.keep(magretMaterial()));
    const outline = part.add(this.keep(outlineMaterial(this.palette, 1.5, 0.00004)));
    this.outlines.push(outline);
    const line = part.add(this.ink(1.3));
    const put = (
      piece: SolidPiece,
      group: Group,
      parent: Group,
      material = this.flesh as MeshBasicMaterial | ShaderMaterial,
    ) => {
      this.mesh(piece.geometry.clone(), material, group);
      this.mesh(piece.hull.clone(), outline, group, 1);
      if (piece.edges.length) this.strokes(piece.edges, line, group);
      parent.add(group);
      return group;
    };
    put(model.body, this.whole, part.group);
    this.strips = model.trimmings.map((t) => put(t, new Group(), part.group));
    put(model.nerve, this.nerve, part.group, part.add(this.fill("#f4ece0")));
    this.slices = model.slices.map((s) => put(s, new Group(), part.group));
    this.scene.add(part.group);
    this.shadow = this.keep(
      new MeshBasicMaterial({ map: this.keep(blotTexture(this.palette.shadow)), transparent: true, depthWrite: false }),
    );
    const shadow = this.mesh(new PlaneGeometry(0.98, 0.56), this.shadow, this.scene, -1);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.02, 0.0012, 0.015);

    /* --------------------------------- pan --------------------------------- */
    const dark = options.palette.dark;
    const disc = (r: number, y: number, colour: string, order: number) => {
      const m = this.mesh(new CircleGeometry(r, 80), this.pan.add(this.fill(colour)), this.pan.group, order);
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
    };
    const handle = new Shape();
    handle.moveTo(0.42, -0.028);
    handle.lineTo(0.86, -0.036);
    handle.quadraticCurveTo(0.9, 0, 0.86, 0.036);
    handle.lineTo(0.42, 0.028);
    const grip = this.mesh(
      new ShapeGeometry(handle, 8),
      this.pan.add(this.fill(dark ? "#5b534c" : "#4a433d")),
      this.pan.group,
      -4,
    );
    grip.rotation.set(-Math.PI / 2, 0, -0.5);
    disc(0.46, -0.006, dark ? "#6a625a" : "#5a524b", -3);
    disc(0.415, -0.004, dark ? "#4b443e" : "#3c3631", -2);
    const ring = (r: number, y: number): Vec3[] =>
      Array.from({ length: 81 }, (_, i) => [r * Math.cos((i / 40) * Math.PI), y, r * Math.sin((i / 40) * Math.PI)]);
    this.strokes([ring(0.46, -0.0055), ring(0.415, -0.0035)], this.pan.add(this.ink(1.5)), this.pan.group, -1);
    this.scene.add(this.pan.group);

    this.steps = this.script();
    this.start();
  }

  /** The knife round the edge, on one side, from the thick end to the thin one. */
  private trimming(side: 1 | -1): (k: number) => Grip {
    const points = Array.from({ length: 24 }, (_, i) => {
      const x = -0.3 + (0.61 * i) / 23;
      const p = project([x, 0.012, side * 0.16], [magret, (_x, y) => y - 0.012, (a) => a - x], 20);
      return new Vector3(clamp(p[0], -0.33, 0.33), 0.004, clamp(p[2], -0.17, 0.17));
    });
    const handle = side > 0 ? new Vector3(0.62, 0.6, 0.5) : new Vector3(0.72, 0.68, 0.12);
    return (k) => ({
      tip: along(points, k, new Vector3()),
      handle: handle.clone().normalize(),
      edge: new Vector3(0.4, -0.9, 0).normalize(),
    });
  }

  /** The blade along one cut of the skin (skin up): `i` counts them, `k` runs along the cut. */
  private scoring(i: number, k: number, cross: boolean): Grip {
    const s = -SPAN + i * GAP;
    const sign = cross ? -1 : 1;
    // Turned over about its length, z changes sign: x + z of the skin is x − z on the board.
    const half = 0.2;
    const l = -half + 2 * half * k;
    const x = (s + l) * 0.7071;
    const z = -sign * (s - l) * 0.7071;
    // Off the magret, the blade stops at its edge.
    const inside = magret(x, 0.01, -z) < 0.004;
    return {
      tip: new Vector3(x, inside ? HEIGHT - 0.012 : HEIGHT + 0.01, z),
      handle: new Vector3(0.5, 0.62, 0.6).normalize(),
      edge: new Vector3(-0.35, -0.9, 0).normalize(),
    };
  }

  /** The blade on the bias, across the magret lying on its skin. */
  private slicing(i: number, k: number): Grip {
    const y = 0.1 - 0.094 * k;
    return {
      tip: new Vector3(CUTS[i] + (y - 0.04) * LEAN, y, -0.17 + 0.05 * k),
      handle: new Vector3(0, 0.12, 1).normalize(),
      edge: new Vector3(-LEAN, -1, 0).normalize(),
    };
  }

  private hold(pose: Grip, g: Grip) {
    pose.tip.copy(g.tip);
    pose.handle.copy(g.handle);
    pose.edge.copy(g.edge);
  }

  private script(): StepScene<MagretPose>[] {
    const rest: Grip = {
      tip: new Vector3(-0.2, 0.012, 0.37),
      handle: new Vector3(1, 0, 0.03).normalize(),
      edge: new Vector3(0, 0, -1),
    };
    const base: MagretPose = {
      flip: 0,
      near: 0,
      far: 0,
      nerve: 0,
      score: 0,
      cross: 0,
      cooked: 0,
      pan: 0,
      slices: 0,
      board: 1,
      tool: 0,
      grip: 0,
      ...rest,
      target: new Vector3(0.03, 0.02, 0.09),
      azimuth: 0.12,
      polar: 0.72,
      width: 1.06,
      height: 0.76,
    };
    const trimmed = { near: 2, far: 2, nerve: 2 };
    const [nearSide, farSide] = [this.trimming(1), this.trimming(-1)];
    const nerveGrip = (k: number): Grip => ({
      tip: new Vector3(0.01 + 0.15 * k, 0.088 - 0.01 * k, 0.022 + 0.01 * k),
      handle: new Vector3(0.3, 0.2, 0.93).normalize(),
      edge: new Vector3(1, -0.12, 0).normalize(),
    });
    /** Scores every cut one way while `t` runs from 0 to 1. */
    const passes = (pose: MagretPose, t: number, cross: boolean) => {
      const f = clamp(t, 0, 0.9999) * COUNT;
      const i = Math.floor(f);
      const local = f - i;
      pose[cross ? "cross" : "score"] = (i + (local > 0.6 ? 1 : 0)) / COUNT;
      if (local <= 0.7 || i === COUNT - 1) this.hold(pose, this.scoring(i, clamp(local / 0.7, 0, 1), cross));
      else carry(pose, this.scoring(i, 1, cross), this.scoring(i + 1, 0, cross), (local - 0.7) / 0.3, 0.03);
    };
    return [
      // 1. Prendre ses repères
      { start: base },
      // 2. Parer
      {
        start: { ...base, ...nearSide(0) },
        gesture: {
          duration: 6400,
          linear: true,
          apply: (pose, t) => {
            const [a, b, c] = [phase(t, 0.02, 0.28), phase(t, 0.38, 0.62), phase(t, 0.72, 0.84)];
            pose.near = phase(t, 0.28, 0.4);
            pose.far = phase(t, 0.62, 0.74);
            pose.nerve = phase(t, 0.84, 0.94);
            if (t < 0.28) this.hold(pose, nearSide(a));
            else if (t < 0.38) carry(pose, nearSide(1), farSide(0), phase(t, 0.28, 0.38), 0.12);
            else if (t < 0.62) this.hold(pose, farSide(b));
            else if (t < 0.72) carry(pose, farSide(1), nerveGrip(0), phase(t, 0.62, 0.72), 0.12);
            else if (t < 0.86) this.hold(pose, nerveGrip(c));
            else carry(pose, nerveGrip(1), rest, phase(t, 0.86, 1), 0.1);
          },
        },
      },
      // 3. Quadriller la peau
      {
        start: { ...base, ...trimmed, flip: 1, ...this.scoring(0, 0, false) },
        gesture: {
          duration: 9000,
          linear: true,
          apply: (pose, t) => {
            if (t < 0.46) passes(pose, t / 0.46, false);
            else if (t < 0.5) {
              pose.score = 1;
              carry(pose, this.scoring(COUNT - 1, 1, false), this.scoring(0, 0, true), (t - 0.46) / 0.04, 0.05);
            } else if (t < 0.95) {
              pose.score = 1;
              passes(pose, (t - 0.5) / 0.45, true);
            } else {
              pose.score = pose.cross = 1;
              carry(pose, this.scoring(COUNT - 1, 1, true), rest, phase(t, 0.95, 1), 0.08);
            }
          },
        },
      },
      // 4. Cuire et laisser reposer
      {
        start: {
          ...base,
          ...trimmed,
          score: 1,
          cross: 1,
          board: 0,
          pan: 1,
          tool: 0.5,
          target: new Vector3(0.06, 0, 0.02),
          polar: 0.62,
          width: 1.22,
          height: 0.86,
        },
        gesture: {
          duration: 4200,
          linear: true,
          apply: (pose, t) => {
            pose.cooked = phase(t, 0.05, 0.62);
            pose.flip = phase(t, 0.6, 0.95);
          },
        },
      },
      // 5. Trancher en biais
      {
        start: {
          ...base,
          ...trimmed,
          score: 1,
          cross: 1,
          cooked: 1,
          ...this.slicing(0, 0),
          azimuth: 0.42,
          polar: 0.85,
        },
        gesture: {
          duration: 900 * CUTS.length + 700,
          linear: true,
          apply: (pose, t) => {
            const n = CUTS.length;
            const f = clamp(t / 0.93, 0, 1) * n;
            const i = Math.min(n - 1, Math.floor(f));
            const local = f - i;
            pose.slices = i + phase(local, 0.5, 1);
            if (t >= 0.93) carry(pose, this.slicing(n - 1, 1), rest, phase(t, 0.93, 1), 0.12);
            else if (local < 0.6 || i === n - 1) this.hold(pose, this.slicing(i, clamp(local / 0.6, 0, 1)));
            else carry(pose, this.slicing(i, 1), this.slicing(i + 1, 0), phase(local, 0.6, 1), 0.03);
          },
        },
      },
    ];
  }

  protected turnsOver(from: MagretPose, to: MagretPose) {
    return Math.abs(from.flip - to.flip) > 0.5;
  }

  protected arrange(p: MagretPose) {
    this.part.apply(1, 0);
    this.pan.apply(p.pan, 0);
    const g = this.part.group;
    g.rotation.x = Math.PI * p.flip;
    g.position.set(0, HEIGHT * p.flip + 0.16 * Math.sin(Math.PI * p.flip), 0);
    this.shadow.opacity = 1 - 0.6 * Math.sin(Math.PI * p.flip);
    const u = this.flesh.uniforms;
    u.uCooked.value = p.cooked;
    u.uScore.value = p.score;
    u.uCross.value = p.cross;

    this.strips.forEach((strip, i) => {
      const k = i ? p.far : p.near;
      const s = i ? -1 : 1;
      strip.position.set(0, 0.03 * Math.sin(Math.PI * clamp(k, 0, 1)), s * 0.055 * Math.min(1, k));
      strip.visible = k < 1.5;
    });
    const n = clamp(p.nerve, 0, 1);
    this.nerve.position.set(0.27 * n, -0.075 * n + 0.08 * Math.sin(Math.PI * n), 0.14 * n);
    this.nerve.visible = p.nerve < 1.5;

    const cut = p.slices > 0.001;
    this.whole.visible = !cut;
    // Each slice lies down a little on the one before it, then they spread.
    this.slices.forEach((slice, i) => {
      slice.visible = cut;
      const at = CUTS[Math.min(i, CUTS.length - 1)];
      const own = easeInOut(clamp(p.slices - i, 0, 1));
      let spread = 0;
      for (let j = i; j < CUTS.length; j++) spread += easeInOut(clamp(p.slices - j, 0, 1));
      const turn = TMP_Q.setFromAxisAngle(Z, i < CUTS.length ? -0.3 * own : 0);
      slice.quaternion.copy(turn);
      const foot = TMP_V.set(at, 0, 0);
      slice.position.copy(foot).sub(foot.clone().applyQuaternion(turn));
      slice.position.x += 0.0125 * spread;
    });
  }

  protected locate(a: Exclude<Anchor, { on: "knife" }>, v: Vector3) {
    if (a.on === "board") v.set(a.x, a.y, a.z);
    if (a.on !== "bird") return;
    let q = this.pins.get(a);
    if (!q) this.pins.set(a, (q = a.inside ? a.at : project(a.at, [magret], 12)));
    v.set(...q);
    const group =
      a.piece === "strip"
        ? this.strips[0]
        : a.piece?.startsWith("slice")
          ? this.slices[+a.piece.slice(5)]
          : this.part.group;
    group.localToWorld(v);
  }
}

const Z = new Vector3(0, 0, 1);
const TMP_Q = new Quaternion();
const TMP_V = new Vector3();
