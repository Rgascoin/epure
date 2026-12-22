import { Group } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { food } from "../foods";
import { type Bit, Swarm, tilt } from "../fx";
import { clamp, easeOut, lerp, seeded, smooth, span } from "../math";
import { BOARD, board as plank, linen } from "../props/cookware";
import { pieceGeometry, pieceMaterial } from "../props/pieces";
import { knife } from "../props/tools";
import type { BoardScene } from "../script";
import type { SceneBuilder } from "../types";
import { Vector3 } from "three";
import { ROOM, follow, room } from "./common";

const [COLS, LINES] = [7, 4];

/** A bar of chocolate, or a heap of herbs, goes under the knife from right to left, and turns into small pieces. */
export const chop =
  (script: BoardScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const f = food(script.food);
    const leafy = f.piece === "feuille";
    const sprig = seeded(27);
    const cloth = linen(kit, 2.3, 1.7);
    cloth.position.set(2.6, 0, -1.2);
    cloth.rotation.y = -0.4;
    kit.cast(cloth, group, 0);
    kit.cast(plank(kit, 2.25, 1.35), group, 0.05);

    const [w, d] = [0.36, 0.36];
    const material = kit.food("chocolate", { color: f.raw, rough: 0.32, wet: 0.4, relief: 0.1 });
    const bar = new Group();
    bar.position.set(-0.45, BOARD, 0.02);
    const columns = Array.from({ length: COLS }, (_, i) => {
      const g = new Group();
      g.position.x = (i - (COLS - 1) / 2) * w;
      bar.add(g);
      if (leafy) {
        // Whole leaves, gathered in a tight heap.
        for (let j = 0; j < 13; j++) {
          const m = kit.mesh(pieceGeometry(script.food, 1 + (j % 4)), pieceMaterial(kit, script.food), g);
          const z = (sprig() - 0.5) * d * LINES * 0.9;
          const high = 1 - Math.pow(z / (d * LINES * 0.5), 2);
          m.position.set((sprig() - 0.5) * w, 0.05 + 0.34 * high * sprig(), z);
          m.rotation.set((sprig() - 0.5) * 1.1, sprig() * 6.3, (sprig() - 0.5) * 1.1);
          m.scale.setScalar(0.72 + 0.25 * sprig());
        }
        return g;
      }
      kit.mesh(new RoundedBoxGeometry(w, 0.09, d * LINES + 0.04, 3, 0.02), material, g).position.y = 0.05;
      for (let j = 0; j < LINES; j++)
        kit
          .mesh(new RoundedBoxGeometry(w * 0.88, 0.1, d * 0.88, 3, 0.035), material, g)
          .position.set(0, 0.1, (j - (LINES - 1) / 2) * d);
      return g;
    });
    kit.cast(bar, group, 0.2);

    const [from, to] = [1.2, end - 1.5];
    const each = (to - from) / COLS;
    // Column `COLS - 1` is cut first.
    const cutAt = (i: number) => from + (COLS - 1 - i) * each + each * 0.4;
    const rand = seeded(9);
    const bits: Array<Bit & { home: Vector3 }> = [];
    for (let i = 0; i < COLS; i++)
      for (let k = 0; k < 40; k++) {
        const x = bar.position.x + columns[i].position.x + (rand() - 0.5) * w;
        const z = (rand() - 0.5) * d * LINES;
        const small = leafy ? 0.2 + 0.2 * rand() : 0.3 + 0.42 * rand() * rand();
        bits.push({
          shape: k % 4,
          home: new Vector3(x, BOARD + 0.08, z),
          // Pushed aside by the blade: a heap on the right.
          at: new Vector3(x * 0.55 + 0.62 + (rand() - 0.5) * 0.5, BOARD + 0.04 + 0.2 * rand() * rand(), z * 0.72),
          turn: tilt(rand, 1.2),
          size: small,
          t0: cutAt(i) + rand() * 0.12,
          from: 0,
          luck: rand(),
        });
      }
    const swarm = new Swarm(
      kit,
      group,
      [1, 2, 3, 4].map((s) => pieceGeometry(script.food, s)),
      pieceMaterial(kit, script.food),
      bits,
    );
    const hand = new Group();
    const chef = knife(kit, 2.2);
    chef.rotation.y = -Math.PI / 2;
    hand.add(chef);
    kit.cast(hand, group, from - 0.7, end - 0.8);

    return {
      group,
      update(t) {
        columns.forEach((c, i) => (c.visible = t < cutAt(i)));
        swarm.draw((bit, look, i) => {
          const s = t - bit.t0;
          const k = easeOut(clamp(s / 0.5));
          look.p.lerpVectors(bits[i].home, bit.at, k);
          look.p.y += 0.16 * Math.sin(Math.PI * k) * bit.luck;
          look.s *= s > 0 ? 1 : 0;
        });
        const x0 = bar.position.x + columns[COLS - 1].position.x - w / 2;
        const f = clamp((t - from) / each, 0, COLS);
        const [i, u] = [Math.floor(Math.min(f, COLS - 0.001)), f % 1];
        // Two strokes on each row: the point stays down, the heel falls.
        const beat = t < from || t > to ? 0 : Math.abs(Math.sin(f * Math.PI * 2));
        const out = smooth(span(t, to, to + 0.5));
        hand.position.set(
          x0 - (i + smooth(clamp((u - 0.5) * 2))) * w - out * 0.4,
          BOARD + 0.01 + 0.4 * (1 - beat) + out * 0.5,
          0.1,
        );
        hand.rotation.set(lerp(0.2, 0, beat), 0, 0);
      },
      camera: follow([
        [0, { target: [0, 0.3, 0], azimuth: 20, elevation: 38, width: 4.9, height: 3.1 }],
        [from + 0.6, { target: [-0.1, 0.35, 0], azimuth: -8, elevation: 38, width: 4, height: 2.6 }],
        [end, { target: [0.35, 0.25, 0], azimuth: -20, elevation: 46, width: 3.5, height: 2.3 }],
      ]),
      mood: () => room(ROOM[script.room ?? "sky"]),
      locate: (_id, out) => void out.set(0.75, BOARD + 0.2, 0.3),
    };
  };
