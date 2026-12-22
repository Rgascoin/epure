import {
  type BufferGeometry,
  CircleGeometry,
  Color,
  ConeGeometry,
  DoubleSide,
  Euler,
  type InstancedMesh,
  type Material,
  Matrix4,
  Mesh,
  type Object3D,
  PlaneGeometry,
  Quaternion,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
} from "three";
import { grid, tube } from "./geometry";
import type { Kit } from "./kit";
import { TAU, clamp, fall, noise, seeded, smooth, span } from "./math";

/* ------------------------- many small things at once ---------------------- */

export interface Bit {
  /** Which of the shapes it uses. */
  shape: number;
  at: Vector3;
  turn: Quaternion;
  size: number;
  /** When it falls, from how high, and a random number of its own (0 to 1). */
  t0: number;
  from: number;
  luck: number;
}

export interface Look {
  p: Vector3;
  q: Quaternion;
  s: number;
  c: Color;
}

/** Lardons, onions, rounds of potato: many copies of a few shapes, each placed by a function. */
export class Swarm {
  private readonly meshes: InstancedMesh[];
  private readonly slots: number[] = [];
  private readonly look: Look = { p: new Vector3(), q: new Quaternion(), s: 1, c: new Color() };
  private readonly matrix = new Matrix4();
  private readonly scale = new Vector3();

  constructor(
    kit: Kit,
    parent: Object3D,
    shapes: BufferGeometry[],
    material: Material,
    readonly bits: Bit[],
  ) {
    const counts = shapes.map(() => 0);
    for (const b of bits) this.slots.push(counts[b.shape]++);
    this.meshes = shapes.map((g, i) => kit.instances(g, material, Math.max(1, counts[i]), parent));
    // A shape nobody uses would still show one copy of itself, at the origin.
    this.meshes.forEach((m, i) => (m.visible = counts[i] > 0));
  }

  draw(place: (bit: Bit, look: Look, i: number) => void) {
    const { look, matrix, scale } = this;
    this.bits.forEach((bit, i) => {
      look.p.copy(bit.at);
      look.q.copy(bit.turn);
      look.s = bit.size;
      look.c.set("#ffffff");
      place(bit, look, i);
      const mesh = this.meshes[bit.shape];
      matrix.compose(look.p, look.q, scale.setScalar(Math.max(look.s, 0.0001)));
      mesh.setMatrixAt(this.slots[i], matrix);
      mesh.setColorAt(this.slots[i], look.c);
    });
    for (const m of this.meshes) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  }
}

const spin = new Quaternion();
const axis = new Vector3();

/** Drops a bit on its place: it tumbles while it falls. */
export function dropBit(bit: Bit, look: Look, t: number) {
  const h = fall(t, bit.t0, bit.from);
  look.p.y += h;
  look.s *= smooth(span(t, bit.t0 - 0.02, bit.t0 + 0.12));
  axis.set(bit.luck - 0.5, 0.3, Math.sin(bit.luck * 40)).normalize();
  spin.setFromAxisAngle(axis, h * (1.6 + bit.luck * 2));
  look.q.premultiply(spin);
}

/** Moves a bit round the pan as the spatula goes by: it follows a little, hops and tips. */
export function stirBit(bit: Bit, look: Look, spoon: number, turned: number, force = 1) {
  if (force <= 0) return;
  const r = Math.hypot(look.p.x, look.p.z);
  const follow = turned * (0.18 + 0.2 * bit.luck) * smooth(clamp(r / 0.4));
  const a = Math.atan2(-look.p.z, look.p.x) + follow;
  look.p.x = Math.cos(a) * r;
  look.p.z = -Math.sin(a) * r;
  let gap = (((a - spoon) % TAU) + TAU) % TAU;
  if (gap > Math.PI) gap -= TAU;
  const near = Math.exp(-Math.pow((gap - 0.12) / 0.42, 2)) * force * smooth(clamp(r / 0.3));
  look.p.y += near * (0.1 + 0.14 * bit.luck);
  axis.set(Math.sin(a), 0, Math.cos(a));
  spin.setFromAxisAngle(axis, near * (0.9 + bit.luck));
  look.q.premultiply(spin);
  spin.setFromAxisAngle(axis.set(0, 1, 0), follow * (0.6 + bit.luck * 1.6));
  look.q.premultiply(spin);
}

export const tilt = (rand: () => number, lean = 0.4) =>
  new Quaternion().setFromEuler(new Euler((rand() - 0.5) * 2 * lean, rand() * TAU, (rand() - 0.5) * 2 * lean, "YXZ"));

/* ----------------------------------- steam -------------------------------- */

const steamShader = {
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      // Always faces the camera, but stays upright.
      vec4 centre = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      vec3 to = cameraPosition - centre.xyz;
      vec3 right = normalize(vec3(to.z, 0.0, -to.x));
      vec3 up = normalize(mix(vec3(0.0, 1.0, 0.0), cross(normalize(to), right), 0.45));
      vec3 p = centre.xyz + right * position.x + up * (position.y);
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform float uAmount;
    uniform float uSeed;
    uniform vec3 uColour;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
    }
    float fbm(vec2 p) { return 0.55 * vnoise(p) + 0.3 * vnoise(p * 2.07 + 3.1) + 0.15 * vnoise(p * 4.1 + 7.7); }
    void main() {
      vec2 q = vUv;
      float rise = uTime * 0.42;
      float sway = (fbm(vec2(q.y * 1.6 - rise * 0.9, uSeed)) - 0.5) * 0.5 * q.y;
      float x = (q.x - 0.5 + sway) / (0.28 + 0.62 * q.y);
      float wisps = fbm(vec2(x * 3.2 + uSeed, q.y * 2.1 - rise * 1.6));
      wisps = smoothstep(0.42, 0.86, wisps + 0.16 * fbm(vec2(x * 7.0, q.y * 5.0 - rise * 3.0)));
      float body = exp(-x * x * 7.0) * smoothstep(0.0, 0.16, q.y) * pow(1.0 - q.y, 1.4);
      gl_FragColor = vec4(uColour, clamp(wisps * body * uAmount, 0.0, 0.85));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
};

/** Wisps of steam rising from a point. */
export function steam(kit: Kit, parent: Object3D, at: [number, number, number], w: number, h: number, n = 2) {
  const layers = Array.from({ length: n }, (_, i) => {
    const material = kit.keep(
      new ShaderMaterial({
        ...steamShader,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uAmount: { value: 0 },
          uSeed: { value: i * 17.3 + at[0] * 3 },
          uColour: { value: new Color("#fffaf0") },
        },
      }),
    );
    const g = kit.keep(new PlaneGeometry(w, h));
    g.translate(0, h / 2, 0);
    const m = new Mesh(g, material);
    m.position.set(at[0] + (i - (n - 1) / 2) * w * 0.24, at[1], at[2] + (i - (n - 1) / 2) * 0.16);
    m.renderOrder = 20 + i;
    m.frustumCulled = false;
    m.userData.overlay = true;
    parent.add(m);
    return m;
  });
  return (t: number, amount: number) => {
    for (const m of layers) {
      m.visible = amount > 0.004;
      m.material.uniforms.uTime.value = t;
      m.material.uniforms.uAmount.value = amount;
    }
  };
}

/* ----------------------------------- fire --------------------------------- */

/** The blue crown of a gas ring. */
export function flames(kit: Kit, parent: Object3D, y = 0.27, radius = 0.45, count = 30) {
  const cone = new ConeGeometry(0.05, 0.3, 10, 6, true);
  cone.translate(0, 0.15, 0);
  const material = kit.keep(
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      vertexShader: /* glsl */ `
        varying float vH;
        void main() { vH = position.y / 0.3; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        varying float vH;
        void main() {
          vec3 c = mix(vec3(0.10, 0.36, 1.0), vec3(0.42, 0.72, 1.0), vH);
          c = mix(c, vec3(1.0, 0.62, 0.25), smoothstep(0.72, 1.0, vH) * 0.8);
          gl_FragColor = vec4(c, mix(0.92, 0.1, vH));
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  const mesh = kit.instances(cone, material, count, parent);
  mesh.castShadow = mesh.receiveShadow = false;
  mesh.userData.overlay = true;
  mesh.renderOrder = 2;
  const [m, p, q, s, e] = [new Matrix4(), new Vector3(), new Quaternion(), new Vector3(), new Euler()];
  return (t: number, power: number) => {
    mesh.visible = power > 0.01;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU;
      const f = 0.72 + 0.5 * noise(t * 9, i * 3.7);
      p.set(Math.cos(a) * radius, y, -Math.sin(a) * radius);
      q.setFromEuler(e.set(0, a, -0.85, "YXZ"));
      m.compose(p, q, s.set(1, power * f, 1));
      mesh.setMatrixAt(i, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
}

/* ---------------------------------- liquids ------------------------------- */

/** The surface of a liquid in a round vessel, that shivers when it boils. */
export function pool(kit: Kit, parent: Object3D, r: number, material: Material, rings = 26) {
  const at = (t: number, rough: number, y: number, k: number) => (u: number, v: number) => {
    const a = v * TAU;
    const [x, z] = [Math.cos(a) * u * r * k, -Math.sin(a) * u * r * k];
    const wave =
      rough * (noise(x * 4 + t * 1.6, z * 4, t * 2.4) - 0.5) + rough * 0.5 * (noise(x * 9, z * 9 - t * 3, t * 3) - 0.5);
    return [x, y + wave * 0.12, z] as [number, number, number];
  };
  const geometry = grid(rings, 60, at(0, 0, 0, 1), { wrap: true });
  const mesh = kit.mesh(geometry, material, parent, false);
  mesh.renderOrder = 3;
  return (t: number, y: number, rough: number, visible = true, k = 1) => {
    mesh.visible = visible;
    if (visible) geometry.reshape(at(t, rough, y, k));
  };
}

/** Bubbles that swell at the surface, then burst; `where` gives the place of each of them. */
export function bubbles(
  kit: Kit,
  parent: Object3D,
  material: Material,
  count: number,
  where: (i: number, rand: () => number) => [number, number, number],
  size = 0.05,
) {
  const mesh = kit.instances(new SphereGeometry(1, 14, 10), material, count, parent);
  mesh.castShadow = false;
  mesh.renderOrder = 4;
  const rand = seeded(count * 7 + 3);
  const items = Array.from({ length: count }, (_, i) => ({
    at: where(i, rand),
    beat: 0.5 + rand() * 0.8,
    shift: rand(),
    size: size * (0.45 + rand() * 0.9),
  }));
  const [m, p, q, s] = [new Matrix4(), new Vector3(), new Quaternion(), new Vector3()];
  return (t: number, amount: number, lift = 0) => {
    mesh.visible = amount > 0.01;
    items.forEach((b, i) => {
      const life = (t / b.beat + b.shift) % 1;
      const on = i / count < amount ? 1 : 0;
      const k = b.size * on * (life < 0.86 ? Math.sin((life / 0.86) * Math.PI * 0.5) : 0);
      const jump = Math.floor(t / b.beat + b.shift);
      p.set(b.at[0] + (noise(jump, i) - 0.5) * 0.12, b.at[1] + lift, b.at[2] + (noise(i, jump) - 0.5) * 0.12);
      mesh.setMatrixAt(i, m.compose(p, q, s.set(k || 0.0001, (k || 0.0001) * 0.8, k || 0.0001)));
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
}

/** A thread of liquid falling from `from` to the height `floor`. */
export function stream(kit: Kit, parent: Object3D, material: Material) {
  const scratch = { p: new Vector3(), q: new Vector3(), n: new Vector3(), b: new Vector3(), up: new Vector3(0, 0, 1) };
  const from = new Vector3();
  const push = new Vector3();
  const shape = (t: number, floor: number, a: number, b: number) => {
    const drop = Math.max(0.05, from.y - floor);
    return tube(
      (u, out) => {
        const k = a + (b - a) * u;
        return out.set(
          from.x + push.x * k + 0.012 * Math.sin(k * 9 - t * 16),
          from.y - drop * (0.25 * k + 0.75 * k * k),
          from.z + push.z * k + 0.01 * Math.cos(k * 8 - t * 14),
        );
      },
      (u) => (0.058 - 0.026 * u) * (1 + 0.16 * Math.sin(u * 17 - t * 22)),
      scratch,
    );
  };
  const geometry = grid(30, 14, shape(0, 0, 0, 1), { wrap: true });
  const mesh = kit.mesh(geometry, material, parent, false);
  mesh.renderOrder = 6;
  /** `head` and `tail` run from 0 (the mouth) to 1 (the pan): the thread arrives, then ends. */
  return (t: number, start: Vector3, away: Vector3, floor: number, head: number, tail: number) => {
    mesh.visible = head > tail + 0.02;
    if (!mesh.visible) return;
    from.copy(start);
    push.copy(away);
    geometry.reshape(shape(t, floor, tail, head));
  };
}

/** Small grains (salt, pepper) that fall in a loose cone. */
export function grains(
  kit: Kit,
  parent: Object3D,
  material: Material,
  count: number,
  o: { from: Vector3; spread: number; floor: number; t0: number; t1: number; size: number; rest?: boolean },
) {
  const mesh = kit.instances(new SphereGeometry(1, 6, 5), material, count, parent);
  const rand = seeded(count + 11);
  const items = Array.from({ length: count }, () => ({
    t0: o.t0 + rand() * (o.t1 - o.t0),
    a: rand() * TAU,
    r: Math.sqrt(rand()) * o.spread,
    s: o.size * (0.6 + rand() * 0.8),
  }));
  const [m, p, q, s] = [new Matrix4(), new Vector3(), new Quaternion(), new Vector3()];
  return (t: number) => {
    items.forEach((g, i) => {
      const drop = o.from.y - o.floor;
      const u = clamp((t - g.t0) / Math.sqrt(drop / 9));
      const y = Math.max(o.floor, o.from.y - drop * u * u);
      const gone = t < g.t0 || (!o.rest && u >= 1);
      p.set(o.from.x + Math.cos(g.a) * g.r * (0.15 + 0.85 * u), y, o.from.z + Math.sin(g.a) * g.r * (0.15 + 0.85 * u));
      mesh.setMatrixAt(i, m.compose(p, q, s.setScalar(gone ? 0.0001 : g.s)));
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
}

/** Tiny drops of fat that jump out of a hot pan. */
export function spatter(kit: Kit, parent: Object3D, material: Material, r: number, y: number, count = 16) {
  const mesh = kit.instances(new SphereGeometry(1, 8, 6), material, count, parent);
  const [m, p, q, s] = [new Matrix4(), new Vector3(), new Quaternion(), new Vector3()];
  return (t: number, amount: number) => {
    mesh.visible = amount > 0.01;
    for (let i = 0; i < count; i++) {
      const beat = 0.45 + 0.3 * noise(i * 5.1);
      const n = Math.floor(t / beat + i * 0.37);
      const u = (t / beat + i * 0.37) % 1;
      const a = noise(n * 1.7, i * 9.1) * TAU * 1.4;
      const d = Math.sqrt(noise(n * 3.3, i * 2.3)) * r;
      const h = 0.14 + 0.24 * noise(n, i * 4.4);
      p.set(Math.cos(a) * (d + u * 0.14), y + h * 4 * u * (1 - u), Math.sin(a) * (d + u * 0.14));
      const on = i / count < amount ? 0.011 + 0.009 * noise(n, i) : 0.0001;
      mesh.setMatrixAt(i, m.compose(p, q, s.setScalar(on)));
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
}

/** A soft disc, for a sheen of butter or a film of fat. */
export const disc = (r: number) => {
  const g = new CircleGeometry(r, 48);
  g.rotateX(-Math.PI / 2);
  return g;
};
