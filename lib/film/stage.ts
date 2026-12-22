import {
  BackSide,
  BoxGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Fog,
  HalfFloatType,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  type Object3D,
  PCFShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene as ThreeScene,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { FXAAPass } from "three/addons/postprocessing/FXAAPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { Kit } from "./kit";
import { clamp, deg, easeInOut, lerp } from "./math";
import { timeline, type Timeline } from "./timeline";
import type { Film, Mood, Scene, Shot } from "./types";

/**
 * The studio: one renderer, one set of lights, one camera. `draw(t)` paints
 * the picture of the instant `t`, whatever was shown before. Scenes are built
 * when they are first needed.
 */

export interface NoteSpot {
  id: string;
  x: number;
  y: number;
}

export type Quality = "light" | "full";

const BLEND = 1.05;
/** The main light comes from behind, on the left, like a window: it shapes the food and draws its gloss. */
const WINDOW: [number, number, number] = [-5.2, 8.6, -3.4];

interface Loaded {
  scene: Scene;
  play: (t: number, end: number) => void;
}

export class FilmStage {
  readonly timeline: Timeline;
  private readonly renderer: WebGLRenderer;
  private readonly world = new ThreeScene();
  private readonly camera = new PerspectiveCamera(26, 1, 0.1, 60);
  private readonly kit = new Kit();
  private readonly key: DirectionalLight;
  private readonly fill: HemisphereLight;
  private readonly front = new DirectionalLight("#fff3e6", 0.5);
  private readonly lamp: PointLight;
  private readonly floor: MeshStandardMaterial;
  private readonly fog: Fog;
  private readonly composer: EffectComposer;
  private readonly ao: GTAOPass | null;
  private readonly grade: ShaderPass;
  private readonly loaded = new Map<number, Loaded>();
  private size = new Vector2(1, 1);
  private readonly scratch = new Vector3();
  /** Added by the visitor's hand while the film is paused. */
  orbit = { azimuth: 0, elevation: 0 };

  constructor(
    canvas: HTMLCanvasElement,
    private readonly film: Film,
    private readonly quality: Quality,
  ) {
    this.timeline = timeline(film);
    const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
    this.renderer = renderer;
    renderer.toneMapping = NeutralToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;

    /* ---------------------------------- light --------------------------------- */
    const pmrem = new PMREMGenerator(renderer);
    const studio = softStudio();
    this.world.environment = this.kit.keep(pmrem.fromScene(studio, 0.035)).texture;
    studio.traverse((o: Object3D) => {
      if (o instanceof Mesh) {
        o.geometry.dispose();
        (o.material as MeshBasicMaterial).dispose();
      }
    });
    pmrem.dispose();

    this.key = new DirectionalLight("#fff4e4", 2);
    this.key.castShadow = true;
    const map = quality === "full" ? 2048 : 1024;
    this.key.shadow.mapSize.set(map, map);
    this.key.shadow.radius = quality === "full" ? 5 : 3;
    this.key.shadow.bias = -0.0004;
    this.key.shadow.normalBias = 0.025;
    const s = this.key.shadow.camera;
    [s.left, s.right, s.top, s.bottom, s.near, s.far] = [-5.5, 5.5, 5.5, -5.5, 1, 22];
    // The table sends light back up: without it, the undersides turn black.
    this.fill = new HemisphereLight("#fff8ee", "#e8d3b8", 0.5);
    this.lamp = new PointLight("#ff9a45", 0, 9, 1.6);
    this.front.position.set(3, 4, 9);
    this.world.add(this.front, this.key, this.key.target, this.fill, this.lamp);

    this.floor = this.kit.keep(new MeshStandardMaterial({ roughness: 0.96, envMapIntensity: 0.55 }));
    const ground = new Mesh(this.kit.keep(new PlaneGeometry(90, 90)), this.floor);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.world.add(ground);
    this.fog = new Fog("#ffffff", 14, 34);
    this.world.fog = this.fog;
    this.world.background = new Color("#ffffff");

    /* --------------------------------- picture -------------------------------- */
    const target = this.kit.keep(new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }));
    this.composer = new EffectComposer(renderer, target);
    this.composer.addPass(new RenderPass(this.world, this.camera));
    this.ao = quality === "full" ? new GTAOPass(this.world, this.camera, 1, 1) : null;
    if (this.ao) {
      this.ao.blendIntensity = 0.7;
      this.ao.updateGtaoMaterial({ radius: 0.32, distanceExponent: 1.4, thickness: 1, scale: 1.15, samples: 12 });
      this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
      // A sheet has two faces: seen from behind, it must hide what is on its other side here too.
      this.ao.normalMaterial.side = DoubleSide;
      this.hideOverlays(this.ao);
      this.composer.addPass(this.ao);
    }
    this.composer.addPass(new OutputPass());
    // The contact shadows are drawn without smoothing: their edges are softened here.
    this.composer.addPass(new FXAAPass());
    this.grade = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uAspect: { value: 1 }, uGrain: { value: 0.016 } },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse; uniform float uTime; uniform float uAspect; uniform float uGrain; varying vec2 vUv;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          vec2 q = (vUv - 0.5) * vec2(min(uAspect, 1.0), min(1.0 / uAspect, 1.0));
          c *= 1.0 - 0.26 * smoothstep(0.34, 0.85, length(q));
          // A slight S curve and warmth, then the grain of paper.
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.1);
          c *= vec3(1.006, 1.0, 0.994);
          c += (hash(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * uGrain;
          gl_FragColor = vec4(c, 1.0);
        }
      `,
    });
    this.composer.addPass(this.grade);
  }

  /** Steam, flames and glass have no body: they must not darken what is behind them. */
  private hideOverlays(pass: GTAOPass) {
    const render = pass.render.bind(pass);
    pass.render = (...args: Parameters<GTAOPass["render"]>) => {
      const hidden: Object3D[] = [];
      this.world.traverse((o) => {
        const glass = o instanceof Mesh && !Array.isArray(o.material) && !o.material.depthWrite;
        if (o.visible && (glass || o.userData.overlay)) hidden.push(o);
      });
      for (const o of hidden) o.visible = false;
      render(...args);
      for (const o of hidden) o.visible = true;
    };
  }

  /** Grain is lovely on screen and ruinous in a video file: the exporter turns it down. */
  /** The visitor walks round the scene; `settle` brings them back, little by little. */
  turn(azimuth: number, elevation: number) {
    this.orbit.azimuth = clamp(this.orbit.azimuth + azimuth, -1.2, 1.2);
    this.orbit.elevation = clamp(this.orbit.elevation + elevation, -0.5, 0.6);
  }
  settle() {
    this.orbit.azimuth *= 0.9;
    this.orbit.elevation *= 0.9;
  }

  setGrain(amount: number) {
    this.grade.uniforms.uGrain.value = amount;
  }

  resize(width: number, height: number, ratio: number) {
    this.size.set(width, height);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    this.composer.setPixelRatio(ratio);
    this.composer.setSize(width, height);
    this.camera.aspect = width / height;
    this.grade.uniforms.uAspect.value = width / height;
  }

  private load(i: number): Loaded {
    let l = this.loaded.get(i);
    if (!l) {
      const part = this.timeline.scenes[i];
      const scene = this.film.scenes[i].build(this.kit, part.marks);
      l = { scene, play: this.kit.takeCast() };
      scene.group.visible = false;
      this.world.add(scene.group);
      this.loaded.set(i, l);
    }
    return l;
  }

  /** Builds a scene ahead of time, so that the film does not stop when it comes. */
  prepare(i: number) {
    if (i < 0 || i >= this.timeline.scenes.length || this.loaded.has(i)) return;
    const { scene } = this.load(i);
    scene.update(0);
    scene.group.visible = true;
    this.renderer.compile(scene.group, this.camera, this.world);
    scene.group.visible = false;
  }

  private frame(shot: Shot) {
    const { camera, size } = this;
    const aspect = size.x / size.y;
    // Room for the words: they stand at the bottom left of a wide picture, above and below on a tall one.
    if (aspect > 1.2) camera.setViewOffset(size.x, size.y, -size.x * 0.06, size.y * 0.05, size.x, size.y);
    else camera.setViewOffset(size.x, size.y, 0, size.y * 0.01, size.x, size.y);
    const tan = Math.tan(deg(camera.fov / 2));
    const distance = Math.max(shot.height / 2 / tan, shot.width / 2 / (tan * aspect)) + 0.6;
    const [a, e] = [
      deg(shot.azimuth) + this.orbit.azimuth,
      clamp(deg(shot.elevation) + this.orbit.elevation, 0.06, 1.5),
    ];
    camera.position.set(
      shot.target[0] + distance * Math.sin(a) * Math.cos(e),
      shot.target[1] + distance * Math.sin(e),
      shot.target[2] + distance * Math.cos(a) * Math.cos(e),
    );
    camera.lookAt(...shot.target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    [this.fog.near, this.fog.far] = [distance + 5, distance + 22];
  }

  /** Paints the instant `time`. Returns where its notes point, and how dark the picture is (0 to 1). */
  draw(time: number, notes: string[] = []): { spots: NoteSpot[]; night: number } {
    const at = this.timeline.at(time);
    const part = this.timeline.scenes[at.scene];
    const { scene, play } = this.load(at.scene);
    const t = time - part.start;
    for (const [i, l] of this.loaded) l.scene.group.visible = i === at.scene;
    play(t, at.scene === this.timeline.scenes.length - 1 ? Infinity : part.end - part.start);
    scene.update(t);

    let shot = scene.camera(t);
    let mood = scene.mood(t);
    if (at.scene > 0 && t < BLEND) {
      // The camera never cuts: it leaves from where the previous scene ended.
      const before = this.load(at.scene - 1).scene;
      const last = this.timeline.scenes[at.scene - 1];
      const k = easeInOut(t / BLEND);
      shot = mixShot(before.camera(last.end - last.start), shot, k);
      mood = mixMood(before.mood(last.end - last.start), mood, k);
    }
    this.frame(shot);
    this.light(mood);
    this.grade.uniforms.uTime.value = time;
    this.composer.render();

    const spots = notes.map((id) => {
      const p = this.scratch.set(0, 0, 0);
      scene.locate?.(id, p);
      p.project(this.camera);
      return { id, x: ((p.x + 1) / 2) * this.size.x, y: ((1 - p.y) / 2) * this.size.y };
    });
    const c = this.world.background as Color;
    return { spots, night: 1 - clamp((0.3 * c.r + 0.6 * c.g + 0.1 * c.b - 0.08) / 0.2) };
  }

  private light(mood: Mood) {
    (this.world.background as Color).set(mood.backdrop);
    this.fog.color.set(mood.backdrop);
    this.floor.color.set(mood.floor);
    this.world.environmentIntensity = mood.soft;
    this.fill.intensity = 0.95 * mood.soft;
    this.fill.groundColor.set(mood.floor);
    this.key.intensity = 2.05 * mood.key;
    this.key.position.set(...(mood.from ?? WINDOW));
    this.front.intensity = 0.55 * mood.key;
    this.lamp.intensity = mood.lamp?.power ?? 0;
    if (mood.lamp) {
      this.lamp.position.set(...mood.lamp.at);
      this.lamp.color.set(mood.lamp.colour);
    }
  }

  dispose() {
    this.kit.dispose();
    this.ao?.dispose();
    this.composer.dispose();
    this.key.dispose();
    this.renderer.dispose();
  }
}

function mixShot(a: Shot, b: Shot, k: number): Shot {
  return {
    target: [0, 1, 2].map((i) => lerp(a.target[i], b.target[i], k)) as Shot["target"],
    azimuth: lerp(a.azimuth, b.azimuth, k),
    elevation: lerp(a.elevation, b.elevation, k),
    width: lerp(a.width, b.width, k),
    height: lerp(a.height, b.height, k),
  };
}

const [ca, cb] = [new Color(), new Color()];
export const mixHex = (a: string, b: string, k: number) => `#${ca.set(a).lerp(cb.set(b), clamp(k)).getHexString()}`;

export function mixMood(a: Mood, b: Mood, k: number): Mood {
  const lamp = b.lamp ?? a.lamp;
  return {
    backdrop: mixHex(a.backdrop, b.backdrop, k),
    floor: mixHex(a.floor, b.floor, k),
    soft: lerp(a.soft, b.soft, k),
    key: lerp(a.key, b.key, k),
    from: [0, 1, 2].map((i) => lerp((a.from ?? WINDOW)[i], (b.from ?? WINDOW)[i], k)) as Mood["from"],
    lamp: lamp && { ...lamp, power: lerp(a.lamp?.power ?? 0, b.lamp?.power ?? 0, k) },
  };
}

/** What shiny things reflect: a large soft window, a ceiling panel, warm walls. */
function softStudio() {
  const s = new ThreeScene();
  const add = (
    w: number,
    h: number,
    d: number,
    at: [number, number, number],
    colour: string,
    power: number,
    side = 0,
  ) => {
    const material = new MeshBasicMaterial({ color: new Color(colour).multiplyScalar(power) });
    if (side) material.side = BackSide;
    const m = new Mesh(new BoxGeometry(w, h, d), material);
    m.position.set(...at);
    s.add(m);
    return m;
  };
  add(24, 16, 24, [0, 4, 0], "#ded3c4", 0.5, 1);
  add(0.2, 6, 9, [-11, 5.5, -2], "#fffaf2", 7);
  add(9, 0.2, 7, [1, 11.4, -2], "#fffdf8", 4.6);
  add(6, 4, 0.2, [6, 5, 11], "#ffe6c6", 1.8);
  add(24, 0.2, 24, [0, -3.6, 0], "#d8c6ae", 0.6);
  return s;
}
