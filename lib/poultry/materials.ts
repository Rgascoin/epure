import { Color, DoubleSide, ShaderMaterial, Vector3 } from "three";
import { platePalette, type PlatePalette } from "../plate/palette";
import { KIND } from "./bird";

/**
 * The look of the poultry plates: flat, clean colours like those of the fish,
 * soft shading, the grain of the skin and of the muscle, a thin ink contour.
 */

export interface PoultryPalette extends PlatePalette {
  /** Skin, its folds, and what catches the light. */
  skin: string;
  fold: string;
  glint: string;
  /** Darker patches of a roasted skin. */
  toast: string;
  white: string;
  whiteSeam: string;
  dark: string;
  darkSeam: string;
  cavity: string;
  bared: string;
  bone: string;
  /** What is left of the skin, then of the flesh, when the bones are shown. */
  ghost: number;
}

export function poultryPalette(
  base: { paper: string; accent: string; dark: boolean },
  look: "raw" | "roast",
): PoultryPalette {
  const colours =
    look === "raw"
      ? {
          skin: "#f6dcbb",
          fold: "#e3a884",
          glint: "#fff6e4",
          toast: "#eec08f",
          white: "#f3bfae",
          whiteSeam: "#fbe0d4",
          dark: "#d9836f",
          darkSeam: "#efb7a3",
          cavity: "#b9614f",
          bared: "#eeb4a0",
          bone: "#fbf1dc",
        }
      : {
          skin: "#dd9440",
          fold: "#a8541f",
          glint: "#ffdf9f",
          toast: "#a9531c",
          white: "#f8ead2",
          whiteSeam: "#e6cda6",
          dark: "#d09a66",
          darkSeam: "#a86f43",
          cavity: "#7c4a2c",
          bared: "#d9b184",
          bone: "#f4e6c8",
        };
  return { ...platePalette(base), ...colours, ghost: 0.74 };
}

const VIEW_LIGHT = new Vector3(-0.45, 0.75, 0.5).normalize();

/** Skin, flesh and inside of a piece: the `kind` of each face says which. */
export function poultryMaterial(
  palette: PoultryPalette,
  o: { meat: "white" | "dark"; roast: boolean; grain: [number, number, number] },
) {
  return new ShaderMaterial({
    side: DoubleSide,
    // Seen through, the far side of a piece is drawn before the near one.
    forceSinglePass: false,
    uniforms: {
      uSkin: { value: new Color(palette.skin) },
      uFold: { value: new Color(palette.fold) },
      uGlint: { value: new Color(palette.glint) },
      uToast: { value: new Color(palette.toast) },
      uMeat: { value: new Color(o.meat === "white" ? palette.white : palette.dark) },
      uSeam: { value: new Color(o.meat === "white" ? palette.whiteSeam : palette.darkSeam) },
      uCavity: { value: new Color(palette.cavity) },
      uBared: { value: new Color(palette.bared) },
      uInk: { value: new Color(palette.ink) },
      uLight: { value: VIEW_LIGHT },
      /** Across the fibres of the muscle. */
      uGrain: { value: new Vector3(...o.grain).normalize() },
      uRoast: { value: o.roast ? 1 : 0 },
      uOpacity: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute float kind;
      varying float vKind;
      varying vec3 vLocal;
      varying vec3 vRest;
      varying vec3 vNormal;
      void main() {
        vKind = kind;
        vLocal = position;
        vRest = normal;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        // Where two pieces touch, the skin of one wins over the slice of the other.
        gl_Position.z += step(0.5, kind) * 0.00004 * gl_Position.w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSkin;
      uniform vec3 uFold;
      uniform vec3 uGlint;
      uniform vec3 uToast;
      uniform vec3 uMeat;
      uniform vec3 uSeam;
      uniform vec3 uCavity;
      uniform vec3 uBared;
      uniform vec3 uInk;
      uniform vec3 uLight;
      uniform vec3 uGrain;
      uniform float uRoast;
      uniform float uOpacity;
      varying float vKind;
      varying vec3 vLocal;
      varying vec3 vRest;
      varying vec3 vNormal;

      float hash(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
      }
      float noise(vec3 p) {
        vec3 i = floor(p);
        vec3 f = p - i;
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
          f.z
        );
      }
      // The follicles: one small dot per cell of a jittered lattice, seen along the main axis of the face.
      float pores(vec2 p) {
        vec2 c = floor(p);
        vec2 h = vec2(hash(vec3(c, 1.0)), hash(vec3(c, 7.0)));
        float px = fwidth(p.x) + fwidth(p.y);
        float d = length(p - c - 0.18 - 0.64 * h);
        return (0.35 + 0.65 * h.x) * (1.0 - smoothstep(0.08, 0.15 + px, d)) * (1.0 - smoothstep(0.35, 0.8, px));
      }

      void main() {
        vec3 n = normalize(vNormal);
        float light = dot(n, uLight);
        vec3 color;
        if (vKind < ${KIND.skin}.5) {
          vec3 a = abs(vRest);
          vec2 face = a.y > a.x && a.y > a.z ? vLocal.xz : a.z > a.x ? vLocal.xy : vLocal.yz;
          float cloud = noise(vLocal * 13.0) * 0.65 + noise(vLocal * 31.0) * 0.35;
          color = uSkin;
          // Low on the bird the skin is pinker (raw), paler (roasted: it bathed in its juices).
          color = mix(color, uFold, (1.0 - uRoast) * 0.3 * smoothstep(0.5, 0.85, cloud));
          color = mix(color, uToast, uRoast * smoothstep(0.42, 0.78, cloud + 0.55 * (vLocal.y - 0.22)) * 0.72);
          color = mix(color, uGlint, uRoast * 0.3 * (1.0 - smoothstep(0.02, 0.13, vLocal.y)));
          color = mix(color, uFold, pores(face * 58.0) * (0.34 - 0.14 * uRoast));
          color = mix(color, uFold, (1.0 - smoothstep(-0.35, 0.42, light)) * 0.55);
          color = mix(color, uGlint, smoothstep(0.7, 0.98, light) * (0.55 + 0.1 * uRoast));
        } else if (vKind < ${KIND.flesh}.5) {
          color = uMeat;
          // The fibres: fine, slightly wavy lines, all in one direction.
          float w = dot(vLocal, uGrain) * 62.0 + 1.6 * noise(vLocal * 11.0);
          float px = fwidth(w);
          float line = 1.0 - smoothstep(0.1, 0.2 + px, abs(fract(w) - 0.5));
          color = mix(color, uSeam, line * 0.42 * (1.0 - smoothstep(0.3, 0.8, px)));
          color = mix(color, mix(color, uInk, 0.5), (1.0 - smoothstep(-0.3, 0.5, light)) * 0.3);
          color = mix(color, vec3(1.0), smoothstep(0.84, 1.0, light) * 0.16);
        } else if (vKind < ${KIND.cavity}.5) {
          color = mix(uCavity, uInk, 0.22 + 0.3 * (1.0 - smoothstep(-0.2, 0.6, light)));
        } else {
          color = mix(uBared, uSeam, 0.35 * smoothstep(0.45, 0.7, noise(vLocal * 22.0)));
          color = mix(color, mix(color, uInk, 0.5), (1.0 - smoothstep(-0.3, 0.5, light)) * 0.32);
          color = mix(color, vec3(1.0), smoothstep(0.84, 1.0, light) * 0.14);
        }
        gl_FragColor = vec4(color, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
}

/** Bone: pale and matt. */
export function boneMaterial(palette: PoultryPalette) {
  return new ShaderMaterial({
    uniforms: {
      uBone: { value: new Color(palette.bone) },
      uInk: { value: new Color(palette.ink) },
      uLight: { value: VIEW_LIGHT },
      uOpacity: { value: 1 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBone;
      uniform vec3 uInk;
      uniform vec3 uLight;
      uniform float uOpacity;
      varying vec3 vNormal;
      void main() {
        float light = dot(normalize(vNormal), uLight);
        vec3 color = mix(uBone, mix(uBone, uInk, 0.6), (1.0 - smoothstep(-0.4, 0.5, light)) * 0.42);
        color = mix(color, vec3(1.0), smoothstep(0.6, 0.95, light) * 0.4);
        gl_FragColor = vec4(color, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
}
