import { Group, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from "three";
import { fbm, lerp, seeded, smooth, span, phase, TAU } from "../math";
import { grid } from "../geometry";
import { BOARD, DISH, board, bowl, dish, tin } from "../props/cookware";
import { FRIDGE, fridge as cabinet } from "../props/fridge";
import { BLOCK, HALVES, crust, salmonPiece, sandwich, wrap } from "../props/salmon";
import { jar, paperSheet, rose, roseMaterial, rows, tray, truffle, truffleMaterial } from "../props/tray";
import { batch } from "../props/batch";
import { tart, tartTin } from "../props/tart";
import { loafTin, risingLoaf } from "../props/loaf";
import { meltingCheese } from "../props/melt";
import type { Kit } from "../kit";
import type { FridgeScene } from "../script";
import type { SceneBuilder } from "../types";
import { mixMood } from "../stage";
import { ROOM, filling, follow, room } from "./common";
import { dill } from "./salmon";

/** What waits on the shelf, and its height. */
function kept(kit: Kit, script: FridgeScene): { object: Group; height: number; width: number } {
  const g = new Group();
  const colour = script.colour ?? "#fdf4e0";
  switch (script.holds) {
    case "contenu": {
      const c = script.what!;
      if (c.tart) {
        if ((c.tart.kind ?? "moule") === "moule" || c.tart.tin) g.add(tartTin(kit, c.tart));
        tart(kit, g, c.tart).draw({ bake: c.before ?? 0, set: c.before ?? 0 });
        return { object: g, height: 0.5, width: 3.1 };
      }
      if (c.batch) {
        batch(kit, g, c.batch).draw({ bake: c.before ?? 0 });
        g.scale.setScalar(0.94);
        return { object: g, height: 0.5, width: 4 };
      }
      if (c.cover === "cake") {
        g.add(loafTin(kit));
        risingLoaf(kit, g, c.colour ?? colour, c)(1, c.before ?? 0, c.before ?? 0);
        return { object: g, height: 0.7, width: 3 };
      }
      g.add(dish(kit));
      filling(kit, g, c)(9);
      if (c.cover !== "nu") meltingCheese(kit, g, c)(0, 0);
      return { object: g, height: 0.6, width: 3.6 };
    }
    case "bocal":
      g.add(jar(kit, colour));
      g.scale.setScalar(1.25);
      return { object: g, height: 1.4, width: 2.4 };
    case "roses":
    case "truffes": {
      g.add(tray(kit));
      paperSheet(kit, g)(1);
      const isRose = script.holds === "roses";
      const rand = seeded(4);
      rows(isRose ? 5 : 6, 4).forEach(([x, z], i) => {
        const m = kit.mesh(
          isRose ? rose((i % 4) + 1) : truffle((i % 4) + 1, 0, false),
          isRose ? roseMaterial(kit) : truffleMaterial(kit, false),
          g,
        );
        m.position.set(x, isRose ? 0.07 : 0.2, z);
        m.rotation.y = rand() * TAU;
      });
      g.scale.setScalar(0.96);
      return { object: g, height: 0.5, width: 4 };
    }
    case "saumon": {
      g.add(tray(kit));
      const fillet = new Group();
      salmonPiece(kit, fillet, { from: () => HALVES.head, to: () => 0.9 });
      fillet.position.x = -0.2;
      const pack = new Group();
      pack.add(fillet);
      pack.position.y = 0.06;
      wrap(kit, pack, 1.85, 0.62, 0.47)(1);
      g.add(pack);
      return { object: g, height: 0.7, width: 4.2 };
    }
    case "saumon pressé": {
      g.add(dish(kit, "#5f7f86"));
      const pack = new Group();
      pack.position.y = DISH.floor;
      const pair = sandwich(kit, pack);
      // Salted and covered with dill, as it was closed.
      crust(kit, pair.low, HALVES.head, HALVES.cut)(() => 1.05);
      crust(kit, pair.high, HALVES.cut, HALVES.tail)(() => 0.75);
      dill(kit, pair.low, HALVES.head, HALVES.cut, 90, -9, -8)(0);
      pair.close(1);
      wrap(kit, pack, BLOCK.hw, BLOCK.hd, BLOCK.h)(1);
      g.add(pack);
      const plank = board(kit, 1.05, 0.6);
      plank.position.y = DISH.floor + BLOCK.h + 0.03;
      g.add(plank);
      // One kilo: two tins.
      for (const x of [-0.42, 0.42]) {
        const can = tin(kit);
        can.position.set(x, DISH.floor + BLOCK.h + 0.03 + BOARD, 0);
        // Their weight is written on the side that faces us.
        can.rotation.y = -Math.PI / 2 - x * 0.4;
        g.add(can);
      }
      return { object: g, height: 1.9, width: 3.6 };
    }
    default: {
      g.add(bowl(kit, 1.4, 0.95, "#5f7f86"));
      // Smooth and dull: it has set, with the wave the spatula left.
      kit.mesh(
        grid(
          30,
          80,
          (u, v) => {
            const [r, a] = [u * 1.09, v * TAU];
            const [x, z] = [Math.cos(a) * r, -Math.sin(a) * r];
            return [x, 0.5 + 0.03 * Math.sin(r * 15 - a) * (1 - u) + 0.02 * (fbm(x * 4, z * 4) - 0.5), z];
          },
          { wrap: true, flat: true },
        ),
        kit.food(`set ${colour}`, { color: colour, rough: 0.5, wet: 0.3, relief: 0.2, cells: 8 }),
        g,
      );
      return { object: g, height: 1, width: 3 };
    }
  }
}

/** Hoar frost, in the corners and along the shelves. */
function frost(kit: Kit, parent: Group) {
  const rand = seeded(23);
  const n = 900;
  const ice = kit.mat("frost", () => ({ color: "#f7fcff", roughness: 0.55, clearcoat: 0.5, flatShading: true }));
  const mesh = kit.instances(new IcosahedronGeometry(1, 0), ice, n, parent);
  const [m, p, q, s] = [new Matrix4(), new Vector3(), new Quaternion(), new Vector3()];
  const { w, h, d, floor, shelf } = FRIDGE;
  for (let i = 0; i < n; i++) {
    const near = Math.pow(rand(), 2.2);
    const back = -d / 2 + 0.1;
    const along = (rand() - 0.5) * w;
    const where = i % 5;
    if (where === 0) p.set(along, floor + h - 0.05 - near * 0.5, back);
    else if (where === 1) p.set(along, shelf + near * 0.45, back);
    else if (where === 2)
      p.set((rand() < 0.5 ? -1 : 1) * (w / 2 - 0.03), shelf + rand() * (h - 0.8), back + near * 0.9);
    else if (where === 3) p.set((rand() < 0.5 ? -1 : 1) * (w / 2 - near * 0.4), shelf + rand() * (h - 0.8), back);
    else p.set((rand() < 0.5 ? -1 : 1) * (w / 2 - near * 0.5), shelf + 0.01, back + rand() * (d - 0.5));
    q.set(rand() - 0.5, rand() - 0.5, rand() - 0.5, rand()).normalize();
    const size = (0.02 + 0.07 * rand() * rand()) * (1.2 - near * 0.7);
    mesh.setMatrixAt(i, m.compose(p, q, s.set(size, size * (0.5 + rand() * 0.7), size)));
  }
  mesh.instanceMatrix.needsUpdate = true;
}

/** It goes on the shelf, the door comes to, and the hours go by. */
export const fridge =
  (script: FridgeScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const box = cabinet(kit, script.freezer ? "#c9d3da" : undefined);
    kit.cast(box.group, group, 0);
    if (script.freezer) frost(kit, box.group);
    const { object, height, width } = kept(kit, script);
    const thing = new Group();
    thing.add(object);
    kit.cast(thing, group, 0.35);
    const lit = {
      backdrop: ROOM.sky,
      floor: ROOM.sky,
      soft: 0.68,
      key: 0.55,
      from: [-3, 6, 9] as [number, number, number],
      lamp: { at: [0, 3, -0.4] as [number, number, number], colour: script.freezer ? "#cfe6ff" : "#eaf6ff", power: 7 },
    };
    const y = FRIDGE.shelf + height / 2;
    return {
      group,
      update(t) {
        box.open(1);
        const k = phase(t, 0.7, 1.8);
        thing.position.set(0, FRIDGE.shelf - 0.01 + 0.14 * (1 - smooth(span(k, 0.75, 1))), lerp(4.2, 0.15, k));
      },
      camera: follow([
        [0, { target: [0.2, 1.8, 0.6], azimuth: -24, elevation: 15, width: 8.6, height: 5.4 }],
        [1.7, { target: [0, y + 0.25, 0.2], azimuth: -12, elevation: 17, width: 5.8, height: 3.8 }],
        [end, { target: [0, y + 0.05, 0.1], azimuth: 4, elevation: 22, width: width * 1.16, height: height + 1.5 }],
      ]),
      mood: (t) =>
        mixMood(
          room(ROOM[script.room ?? "sky"], { from: [-3, 6, 9], lamp: { ...lit.lamp, power: 3 } }),
          lit,
          smooth(span(t, 0.8, 2)),
        ),
      locate: (_id, out) => void out.set(0.4, FRIDGE.shelf + height * 0.8, 0.6),
    };
  };
