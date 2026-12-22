import { Color, CylinderGeometry, Group, LatheGeometry, Vector3 } from "three";
import { pool, steam, stream } from "../fx";
import { turned } from "../geometry";
import { lathe2 } from "../kit";
import { clamp, easeInOut, hold, lerp, smooth, span } from "../math";
import { BOARD, POT, board, linen, pot } from "../props/cookware";
import { jarOutline } from "../props/tray";
import type { JarScene } from "../script";
import type { SceneBuilder } from "../types";
import { ROOM, follow, room } from "./common";

const SIZE = 1.35;
const FULL = 0.8;

/** The pot rests, then leans over a clean jar: the sauce runs down and rises behind the glass. */
export const filledJar =
  (script: JarScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const cloth = linen(kit, 4.2, 2.7);
    cloth.rotation.y = -0.12;
    kit.cast(cloth, group, 0);
    const plank = board(kit, 0.95, 0.75);
    plank.position.set(-0.75, 0.03, 0.15);
    kit.cast(plank, group, 0.05);

    const outline = jarOutline();
    const jar = new Group();
    jar.position.set(-0.75, BOARD + 0.045, 0.15);
    jar.scale.setScalar(SIZE);
    const glass = kit.mesh(new LatheGeometry(lathe2(outline), 56), kit.glass("#eef3ee", 0.14), jar);
    glass.renderOrder = 6;
    const sauce = kit.mat(`sauce ${script.colour}`, () => ({
      color: script.colour,
      roughness: 0.2,
      clearcoat: 0.7,
      side: 2,
      emissive: script.colour,
      emissiveIntensity: 0.1,
    }));
    const wall = (y: number) => {
      const i = Math.max(
        1,
        outline.findIndex(([r, h]) => r > 0.3 && h >= y),
      );
      const [a, b] = [outline[i - 1], outline[i]];
      return lerp(a[0], b[0], clamp((y - a[1]) / (b[1] - a[1] || 1))) - 0.035;
    };
    const shape = (level: number): Array<[number, number]> =>
      Array.from({ length: 19 }, (_, i) => {
        if (i === 0) return [0, 0.03];
        const y = 0.03 + ((i - 1) / 17) * Math.max(0.005, level);
        return [wall(Math.max(0.1, y)) - 0.05 * clamp((0.12 - y) / 0.09), y];
      });
    const body = turned(shape(1), 56);
    const inside = kit.mesh(body, sauce, jar);
    const surface = pool(kit, jar, 1, sauce, 12);
    kit.cast(jar, group, 0.15);

    /* The pot, its far edge as an axis. */
    const vessel = new Group();
    const lean = new Group();
    const pan = pot(kit);
    lean.add(pan);
    vessel.add(lean);
    const holds = pool(kit, lean, 1, sauce, 16);
    kit.cast(vessel, group, 0.1);
    const heatproof = kit.mesh(new CylinderGeometry(1.2, 1.2, 0.06, 64), kit.wood("walnut"), undefined);
    heatproof.position.set(1.35, 0.06, -0.25);
    kit.cast(heatproof, group, 0.05);
    const mist = steam(kit, vessel, [0, 1.1, 0], 2, 2.2, 3);
    const thread = stream(
      kit,
      group,
      kit.mat(`thread ${script.colour}`, () => ({
        color: new Color(script.colour).lerp(new Color("#ffffff"), 0.12),
        roughness: 0.06,
        clearcoat: 1,
      })),
    );
    const [up, pour, stop] = [2.9, 3.9, end - 2];
    const lip = new Vector3();

    return {
      group,
      update(t) {
        const lift = easeInOut(span(t, up, pour)) * (1 - easeInOut(span(t, stop, stop + 1)));
        const tip = hold(t, up + 0.35, pour + 0.1, stop - 0.15, stop + 0.6);
        const level = FULL * smooth(clamp(span(t, pour + 0.25, stop) * 0.9 + 0.1 * span(t, pour + 0.25, stop + 0.2)));
        vessel.position.set(lerp(1.35, 0.42, lift), lerp(0.09, 1.95, lift), lerp(-0.25, 0.15, lift));
        const angle = 1.12 * tip;
        // It turns about its left rim, which stays over the jar.
        lean.rotation.z = angle;
        const [px, py] = [-POT.radius, POT.height];
        lean.position.set(
          px - (px * Math.cos(angle) - py * Math.sin(angle)),
          py - (px * Math.sin(angle) + py * Math.cos(angle)),
          0,
        );
        lean.position.multiplyScalar(tip > 0 ? 1 : 0);
        holds(t, lerp(0.42, 0.14, span(t, pour, stop)), 0.12, angle < 0.12, POT.radius - 0.09);
        mist(t, 0.5 * (1 - lift));
        inside.visible = level > 0.01;
        if (inside.visible)
          body.reshape((u, v) => {
            const [r, y] = shape(level)[Math.round(u * 18)];
            return [Math.cos(v * Math.PI * 2) * r, y, -Math.sin(v * Math.PI * 2) * r];
          });
        const pouring = hold(t, pour + 0.2, pour + 0.5, stop - 0.2, stop);
        surface(t, 0.03 + level, 0.04 + 0.07 * pouring, level > 0.01, wall(0.03 + level));
        lip.set(vessel.position.x - POT.radius, vessel.position.y + POT.height + 0.01, 0.15);
        thread(
          t,
          lip,
          new Vector3(-0.75 - lip.x, 0, 0),
          BOARD + 0.045 + SIZE * (0.04 + level),
          span(t, pour, pour + 0.3),
          span(t, stop - 0.15, stop + 0.1),
        );
      },
      camera: follow([
        [0, { target: [0.45, 0.75, 0], azimuth: -20, elevation: 24, width: 5.4, height: 3.6 }],
        [up, { target: [0.4, 0.8, 0], azimuth: -12, elevation: 24, width: 5, height: 3.3 }],
        [pour + 0.5, { target: [0.1, 1.9, 0.1], azimuth: -4, elevation: 16, width: 5.8, height: 5 }],
        [stop, { target: [-0.1, 1.75, 0.1], azimuth: 4, elevation: 18, width: 5.2, height: 4.6 }],
        [end, { target: [-0.35, 0.85, 0.1], azimuth: 12, elevation: 20, width: 3.9, height: 2.6 }],
      ]),
      mood: () => room(ROOM[script.room ?? "cream"]),
      locate: (_id, out) => void out.set(-0.35, 1, 0.5),
    };
  };
