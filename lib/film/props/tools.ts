import { CapsuleGeometry, CylinderGeometry, ExtrudeGeometry, Group, LatheGeometry, Shape, SphereGeometry } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { grid, soften, turned } from "../geometry";
import { type Kit, lathe2 } from "../kit";
import { TAU } from "../math";

/**
 * Chef's knife. The origin is the middle of the cutting edge; the blade is in
 * the plane x-y, its edge down, its handle towards +x.
 */
export function knife(kit: Kit, length = 2, handleColour: "walnut" | "beech" = "walnut") {
  const g = new Group();
  const [a, b] = [-length / 2, length / 2];
  const h = length * 0.21;
  const blade = new Shape();
  blade.moveTo(b, 0);
  blade.lineTo(a + length * 0.35, 0);
  blade.quadraticCurveTo(a + length * 0.1, 0.01, a, h * 0.62);
  blade.quadraticCurveTo(a + length * 0.3, h * 0.98, b, h);
  blade.closePath();
  const steel = kit.mesh(
    new ExtrudeGeometry(blade, {
      depth: 0.012,
      bevelEnabled: true,
      bevelSize: 0.008,
      bevelThickness: 0.008,
      bevelSegments: 2,
      curveSegments: 20,
    }),
    kit.steel(),
    g,
  );
  steel.position.z = -0.006;
  const bolster = kit.mesh(new RoundedBoxGeometry(0.1, h * 0.72, 0.1, 3, 0.03), kit.steel(), g);
  bolster.position.set(b + 0.03, h * 0.62, 0);
  const grip = kit.mesh(new RoundedBoxGeometry(length * 0.55, h * 0.56, 0.13, 4, 0.06), kit.wood(handleColour), g);
  grip.position.set(b + 0.05 + length * 0.275, h * 0.64, 0);
  grip.rotation.z = -0.03;
  for (const k of [0.13, 0.28, 0.43]) {
    const rivet = kit.mesh(new CylinderGeometry(0.022, 0.022, 0.137, 14), kit.brass(), g);
    rivet.rotation.x = Math.PI / 2;
    rivet.position.set(b + 0.05 + length * k, h * 0.64, 0);
  }
  return g;
}

/** Wooden spatula: the origin is the tip of the blade, the handle goes up along +y. */
export function spatula(kit: Kit) {
  const g = new Group();
  const head = kit.mesh(
    grid(
      24,
      28,
      (u, v) => {
        const y = u * 0.95;
        const w =
          u < 0.62
            ? 0.27 * Math.pow(Math.sin((0.12 + 0.88 * (u / 0.62)) * Math.PI * 0.5), 0.5)
            : 0.27 - 0.2 * Math.pow((u - 0.62) / 0.38, 1.3);
        const e = u === 0 ? 0 : 1;
        return [Math.cos(v * TAU) * w * e, y, Math.sin(v * TAU) * 0.045 * e];
      },
      { wrap: true },
    ),
    kit.wood("beech"),
    g,
  );
  head.castShadow = true;
  const stem = kit.mesh(new CapsuleGeometry(0.062, 2.2, 8, 20), kit.wood("beech"), g);
  stem.position.y = 1.95;
  return g;
}

/** Serving spoon: the origin is the middle of the bowl, the handle goes towards +x and up. */
export function ladle(kit: Kit) {
  const g = new Group();
  kit.mesh(
    grid(
      14,
      40,
      (u, v) => {
        const a = v * TAU;
        const s = Math.sin(u * Math.PI * 0.5);
        return [Math.cos(a) * 0.5 * s, 0.16 * (1 - Math.cos(u * Math.PI * 0.5)) - 0.04, Math.sin(a) * 0.36 * s];
      },
      { wrap: true },
    ),
    kit.steel(),
    g,
  );
  kit.mesh(
    grid(
      30,
      12,
      (u, v) => {
        const a = v * TAU;
        const w = 0.05 + 0.035 * Math.pow(u, 2);
        return [0.44 + u * 2, 0.1 + 0.75 * Math.pow(u, 0.75) + Math.sin(a) * 0.02, Math.cos(a) * w];
      },
      { wrap: true },
    ),
    kit.steel(),
    g,
  );
  return g;
}

/** White wine of Savoie. The origin is the mouth of the bottle, its body goes down along −y. */
export function bottle(kit: Kit, red = false) {
  const glass0 = red ? "#3f5a34" : "#8fa05a";
  const g = new Group();
  const outline = soften(
    [
      [0, -2.95],
      [0.37, -2.95],
      [0.37, -1.35],
      [0.13, -0.75],
      [0.115, 0],
    ],
    0.32,
    10,
  );
  const glass = kit.mesh(new LatheGeometry(lathe2(outline), 56), kit.glass(glass0, red ? 0.62 : 0.42), g);
  glass.renderOrder = 4;
  const wine = kit.mesh(
    new LatheGeometry(
      lathe2(outline.filter(([, y]) => y < -0.8).map(([r, y]) => [Math.max(0, r - 0.035), y + 0.03])),
      40,
    ),
    kit.mat(red ? "red wine in glass" : "wine in glass", () => ({
      color: red ? "#4a1220" : "#d9c265",
      roughness: 0.2,
      transparent: true,
      opacity: red ? 0.92 : 0.75,
      side: 2,
    })),
    g,
  );
  wine.renderOrder = 3;
  const label = kit.mesh(
    new CylinderGeometry(0.378, 0.378, 0.86, 48, 1, true, -1.25, 2.5),
    kit.mat(red ? "red wine label" : "wine label", () => ({
      roughness: 0.85,
      map: kit.painted(720, 512, (c, w, h) => {
        c.fillStyle = "#f6efdf";
        c.fillRect(0, 0, w, h);
        c.strokeStyle = "#1b1712";
        c.lineWidth = 5;
        c.strokeRect(22, 22, w - 44, h - 44);
        c.fillStyle = "#b8402a";
        c.beginPath();
        c.moveTo(120, 300);
        for (const [x, y] of [
          [240, 150],
          [300, 215],
          [400, 95],
          [500, 220],
          [540, 185],
          [620, 300],
        ])
          c.lineTo(x, y);
        c.fill();
        c.fillStyle = "#1b1712";
        c.textAlign = "center";
        c.font = "italic 78px Georgia, serif";
        c.fillText(red ? "Bourgogne" : "vin de Savoie", w / 2, 392);
        c.font = "30px Georgia, serif";
        c.fillText(red ? "PINOT NOIR" : "BLANC SEC", w / 2, 446);
      }),
    })),
    g,
  );
  label.position.y = -2.05;
  label.renderOrder = 5;
  const collar = kit.mesh(new CylinderGeometry(0.135, 0.135, 0.1, 32, 1, true), kit.glass(glass0, red ? 0.75 : 0.6), g);
  collar.position.y = -0.1;
  return g;
}

/** Pepper mill: the origin is its foot. */
export function mill(kit: Kit) {
  const g = new Group();
  const body = soften(
    [
      [0, 0],
      [0.27, 0],
      [0.27, 0.2],
      [0.17, 0.62],
      [0.23, 1.05],
      [0, 1.05],
    ],
    0.1,
    8,
  );
  kit.mesh(new LatheGeometry(lathe2(body), 40), kit.wood("walnut"), g);
  const head = new Group();
  kit.mesh(new SphereGeometry(0.235, 32, 20), kit.wood("walnut"), head).position.y = 1.24;
  kit.mesh(new SphereGeometry(0.06, 20, 12), kit.brass(), head).position.y = 1.5;
  g.add(head);
  g.userData.head = head;
  return g;
}

/** A glass of white wine. */
export function wineGlass(kit: Kit) {
  const g = new Group();
  const cup = soften(
    [
      [0.33, 0.02],
      [0.03, 0.05],
      [0.028, 0.8],
      [0.36, 1.1],
      [0.27, 1.75],
    ],
    0.3,
    8,
  );
  const m = kit.mesh(new LatheGeometry(lathe2([[0, 0.02], ...cup]), 48), kit.glass("#eef3ee", 0.24), g, false);
  m.renderOrder = 5;
  const wine = kit.mesh(
    new LatheGeometry(
      lathe2([
        [0, 0.88],
        [0.12, 0.93],
        [0.26, 1.03],
        [0.32, 1.16],
        [0.325, 1.28],
        [0, 1.28],
      ]),
      40,
    ),
    kit.mat("wine in cup", () => ({ color: "#ecd98a", roughness: 0.08, transparent: true, opacity: 0.72, side: 2 })),
    g,
    false,
  );
  wine.renderOrder = 4;
  return g;
}

/** Balloon whisk: the origin is the end of the wires, the handle goes up along +y. */
export function whisk(kit: Kit) {
  const g = new Group();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI;
    const wire = kit.mesh(
      grid(
        40,
        7,
        (u, v) => {
          // A long loop: down one side, up the other.
          const k = u * 2 - 1;
          const y = 1.25 * Math.pow(Math.abs(k), 2.2);
          const x = 0.34 * Math.sin(k * Math.PI * 0.86) * (1 - 0.42 * Math.pow(Math.abs(k), 3));
          const [c, s] = [Math.cos(v * TAU) * 0.013, Math.sin(v * TAU) * 0.013];
          return [(x + c) * Math.cos(a) - s * Math.sin(a), y + c * 0.4, (x + c) * Math.sin(a) + s * Math.cos(a)];
        },
        { wrap: true },
      ),
      kit.steel(),
      g,
    );
    wire.castShadow = i % 2 === 0;
  }
  const collar = kit.mesh(new CylinderGeometry(0.085, 0.07, 0.22, 24), kit.steel(), g);
  collar.position.y = 1.3;
  const grip = kit.mesh(new CapsuleGeometry(0.085, 1.05, 8, 20), kit.wood("beech"), g);
  grip.position.y = 1.95;
  return g;
}

/** A hand blender, standing on its bell: a steel leg, a white handle. */
export function mixer(kit: Kit) {
  const g = new Group();
  const leg = soften(
    [
      [0, 0.12],
      [0.24, 0.12],
      [0.3, 0],
      [0.31, 0.02],
      [0.27, 0.24],
      [0.1, 0.42],
      [0.09, 1.45],
      [0.16, 1.6],
      [0, 1.6],
    ],
    0.08,
    5,
  );
  kit.mesh(turned(leg, 48), kit.steel(), g).castShadow = true;
  const grip = kit.mesh(new CapsuleGeometry(0.17, 0.95, 10, 28), kit.enamel("#f3ead9"), g);
  grip.position.y = 2.2;
  grip.castShadow = true;
  const button = kit.mesh(new CapsuleGeometry(0.05, 0.12, 6, 16), kit.enamel("#b8402a"), g);
  button.position.set(0, 2.3, 0.15);
  return g;
}

/** Stoneware jug. The origin is its spout, on the +x side; the body goes down along −y. */
export function jug(kit: Kit, content: string) {
  const g = new Group();
  const outline = soften(
    [
      [0, -1.25],
      [0.46, -1.25],
      [0.56, -0.8],
      [0.34, -0.25],
      [0.42, 0],
    ],
    0.28,
    9,
  );
  const sides = 64;
  const n = outline.length - 1;
  const shell = (off: number, flip: boolean) =>
    grid(
      n,
      sides,
      (u, v) => {
        const [r, y] = outline[Math.round(u * n)];
        const a = v * TAU;
        // The rim is drawn out into a spout.
        const lip = 0.2 * Math.pow(Math.max(0, Math.cos(a)), 6) * Math.pow(Math.max(0, 1 + y / 0.45), 2);
        const rr = Math.max(0, r + off) + lip;
        return [Math.cos(a) * rr - 0.62, y, -Math.sin(a) * rr];
      },
      { wrap: true, flip },
    );
  kit.mesh(shell(0, false), kit.enamel("#efe3cd"), g);
  kit.mesh(shell(-0.035, true), kit.enamel("#f7f0e2"), g);
  const band = kit.mesh(new CylinderGeometry(0.565, 0.555, 0.07, 56, 1, true), kit.enamel("#b8402a"), g);
  band.position.set(-0.62, -0.78, 0);
  const inside = kit.mesh(
    new CylinderGeometry(0.36, 0.36, 0.02, 40),
    kit.mat(`jug ${content}`, () => ({ color: content, roughness: 0.2, clearcoat: 0.6 })),
    g,
  );
  inside.position.set(-0.62, -0.24, 0);
  const ear = kit.mesh(
    grid(
      30,
      12,
      (u, v) => {
        const a = -Math.PI * 0.5 + u * Math.PI;
        const [c, s] = [Math.cos(v * TAU) * 0.05, Math.sin(v * TAU) * 0.065];
        return [-0.98 - Math.cos(a) * (0.34 + c), -0.55 + Math.sin(a) * (0.36 + c), s];
      },
      { wrap: true },
    ),
    kit.enamel("#efe3cd"),
    g,
  );
  ear.castShadow = true;
  return g;
}
