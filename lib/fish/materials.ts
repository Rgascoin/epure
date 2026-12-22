import type { Look } from "./body";
import { BackSide, Color, DoubleSide, ShaderMaterial, Vector2, Vector3, Vector4 } from "three";

/**
 * The look of the plate: a fish in flat, clean colours (those of its species,
 * see `look` in lib/fish/species), soft shading, scales that catch the light and
 * a thin ink contour. The plate itself follows the site's light or dark theme.
 */

export interface Palette {
  /** Background of the plate. */
  paper: string;
  /** Contours and details. */
  ink: string;
  accent: string;
  flesh: string;
  /** Lines between the leaves of flesh, and the darker muscle that runs under the skin. */
  seam: string;
  darkFlesh: string;
  back: string;
  flank: string;
  belly: string;
  /** The inner side of the skin, once the flesh is off. */
  inner: string;
  /** Warm glint on the gill cover. */
  sheen: string;
  fin: string;
  iris: string;
  lateral: string | undefined;
  marks: Look["marks"];
  board: string;
  boardRim: string;
  steel: string;
  grip: string;
  rivet: string;
  /** Opacity of the shadow under the fish. */
  shadow: number;
  /** How far the flesh fades when the bones are shown: less on a dark plate, where it would turn muddy. */
  ghost: number;
}

export function createPalette(base: { paper: string; accent: string; dark: boolean }, look: Look): Palette {
  const shared = {
    paper: base.paper,
    accent: base.accent,
    ink: "#1b1712",
    belly: look.belly,
    inner: look.inner,
    iris: look.iris,
    seam: look.seam,
    darkFlesh: look.darkFlesh,
    lateral: look.lateral,
    marks: look.marks,
    steel: "#e9eef0",
    rivet: "#e2bd77",
  };
  return base.dark
    ? {
        ...shared,
        ...look.dark,
        board: "#3f3229",
        boardRim: "#63503f",
        grip: "#8a4f33",
        shadow: 0.5,
        ghost: 0.34,
      }
    : {
        ...shared,
        ...look.light,
        board: "#ecd9b8",
        boardRim: "#cfb489",
        grip: "#7a432b",
        shadow: 0.3,
        ghost: 0.72,
      };
}

const VIEW_LIGHT = new Vector3(-0.45, 0.75, 0.5).normalize();

/** Skin: countershading (coloured back, silver flank, pale belly), soft shading and gloss, imbricated scales. */
export function skinMaterial(palette: Palette, scales: { from: number; columns: number; rows: number }) {
  return new ShaderMaterial({
    uniforms: {
      uBack: { value: new Color(palette.back) },
      uFlank: { value: new Color(palette.flank) },
      uBelly: { value: new Color(palette.belly) },
      uSheen: { value: new Color(palette.sheen) },
      uLight: { value: VIEW_LIGHT },
      uOpacity: { value: 1 },
      uScales: { value: new Vector3(scales.from, scales.columns / 2, scales.rows) },
      uMark: { value: new Color(palette.marks?.colour ?? palette.ink) },
      uMarks: { value: palette.marks ? (palette.marks.kind === "spots" ? 1 : 2) : 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBack;
      uniform vec3 uFlank;
      uniform vec3 uBelly;
      uniform vec3 uSheen;
      uniform vec3 uLight;
      uniform float uOpacity;
      uniform vec3 uScales;
      uniform vec3 uMark;
      uniform float uMarks;
      varying vec2 vUv;
      varying vec3 vNormal;

      vec2 hash(vec2 p) {
        return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = p - i;
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i).x, hash(i + vec2(1.0, 0.0)).x, f.x),
          mix(hash(i + vec2(0.0, 1.0)).x, hash(i + vec2(1.0, 1.0)).x, f.x),
          f.y
        );
      }
      // Round spots, one at most per cell of a jittered lattice, for a share of the cells.
      float spots(vec2 p, float share, float size) {
        vec2 cell = floor(p);
        vec2 h = hash(cell);
        float d = length(p - cell - 0.3 - 0.4 * h);
        float r = size * (0.6 + 0.4 * h.y);
        float w = fwidth(p.x) + 0.0001;
        return step(fract(h.x * 7.13), share) * (1.0 - smoothstep(r - w, r + w, d));
      }

      // One lattice of scales: the free edge of each is a half circle turned towards the tail.
      // Returns the distance to that edge, in scale units, or 1 outside the half circle.
      float edge(vec2 p) {
        vec2 f = vec2(fract(p.x), p.y - floor(p.y + 0.5));
        return mix(1.0, abs(length(f) - 0.5), step(f.x, 0.5));
      }

      void main() {
        // From the dorsal ridge (0) to the ventral one (1).
        float s = vUv.y;
        vec3 color = mix(uBack, uFlank, smoothstep(0.14, 0.47, s));
        color = mix(color, uBelly, smoothstep(0.56, 0.88, s));
        // Marbling and speckles (the cod), drawn under the shading of the scales.
        if (uMarks > 1.5) {
          vec2 q = vec2(vUv.x * 26.0, s * 8.0);
          float upper = 1.0 - smoothstep(0.42, 0.68, s);
          float cloud = smoothstep(0.42, 0.7, 0.65 * noise(q) + 0.35 * noise(q * 2.3 + 7.0));
          color = mix(color, uMark, cloud * upper * 0.5);
          color = mix(color, uMark, max(spots(q * 2.6, 0.6, 0.3), spots(q * 3.7 + 3.1, 0.4, 0.3)) * upper * 0.62);
        }
        // The head is smooth: a warm glint on the gill cover, a darker snout.
        float head = 1.0 - smoothstep(uScales.x - 0.05, uScales.x + 0.03, vUv.x);
        color = mix(color, uSheen, head * 0.3 * smoothstep(0.3, 0.52, s) * (1.0 - smoothstep(0.62, 0.86, s)));
        color = mix(color, uBack, (1.0 - smoothstep(0.0, 0.07, vUv.x)) * 0.35);

        vec2 p = vec2(vUv.x * uScales.y, vUv.y * uScales.z);
        // Width of a pixel in scale units, taken from the continuous coordinates (not from the cells).
        float px = max(fwidth(p.x), fwidth(p.y)) + 0.0001;
        float d = min(edge(p), edge(p + vec2(0.5, 0.5)));
        float where = smoothstep(uScales.x, uScales.x + 0.05, vUv.x) * (1.0 - smoothstep(0.84, 0.96, s));
        where *= 1.0 - smoothstep(0.12, 0.3, px);
        // Each scale: a darker rim, and a glint just inside it.
        float rim = 1.0 - smoothstep(0.0, 1.5 * px, d);
        float glint = (1.0 - smoothstep(0.02, 0.2, d)) * (1.0 - rim);
        color = mix(color, uBack * 0.72, rim * where * 0.42);
        color = mix(color, vec3(1.0), glint * where * 0.16);

        // A few black spots, all of them above the lateral line (the salmon at sea).
        if (uMarks > 0.5 && uMarks < 1.5) {
          float band = smoothstep(0.05, 0.1, s) * (1.0 - smoothstep(0.38, 0.43, s)) * smoothstep(0.06, 0.1, vUv.x);
          color = mix(color, uMark, spots(vec2(vUv.x * 34.0, s * 11.0), 0.36, 0.2) * step(0.5, band) * 0.85);
        }

        float light = dot(normalize(vNormal), uLight);
        color = mix(color, uBack * 0.5, (1.0 - smoothstep(-0.35, 0.3, light)) * 0.3);
        color = mix(color, vec3(1.0), smoothstep(0.72, 0.98, light) * 0.2);

        gl_FragColor = vec4(color, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
}

/** Flesh: a flat tint, the chevrons of the muscle (myomères), a darker abdominal cavity. */
export function fleshMaterial(
  palette: Palette,
  o: { cavity: [number, number, number, number]; midline: number; shade?: number },
) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: {
      uFlesh: { value: new Color(palette.flesh) },
      uInk: { value: new Color(palette.ink) },
      uAccent: { value: new Color(palette.accent) },
      uCavity: { value: new Vector4(...o.cavity) },
      uMidline: { value: o.midline },
      uShade: { value: o.shade ?? 0 },
      uOpacity: { value: 1 },
      // Keeps one side of x = uClip.x only (the sign in uClip.y says which); 0 keeps everything.
      uClip: { value: new Vector2(0, 0) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uFlesh;
      uniform vec3 uInk;
      uniform vec3 uAccent;
      uniform vec4 uCavity;
      uniform float uMidline;
      uniform float uShade;
      uniform float uOpacity;
      uniform vec2 uClip;
      varying vec3 vLocal;
      void main() {
        if ((vLocal.x - uClip.x) * uClip.y > 0.0) discard;
        vec3 color = mix(uFlesh, uInk, uShade);
        // Chevrons pointing to the head, along the lateral line.
        float c = fract((vLocal.x - 0.55 * abs(vLocal.y - uMidline)) * 24.0);
        float d = min(c, 1.0 - c);
        float line = 1.0 - smoothstep(0.0, 1.5 * fwidth(d) + 0.0001, d);
        vec2 q = (vLocal.xy - uCavity.xy) / uCavity.zw;
        float cavity = 1.0 - smoothstep(0.92, 1.04, length(q));
        color = mix(color, uAccent, line * 0.2 * (1.0 - cavity) * (1.0 - step(0.0001, uShade)));
        color = mix(color, uInk, cavity * 0.13);
        gl_FragColor = vec4(color, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
}

/**
 * The flesh of a fillet cut in the round: the leaves of muscle run through its
 * thickness, so every slice shows them; the darker muscle lies just under the
 * skin, along the lateral line.
 */
export function filletMaterial(palette: Palette, o: { leaves: number; cavityTo: number }) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: {
      uFlesh: { value: new Color(palette.flesh) },
      uSeam: { value: new Color(palette.seam) },
      uDark: { value: new Color(palette.darkFlesh) },
      uInk: { value: new Color(palette.ink) },
      uDill: { value: new Color("#4f6b35") },
      uLight: { value: VIEW_LIGHT },
      uLeaves: { value: o.leaves },
      uCavityTo: { value: o.cavityTo },
      uOpacity: { value: 1 },
      // The dark muscle is gone up to this u, and the black membrane of the belly too (cod); beyond 1, all of it.
      uTrimmed: { value: 0 },
      uMembrane: { value: 2 },
      // Raw (0) to poached (1), and dill pressed on the flesh side (gravlax).
      uCooked: { value: 0 },
      uHerbs: { value: 0 },
      // Dice only: how far the cuts are made along each axis.
      uGrid: { value: new Vector3(0, 0, 0) },
    },
    vertexShader: /* glsl */ `
      #ifdef DICE
        // Dice are instances of one small cube: each knows where it sat in the fillet.
        attribute vec3 rest;
        attribute vec2 restUv;
        varying vec3 vCube;
        varying vec3 vFace;
        const float height = 0.5;
      #else
        attribute float height;
      #endif
      varying vec3 vLocal;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying float vHeight;
      void main() {
        vec4 p = vec4(position, 1.0);
        vec3 n = normal;
        vLocal = position;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
          n = mat3(instanceMatrix) * n;
        #endif
        vUv = uv;
        #ifdef DICE
          vCube = position;
          vFace = abs(normal);
          vLocal = rest + position;
          vUv = restUv;
        #endif
        vHeight = height;
        vNormal = normalize(normalMatrix * n);
        gl_Position = projectionMatrix * modelViewMatrix * p;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uFlesh;
      uniform vec3 uSeam;
      uniform vec3 uDark;
      uniform vec3 uInk;
      uniform vec3 uDill;
      uniform vec3 uLight;
      uniform float uLeaves;
      uniform float uCavityTo;
      uniform float uOpacity;
      uniform float uTrimmed;
      uniform float uMembrane;
      uniform float uCooked;
      uniform float uHerbs;
      varying vec3 vLocal;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying float vHeight;
      #ifdef DICE
        varying vec3 vCube;
        varying vec3 vFace;
        uniform vec3 uGrid;
      #endif

      vec2 hash(vec2 p) {
        return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
      }

      void main() {
        vec3 color = uFlesh;
        // The leaves (myomères): chevrons along the middle of the fillet, leaning through its thickness.
        float across = abs(vUv.y - 0.42);
        float phase = (vLocal.x - 0.16 * across - 0.05 * across * across + 0.55 * vLocal.y) * uLeaves;
        float d = abs(fract(phase) - 0.5);
        float wide = mix(0.05, 0.12, smoothstep(0.5, 0.9, vUv.y));
        float px = fwidth(phase);
        float seam = 1.0 - smoothstep(wide - px, wide + px + 0.03, d);
        seam *= 1.0 - smoothstep(0.35, 0.8, px);
        color = mix(color, uSeam, seam * 0.75);

        // The darker muscle: a wedge under the skin, along the lateral line; a grey film of fat around it.
        float wedge = max(0.0, 1.0 - abs(vUv.y - 0.44) / 0.17);
        float depth = vLocal.y;
        float keep = step(uTrimmed, vUv.x);
        float dark = 1.0 - smoothstep(0.013 * wedge - 0.0012, 0.013 * wedge + 0.0012, depth);
        color = mix(color, uDark, dark * step(0.02, wedge) * keep * 0.85);
        float film = (1.0 - smoothstep(0.0012, 0.0024, depth)) * keep;
        color = mix(color, mix(uSeam, uDark, 0.4), film * 0.45);

        // The black membrane that lines the belly of a cod.
        vec2 q = vec2((vUv.x - 0.2) / (uCavityTo - 0.2), vUv.y);
        float lined = smoothstep(0.5, 0.54, q.y + 0.03 * sin(q.x * 21.0)) * (1.0 - smoothstep(0.9, 0.95, q.x + 0.25 * (1.0 - q.y)));
        color = mix(color, mix(uInk, uDark, 0.2), lined * step(0.985, vHeight) * step(uMembrane, vUv.x) * 0.72);

        color = mix(color, vec3(1.0, 0.985, 0.95), uCooked * 0.62);

        float light = dot(normalize(vNormal), uLight);
        color = mix(color, mix(color, uInk, 0.55) , (1.0 - smoothstep(-0.2, 0.62, light)) * (0.34 - 0.12 * uCooked));
        color = mix(color, vec3(1.0), smoothstep(0.86, 1.0, light) * 0.16);

        // Chopped dill: short strokes in every direction.
        vec2 g = vLocal.xz * 95.0;
        float herb = 0.0;
        for (int k = 0; k < 2; k++) {
          vec2 cell = floor(g);
          vec2 h = hash(cell + float(k) * 17.0);
          float a = h.x * 6.2832;
          vec2 r = mat2(cos(a), -sin(a), sin(a), cos(a)) * (g - cell - 0.5);
          herb = max(herb, step(h.y, 0.72) * (1.0 - smoothstep(0.07, 0.13, abs(r.y))) * step(abs(r.x), 0.42));
          g = g * 1.31 + 5.7;
        }
        color = mix(color, uDill, herb * uHerbs * step(0.985, vHeight));

        #ifdef DICE
          // The edges of the cube, in ink, once the cuts in that direction are made.
          vec3 e = step(vec3(0.0029), abs(vCube)) * (1.0 - vFace) * uGrid;
          color = mix(color, uInk, max(e.x, max(e.y, e.z)) * 0.5);
        #endif

        gl_FragColor = vec4(color, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
}

/** Ink outline: the back faces, pushed out by a constant width on screen. */
export function outlineMaterial(palette: Palette, thickness: number) {
  return new ShaderMaterial({
    side: BackSide,
    uniforms: {
      uInk: { value: new Color(palette.ink) },
      uThickness: { value: thickness },
      uResolution: { value: new Vector2(1, 1) },
      uOpacity: { value: 1 },
    },
    vertexShader: /* glsl */ `
      uniform float uThickness;
      uniform vec2 uResolution;
      void main() {
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec4 n = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
        vec2 dir = n.xy * uResolution;
        dir /= max(length(dir), 0.0001);
        clip.xy += dir * uThickness * 2.0 / uResolution * clip.w;
        gl_Position = clip;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uInk;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uInk, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
}
