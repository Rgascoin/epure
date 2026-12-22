import { Group, Vector3 } from "three";
import { tin } from "../props/cake";
import { dish, linen } from "../props/cookware";
import { whole } from "../props/wholes";
import { type TableScene, layoutOf } from "../script";
import type { SceneBuilder } from "../types";
import { ROOM, follow, room } from "./common";

/** Everything the recipe asks for, set out on the table: tall things and the dish behind, the rest in front. */
export const table =
  (script: TableScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const spots = new Map<string, Vector3>();
    const things = layoutOf(script).map((item, i) => ({ item, i, ...whole(kit, item.food, item.n, i + 1) }));

    const cloth = linen(kit, 3.4, 2.5);
    cloth.position.set(1.35, 0, 0.55);
    cloth.rotation.y = 0.22;
    kit.cast(cloth, group, 0.1);
    if (script.dish) {
      const vessel = script.dish === "moule" ? tin(kit) : dish(kit);
      vessel.position.set(0.1, 0, -2.1);
      vessel.rotation.y = 0.06;
      kit.cast(vessel, group, 0.15);
    }

    for (const { item, i, object, tip } of things) {
      const [x, z, turn = 0] = item.at;
      const holder = new Group();
      holder.add(object);
      holder.scale.setScalar(item.size ?? 1);
      holder.position.set(x, 0.02, z);
      holder.rotation.y = turn;
      kit.cast(holder, group, 0.3 + i * 0.1);
      spots.set(
        item.food,
        new Vector3(...tip)
          .multiplyScalar(item.size ?? 1)
          .applyAxisAngle(new Vector3(0, 1, 0), turn)
          .add(holder.position),
      );
    }
    // Without a dish nor a bottle behind, the camera comes closer.
    const near = !script.dish && things.every((t) => t.item.at[1] > -1.2);
    const reach = Math.max(near ? 5 : 6.6, ...things.map((t) => (Math.abs(t.item.at[0]) + t.w / 2) * 2 + 0.6));

    return {
      group,
      update() {},
      camera: follow([
        [
          0,
          {
            target: [-0.05, near ? 0.85 : 1.5, -0.7],
            azimuth: -20,
            elevation: 38,
            width: reach + 1,
            height: near ? 5 : 6.7,
          },
        ],
        [
          end,
          {
            target: [0, near ? 0.75 : 1.4, -0.7],
            azimuth: 5,
            elevation: 42,
            width: reach + 0.2,
            height: near ? 4.6 : 6.3,
          },
        ],
      ]),
      mood: () => room(ROOM[script.room ?? "cream"]),
      locate: (id, out) => void out.copy(spots.get(id) ?? out.set(0, 0, 0)),
    };
  };
