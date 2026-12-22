import { CapsuleGeometry, ConeGeometry, CylinderGeometry, Group } from "three";
import { grid } from "../geometry";
import type { Kit } from "../kit";
import { TAU, lerp, noise } from "../math";

/** Small tools whose working end is the origin: they are moved by it. */

/** A pastry brush, leaning back. */
export function brush(kit: Kit) {
  const g = new Group();
  const tilted = new Group();
  tilted.rotation.set(0.35, 0, -0.75);
  const hair = kit.mesh(
    new CylinderGeometry(0.075, 0.12, 0.3, 24),
    kit.food("bristle", { color: "#ecd9ae", rough: 0.9, relief: 2.5, cells: 40 }),
    tilted,
  );
  hair.position.y = 0.15;
  const band = kit.mesh(new CylinderGeometry(0.08, 0.08, 0.14, 28), kit.steel(), tilted);
  band.position.y = 0.36;
  const stem = kit.mesh(new CapsuleGeometry(0.05, 1.2, 6, 16), kit.wood("beech"), tilted);
  stem.position.y = 1.05;
  g.add(tilted);
  return g;
}

/** A kitchen torch, pointing down. */
export function torch(kit: Kit) {
  const g = new Group();
  const tilted = new Group();
  tilted.rotation.z = -0.5;
  tilted.rotation.x = 0.25;
  const neck = kit.mesh(new CylinderGeometry(0.05, 0.06, 0.45, 20), kit.steel(), tilted);
  neck.position.y = 0.22;
  const body = kit.mesh(new CapsuleGeometry(0.17, 0.75, 8, 24), kit.enamel("#b8402a"), tilted);
  body.position.y = 0.95;
  const flame = kit.mesh(
    new ConeGeometry(0.075, 0.55, 18, 1, true),
    kit.mat("torch flame", () => ({
      color: "#6fb4ff",
      emissive: "#4f9dff",
      emissiveIntensity: 2.2,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    })),
    tilted,
    false,
  );
  flame.rotation.x = Math.PI;
  flame.position.y = -0.27;
  g.add(tilted);
  return {
    group: g,
    set(t: number, on: number) {
      flame.visible = on > 0.01;
      flame.scale.set(1, on * (0.9 + 0.15 * noise(t * 20)), 1);
    },
  };
}

/** A piping bag: its nozzle is the origin. `k` tells how much it is pressed. */
export function bag(kit: Kit, colour: string) {
  const g = new Group();
  const tip = kit.mesh(new CylinderGeometry(0.13, 0.055, 0.28, 24, 1, true), kit.steel(), g);
  tip.position.y = 0.14;
  const at = (k: number) => (u: number, v: number) => {
    const a = v * TAU;
    const r =
      u < 0.8 ? lerp(0.12, 0.42 - 0.07 * k, Math.pow(u / 0.8, 0.8)) : lerp(0.42 - 0.07 * k, 0.09, (u - 0.8) / 0.2);
    const fold = 1 + 0.05 * Math.sin(a * 6 + u * 7) * u;
    return [Math.cos(a) * r * fold, 0.25 + u * 1.35, Math.sin(a) * r * fold] as [number, number, number];
  };
  const geometry = grid(24, 48, at(0), { wrap: true });
  kit.mesh(geometry, kit.food(`bag ${colour}`, { color: colour, rough: 0.35, wet: 0.5, relief: 0.2 }), g);
  g.rotation.set(0.15, 0, -0.22);
  const holder = new Group();
  holder.add(g);
  return { group: holder, press: (k: number) => geometry.reshape(at(k)) };
}

/** A rolling pin, 44 cm: its axis along z, its middle at the origin. */
export function pin(kit: Kit) {
  const g = new Group();
  const barrel = kit.mesh(new CylinderGeometry(0.24, 0.24, 2.9, 48), kit.wood("beech"), g);
  barrel.rotation.x = Math.PI / 2;
  for (const side of [1, -1]) {
    const grip = kit.mesh(new CapsuleGeometry(0.085, 0.42, 8, 20), kit.wood("walnut"), g);
    grip.rotation.x = Math.PI / 2;
    grip.position.z = side * 1.74;
  }
  return g;
}
