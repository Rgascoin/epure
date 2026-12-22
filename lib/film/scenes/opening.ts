import { CylinderGeometry, Group } from "three";
import { Swarm, tilt } from "../fx";
import { seeded } from "../math";
import { BOARD, board, bowl, dish, linen } from "../props/cookware";
import {
  butter,
  cheeseHalf,
  garlicBulb,
  lardonGeometry,
  lardonMaterial,
  onion,
  pastille,
  potato,
} from "../props/ingredients";
import { CHEESE } from "../props/reblochon";
import { bottle } from "../props/tools";
import type { SceneBuilder } from "../types";
import { ROOM, follow, room } from "./common";
import { Vector3 } from "three";

/** Everything the recipe asks for, on the table, with its quantities. */
export const tartifletteTable = (): SceneBuilder => (kit, marks) => {
  const group = new Group();
  const end = marks[marks.length - 1];
  const rand = seeded(5);
  const put = (o: Group | ReturnType<typeof potato>, x: number, y: number, z: number, turn: number, at: number) => {
    o.position.set(x, y, z);
    o.rotation.y = turn;
    kit.cast(o, group, at);
  };

  const cloth = linen(kit, 3.4, 2.5);
  put(cloth as never, 1.35, 0, 0.55, 0.22, 0.1);
  const plat = dish(kit);
  put(plat, 0.1, 0, -2.1, 0.06, 0.15);

  // 1.5 kg of potatoes, on the board.
  put(board(kit, 1.5, 0.95) as never, -2.05, 0, 0.45, 0.16, 0.2);
  const heap: Array<[number, number, number, number]> = [
    [-2.75, 0.32, 0.55, 0.5],
    [-2.2, 0.32, 0.95, -0.2],
    [-1.6, 0.32, 0.35, 0.9],
    [-2.25, 0.32, 0.12, 0.1],
    [-1.35, 0.32, 0.92, -0.6],
    [-2.05, 0.8, 0.5, 0.4],
    [-2.6, 0.32, -0.12, -0.3],
  ];
  heap.forEach(([x, y, z, a], i) => {
    const p = potato(kit, i + 2, 0.92 + rand() * 0.12, 0.33 + rand() * 0.03);
    p.rotation.z = (rand() - 0.5) * 0.2;
    put(p, x, BOARD + y, z, a, 0.35 + i * 0.06);
  });

  // The reblochon, whole, on its paper.
  const cheese = new Group();
  const top = cheeseHalf(kit, 1);
  const bottom = cheeseHalf(kit, 5);
  bottom.rotation.z = Math.PI;
  top.add(pastille(kit));
  cheese.add(top, bottom);
  cheese.children.forEach((c) => (c.position.y = CHEESE.h / 2 + 0.07));
  const tray = kit.mesh(new CylinderGeometry(0.86, 0.86, 0.06, 56), kit.wood("walnut"), cheese);
  tray.position.y = 0.05;
  cheese.scale.setScalar(1.12);
  put(cheese, 1.05, 0.02, 0.75, 0.3, 0.5);

  // Lardons in their bowl.
  const cup = new Group();
  cup.add(bowl(kit, 0.62, 0.42, "#5f7f86"));
  const bits = Array.from({ length: 34 }, (_, i) => {
    const [a, d] = [rand() * 6.28, Math.sqrt(rand()) * (0.3 + 0.008 * i)];
    return {
      shape: i % 3,
      at: new Vector3(Math.cos(a) * d, 0.18 + i * 0.0085, Math.sin(a) * d),
      turn: tilt(rand, 0.5),
      size: 0.8,
      t0: 0,
      from: 0,
      luck: rand(),
    };
  });
  new Swarm(kit, cup, [1, 2, 3].map(lardonGeometry), lardonMaterial(kit), bits).draw(() => {});
  put(cup, 2.55, 0.03, 0.05, 0, 0.62);

  put(onion(kit, 0.42), 2.35, 0.03, 1.25, 0.4, 0.7);
  put(onion(kit, 0.38), 3.1, 0, 0.95, 1.4, 0.76);
  const flask = bottle(kit);
  put(flask, -3.35, 2.95, -0.95, 0.12, 0.45);
  put(garlicBulb(kit), -0.35, 0, 1.0, 0, 0.84);
  const slab = new Group();
  slab.add(bowl(kit, 0.42, 0.07, "#f3ead9"));
  const b = butter(kit, 0.36, 0.17, 0.24);
  b.position.y = 0.17;
  b.rotation.y = 0.5;
  slab.add(b);
  put(slab, -0.25, 0, 0.2, 0, 0.9);

  return {
    group,
    update() {},
    camera: follow([
      [0, { target: [-0.05, 1.5, -0.7], azimuth: -20, elevation: 38, width: 8.8, height: 6.7 }],
      [end, { target: [0, 1.4, -0.7], azimuth: 5, elevation: 42, width: 8, height: 6.3 }],
    ]),
    mood: () => room(ROOM.cream),
    locate(id, out) {
      const at: Record<string, [number, number, number]> = {
        pommes: [-2.6, 0.75, 0.55],
        reblochon: [1.1, 0.5, 1.2],
        lardons: [2.7, 0.55, -0.1],
        oignons: [3.15, 0.6, 1],
        vin: [-3.2, 1.6, -0.75],
        ail: [-0.35, 0.35, 1.05],
      };
      out.set(...(at[id] ?? [0, 0, 0]));
    },
  };
};
