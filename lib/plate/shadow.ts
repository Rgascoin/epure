import { CanvasTexture } from "three";

/** The soft shadow a piece casts on the board: a blurred blot, stretched under it. */
export function blotTexture(opacity: number): CanvasTexture {
  const blot = document.createElement("canvas");
  blot.width = blot.height = 128;
  const ctx = blot.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, `rgba(20,15,11,${opacity})`);
    g.addColorStop(0.55, `rgba(20,15,11,${opacity * 0.5})`);
    g.addColorStop(1, "rgba(20,15,11,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new CanvasTexture(blot);
}
