import { BoxGeometry, CapsuleGeometry, CylinderGeometry, Group, MeshPhysicalMaterial } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { Kit } from "../kit";
import { TAU } from "../math";

export const OVEN = { w: 4.3, h: 2.55, d: 3.5, floor: 0.4, rack: 0.82 };

/** A rounded, old-fashioned oven: a door that opens downwards, a rack, a glowing element, a dial. */
export function oven(kit: Kit, colour = "#f1e6d2") {
  const g = new Group();
  const { w, h, d, floor: y0 } = OVEN;
  const shell = kit.enamel(colour);
  const dark = kit.mat("oven inside", () => ({ color: "#4a2f22", roughness: 0.6, clearcoat: 0.3, side: 2 }));
  const box = (sx: number, sy: number, sz: number, x: number, y: number, z: number, m = shell, r = 0.12) => {
    const b = kit.mesh(new RoundedBoxGeometry(sx, sy, sz, 5, r), m, g);
    b.position.set(x, y, z);
    return b;
  };
  const wall = 0.36;
  box(wall, h + 0.6, d + 0.3, -(w + wall) / 2, y0 + h / 2 + 0.05, 0);
  box(wall, h + 0.6, d + 0.3, (w + wall) / 2, y0 + h / 2 + 0.05, 0);
  box(w + wall * 2, y0, d + 0.3, 0, y0 / 2, 0);
  box(w + wall * 2, 0.95, d + 0.3, 0, y0 + h + 0.475, 0);
  box(w + wall * 2, h + 1.2, 0.2, 0, y0 + h / 2 + 0.3, -d / 2 - 0.05);
  const inside = (sx: number, sy: number, sz: number, x: number, y: number, z: number) => {
    const b = kit.mesh(new BoxGeometry(sx, sy, sz), dark, g);
    b.position.set(x, y, z);
  };
  inside(0.02, h, d, -w / 2 - 0.004, y0 + h / 2, 0);
  inside(0.02, h, d, w / 2 + 0.004, y0 + h / 2, 0);
  inside(w, h, 0.02, 0, y0 + h / 2, -d / 2 + 0.07);
  inside(w, 0.02, d, 0, y0 + 0.004, 0);
  inside(w, 0.02, d, 0, y0 + h - 0.004, 0);

  const bar = (len: number, r: number, m = kit.steel()) => kit.mesh(new CapsuleGeometry(r, len, 6, 12), m, g);
  for (let i = 0; i < 15; i++) {
    const b = bar(d - 0.3, 0.018);
    b.rotation.x = Math.PI / 2;
    b.position.set(-w / 2 + 0.2 + (i * (w - 0.4)) / 14, OVEN.rack - 0.02, 0.02);
  }
  for (const z of [-d / 2 + 0.2, d / 2 - 0.14]) {
    const b = bar(w - 0.1, 0.028);
    b.rotation.z = Math.PI / 2;
    b.position.set(0, OVEN.rack - 0.02, z);
  }

  const hot = kit.keep(
    new MeshPhysicalMaterial({ color: "#3a1c12", roughness: 0.6, emissive: "#ff5a1c", emissiveIntensity: 0 }),
  );
  for (let i = 0; i < 4; i++) {
    const b = bar(w - 0.9, 0.045, hot);
    b.castShadow = false;
    b.rotation.z = Math.PI / 2;
    b.position.set(0, y0 + h - 0.16, -1.15 + i * 0.6);
  }

  /* dials */
  const dials = [-1.5, 1.5].map((x) => {
    const k = new Group();
    const body = kit.mesh(new CylinderGeometry(0.22, 0.25, 0.16, 40), kit.enamel("#b8402a"), k);
    body.rotation.x = Math.PI / 2;
    const mark = kit.mesh(new BoxGeometry(0.035, 0.18, 0.03), kit.enamel("#f6efe0"), k);
    mark.position.set(0, 0.1, 0.09);
    k.position.set(x, y0 + h + 0.5, d / 2 + 0.23);
    g.add(k);
    return k;
  });
  for (let i = 0; i < 9; i++) {
    const a = (-0.75 + (i / 8) * 1.5) * Math.PI;
    const tick = kit.mesh(new BoxGeometry(0.018, 0.06, 0.01), kit.iron(), g, false);
    tick.position.set(-1.5 + Math.sin(a) * 0.34, y0 + h + 0.5 + Math.cos(a) * 0.34, d / 2 + 0.152);
    tick.rotation.z = -a;
  }

  /* door */
  const door = new Group();
  door.position.set(0, y0 - 0.02, d / 2 + 0.17);
  const own = (m: MeshPhysicalMaterial) => {
    const c = kit.keep(m.clone());
    c.transparent = true;
    return c;
  };
  const [frame, steel, glass] = [own(shell), own(kit.steel()), own(kit.glass("#3b2a22", 0.34))];
  const pane = (sx: number, sy: number, x: number, y: number, m: MeshPhysicalMaterial, sz = 0.18) => {
    const b = kit.mesh(new RoundedBoxGeometry(sx, sy, sz, 4, 0.07), m, door);
    b.position.set(x, y, 0);
    return b;
  };
  const [dw, dh, f] = [w + 0.5, h + 0.12, 0.5];
  pane(dw, f, 0, f / 2, frame);
  pane(dw, f, 0, dh - f / 2, frame);
  pane(f, dh, -dw / 2 + f / 2, dh / 2, frame);
  pane(f, dh, dw / 2 - f / 2, dh / 2, frame);
  const window = kit.mesh(new BoxGeometry(dw - f * 1.6, dh - f * 1.6, 0.03), glass, door, false);
  window.position.y = dh / 2;
  window.renderOrder = 8;
  const handle = kit.mesh(new CapsuleGeometry(0.055, dw - 1.4, 8, 16), steel, door);
  handle.rotation.z = Math.PI / 2;
  handle.position.set(0, dh - 0.24, 0.3);
  for (const x of [-1, 1]) {
    const post = kit.mesh(new CylinderGeometry(0.035, 0.035, 0.24, 14), steel, door);
    post.rotation.x = Math.PI / 2;
    post.position.set(x * (dw / 2 - 0.85), dh - 0.24, 0.19);
  }
  g.add(door);

  return {
    group: g,
    /** `open`: the door, 0 to 1; `heat`: the element and the dial; `clear`: the door fades so that we see in. */
    set(open: number, heat: number, clear: number) {
      door.rotation.x = (open * Math.PI) / 2;
      door.visible = clear < 0.99;
      frame.opacity = steel.opacity = 1 - clear;
      glass.opacity = 0.34 * (1 - clear);
      door.traverse((o) => (o.castShadow = clear < 0.3));
      hot.emissiveIntensity = 2.6 * heat;
      dials[0].rotation.z = -heat * TAU * 0.3;
    },
  };
}
