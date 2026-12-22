import {
  type BufferGeometry,
  CanvasTexture,
  Color,
  DataTexture,
  DoubleSide,
  Group,
  InstancedMesh,
  LinearFilter,
  LinearMipmapLinearFilter,
  type Material,
  Mesh,
  MeshPhysicalMaterial,
  type MeshPhysicalMaterialParameters,
  type Object3D,
  RedFormat,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
  Vector2,
} from "three";
import { clamp, easeIn, fbm, seeded, spring } from "./math";

interface Actor {
  wrap: Group;
  prop: Object3D;
  enter: number;
  exit: number;
}

/**
 * What a scene is made with: materials (shared, so that a pan is the same iron
 * from one scene to the next), procedural textures (no file to download) and
 * the way props come on and off the table.
 */
export class Kit {
  private readonly resources = new Set<{ dispose: () => void }>();
  private readonly materials = new Map<string, MeshPhysicalMaterial>();
  private actors: Actor[] = [];

  keep<T extends { dispose: () => void }>(r: T): T {
    this.resources.add(r);
    return r;
  }

  dispose() {
    for (const r of this.resources) r.dispose();
    this.resources.clear();
    this.materials.clear();
  }

  /* ------------------------------- textures ------------------------------- */

  private grains = new Map<string, Texture>();

  /** Tileable grey noise, for relief and gloss. */
  grain(cells: number, repeat = 1): Texture {
    const key = `${cells}/${repeat}`;
    const known = this.grains.get(key);
    if (known) return known;
    const n = 192;
    const data = new Uint8Array(n * n);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        // Blending four shifted copies makes the edges meet.
        const [u, v] = [x / n, y / n];
        const f = (a: number, b: number) => fbm(a * cells, b * cells);
        const value =
          f(u, v) * (1 - u) * (1 - v) + f(u - 1, v) * u * (1 - v) + f(u, v - 1) * (1 - u) * v + f(u - 1, v - 1) * u * v;
        data[y * n + x] = Math.round(clamp((value - 0.5) * 1.9 + 0.5) * 255);
      }
    }
    const t = this.keep(new DataTexture(data, n, n, RedFormat));
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(repeat, repeat);
    t.magFilter = LinearFilter;
    t.minFilter = LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 4;
    t.needsUpdate = true;
    this.grains.set(key, t);
    return t;
  }

  /** A picture painted once on a canvas. */
  painted(width: number, height: number, paint: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    paint(canvas.getContext("2d")!, width, height);
    const t = this.keep(new CanvasTexture(canvas));
    t.colorSpace = SRGBColorSpace;
    t.wrapS = t.wrapT = RepeatWrapping;
    t.anisotropy = 8;
    return t;
  }

  private woodMaps = new Map<string, Texture>();
  private woodMap(light: string, dark: string) {
    const key = light + dark;
    const known = this.woodMaps.get(key);
    if (known) return known;
    const map = this.painted(1024, 512, (c, w, h) => {
      const rand = seeded(7);
      c.fillStyle = light;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) {
        const y0 = rand() * h;
        const sway = 4 + rand() * 9;
        const shift = rand() * 20;
        c.strokeStyle = dark;
        c.globalAlpha = 0.025 + rand() * 0.085;
        c.lineWidth = 0.6 + rand() * 2.6;
        c.beginPath();
        for (let x = 0; x <= w; x += 16) c.lineTo(x, y0 + (fbm(x / 230 + shift, y0 / 90) - 0.5) * sway * 5);
        c.stroke();
      }
      c.globalAlpha = 1;
    });
    this.woodMaps.set(key, map);
    return map;
  }

  /* ------------------------------- materials ------------------------------ */

  mat(key: string, params: () => MeshPhysicalMaterialParameters) {
    let m = this.materials.get(key);
    if (!m) {
      m = this.keep(new MeshPhysicalMaterial(params()));
      this.materials.set(key, m);
    }
    return m;
  }

  enamel(color: string) {
    return this.mat(`enamel ${color}`, () => ({
      color,
      roughness: 0.42,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      side: DoubleSide,
    }));
  }
  iron() {
    return this.mat("iron", () => ({
      color: "#4d4e54",
      roughness: 0.46,
      metalness: 0.35,
      bumpMap: this.grain(40, 3),
      bumpScale: 0.25,
      side: DoubleSide,
    }));
  }
  steel() {
    return this.mat("steel", () => ({
      color: "#eef0f1",
      roughness: 0.36,
      metalness: 0.72,
      envMapIntensity: 1.5,
      side: DoubleSide,
    }));
  }
  brass() {
    return this.mat("brass", () => ({ color: "#d9a95a", roughness: 0.3, metalness: 1 }));
  }
  wood(tone: "beech" | "walnut" = "beech") {
    return this.mat(`wood ${tone}`, () => ({
      map: tone === "beech" ? this.woodMap("#d9a874", "#8a5227") : this.woodMap("#8a5a3a", "#3f2413"),
      roughness: 0.62,
      bumpMap: this.grain(26, 2),
      bumpScale: 0.06,
      side: DoubleSide,
    }));
  }
  /** Food: matte or moist, with a fine relief. Its colours come from the vertices or the instances. */
  food(
    key: string,
    o: { color?: string; rough?: number; wet?: number; relief?: number; cells?: number; painted?: boolean },
  ) {
    return this.mat(`food ${key}`, () => ({
      color: o.color ?? "#ffffff",
      roughness: o.rough ?? 0.6,
      clearcoat: o.wet ?? 0,
      clearcoatRoughness: 0.28,
      bumpMap: this.grain(o.cells ?? 14, 1),
      bumpScale: o.relief ?? 1,
      vertexColors: o.painted ?? false,
      side: DoubleSide,
      specularIntensity: 0.6,
      // Light goes a little way into food: its shadows stay warm.
      emissive: "#ff8f2e",
      emissiveIntensity: 0.05,
    }));
  }
  glass(color: string, opacity: number) {
    return this.mat(`glass ${color} ${opacity}`, () => ({
      color,
      roughness: 0.04,
      metalness: 0,
      transparent: true,
      opacity,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      side: DoubleSide,
      depthWrite: false,
      envMapIntensity: 1.5,
    }));
  }

  /* --------------------------------- meshes ------------------------------- */

  mesh(geometry: BufferGeometry, material: Material, parent?: Object3D, shadow = true) {
    this.keep(geometry);
    const m = new Mesh(geometry, material);
    m.castShadow = shadow;
    m.receiveShadow = true;
    parent?.add(m);
    return m;
  }

  instances(geometry: BufferGeometry, material: Material, count: number, parent?: Object3D) {
    this.keep(geometry);
    const m = this.keep(new InstancedMesh(geometry, material, count));
    const white = new Color("#ffffff");
    for (let i = 0; i < count; i++) m.setColorAt(i, white);
    m.castShadow = true;
    m.receiveShadow = true;
    m.frustumCulled = false;
    parent?.add(m);
    return m;
  }

  /* ---------------------------------- cast -------------------------------- */

  /** Puts a prop on the table: it pops up at `enter` and leaves at `exit` (seconds of the scene). */
  cast(prop: Object3D, parent: Object3D, enter = -10, exit = Infinity) {
    const wrap = new Group();
    wrap.add(prop);
    parent.add(wrap);
    this.actors.push({ wrap, prop, enter, exit });
    return prop;
  }

  /** The props cast since the last call: the stage plays their entrances with the scene they belong to. */
  takeCast() {
    const cast = this.actors;
    this.actors = [];
    return (t: number, end: number) => {
      for (const { wrap, prop, enter, exit } of cast) {
        const leave = Math.min(exit, end - 0.42);
        const k = spring((t - enter) / 0.62) * (1 - easeIn(clamp((t - leave) / 0.36)));
        wrap.visible = k > 0.002;
        wrap.scale.setScalar(Math.max(k, 0.002));
        // It grows and shrinks where it stands, not towards the middle of the scene.
        wrap.position.copy(prop.position).multiplyScalar(1 - wrap.scale.x);
        wrap.position.y += (1 - Math.min(1, k)) * 0.35;
      }
    };
  }
}

export const lathe2 = (points: Array<[number, number]>) => points.map((p) => new Vector2(p[0], p[1]));
