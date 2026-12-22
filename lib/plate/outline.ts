import { BackSide, Color, ShaderMaterial, Vector2 } from "three";
import type { PlatePalette } from "./palette";

/** Ink outline: the back faces, pushed out by a constant width on screen. */
export function outlineMaterial(palette: Pick<PlatePalette, "ink">, thickness: number, bias = 0) {
  return new ShaderMaterial({
    side: BackSide,
    uniforms: {
      uInk: { value: new Color(palette.ink) },
      uThickness: { value: thickness },
      uResolution: { value: new Vector2(1, 1) },
      uOpacity: { value: 1 },
      /** Pushed back a little, so that it never shows through the seam of two pieces that touch. */
      uBias: { value: bias },
    },
    vertexShader: /* glsl */ `
      uniform float uThickness;
      uniform vec2 uResolution;
      uniform float uBias;
      void main() {
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec4 n = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
        vec2 dir = n.xy * uResolution;
        dir /= max(length(dir), 0.0001);
        clip.xy += dir * uThickness * 2.0 / uResolution * clip.w;
        clip.z += uBias * clip.w;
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
