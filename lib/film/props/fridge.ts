import { BoxGeometry, CapsuleGeometry, Group, MeshPhysicalMaterial } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { Kit } from "../kit";

/** Inside of the fridge, in units of 10 cm. What it keeps stands on `shelf`. */
export const FRIDGE = { w: 5, h: 3.1, d: 3.3, floor: 0.35, shelf: 0.95 };

/** A small rounded fridge: its door is hinged on the right, its light comes on when it opens. */
export function fridge(kit: Kit, colour = "#a9c0bd") {
  const g = new Group();
  const { w, h, d, floor: y0, shelf } = FRIDGE;
  const shell = kit.enamel(colour);
  const white = kit.mat("fridge inside", () => ({ color: "#e6eef0", roughness: 0.45, clearcoat: 0.4 }));
  const box = (sx: number, sy: number, sz: number, x: number, y: number, z: number, r = 0.14) => {
    const b = kit.mesh(new RoundedBoxGeometry(sx, sy, sz, 5, r), shell, g);
    b.position.set(x, y, z);
  };
  const t = 0.34;
  box(t, h + 0.75, d + 0.2, -(w + t) / 2, y0 + h / 2, 0);
  box(t, h + 0.75, d + 0.2, (w + t) / 2, y0 + h / 2, 0);
  box(w + t * 2, y0, d + 0.2, 0, y0 / 2, 0);
  box(w + t * 2, 0.7, d + 0.2, 0, y0 + h + 0.35, 0);
  box(w + t * 2, h + 0.9, 0.2, 0, y0 + h / 2 + 0.1, -d / 2 - 0.05);
  const inside = (sx: number, sy: number, sz: number, x: number, y: number, z: number) => {
    const b = kit.mesh(new BoxGeometry(sx, sy, sz), white, g);
    b.position.set(x, y, z);
  };
  inside(0.02, h, d, -w / 2 - 0.004, y0 + h / 2, 0);
  inside(0.02, h, d, w / 2 + 0.004, y0 + h / 2, 0);
  inside(w, h, 0.02, 0, y0 + h / 2, -d / 2 + 0.07);
  inside(w, 0.02, d, 0, y0 + 0.004, 0);
  inside(w, 0.02, d, 0, y0 + h - 0.004, 0);

  const glass = kit.glass("#cfe3e4", 0.3);
  for (const y of [shelf, y0 + h * 0.8]) {
    const depth = y === shelf ? d - 0.25 : d * 0.5;
    const plate = kit.mesh(new BoxGeometry(w - 0.06, 0.04, depth), glass, g, false);
    plate.position.set(0, y - 0.03, (depth - d) / 2 + 0.12);
    const rim = kit.mesh(new RoundedBoxGeometry(w - 0.04, 0.09, 0.07, 3, 0.03), kit.steel(), g);
    rim.position.set(0, y - 0.03, depth - d / 2 + 0.12);
  }
  // Its lamp, at the back.
  const bulb = kit.keep(new MeshPhysicalMaterial({ color: "#ffffff", emissive: "#dff4ff", emissiveIntensity: 1.6 }));
  const lamp = kit.mesh(new CapsuleGeometry(0.09, 0.5, 8, 16), bulb, g, false);
  lamp.rotation.z = Math.PI / 2;
  lamp.position.set(0, y0 + h - 0.14, -d / 2 + 0.35);

  const door = new Group();
  door.position.set(w / 2 + t, 0.06, d / 2 + 0.12);
  const slab = kit.mesh(new RoundedBoxGeometry(w + t * 2, h + 0.95, 0.3, 5, 0.14), shell, door);
  slab.position.set(-(w + t * 2) / 2, (h + 0.95) / 2, 0.16);
  const liner = kit.mesh(new RoundedBoxGeometry(w - 0.1, h - 0.1, 0.08, 4, 0.04), white, door);
  liner.position.set(-(w + t * 2) / 2, y0 + h / 2, -0.01);
  const grip = kit.mesh(new CapsuleGeometry(0.07, 0.9, 8, 16), kit.steel(), door);
  grip.position.set(-(w + t * 2) + 0.4, h * 0.62, 0.42);
  g.add(door);
  return {
    group: g,
    /** 0: shut; 1: wide open. */
    open(k: number) {
      door.rotation.y = k * 2.05;
    },
  };
}
