import { Group, Vector3 } from "three";
import { steam, stream } from "../fx";
import { grid } from "../geometry";
import { TAU, clamp, easeInOut, easeOut, hold, lerp, smooth, span } from "../math";
import { TIN, rising, tin, wedge } from "../props/cake";
import { bowl, linen } from "../props/cookware";
import { jug } from "../props/tools";
import type { DishScene, ServeScene } from "../script";
import type { SceneBuilder } from "../types";
import { ROOM, follow, room } from "./common";

const BATTER = "#f7e3a6";

/** The batter goes into its tin and levels out. */
export const fillTin =
  (script: DishScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const colour = script.contents.colour ?? BATTER;
    const cloth = linen(kit, 3.4, 2.5);
    cloth.rotation.y = -0.25;
    kit.cast(cloth, group, 0);
    const mould = new Group();
    mould.position.y = 0.05;
    mould.add(tin(kit));
    kit.cast(mould, group, 0.12);
    const batter = rising(kit, mould, colour);
    const holder = new Group();
    holder.add(jug(kit, colour));
    kit.cast(holder, group, 0.75, end - 1.35);
    const thread = stream(
      kit,
      group,
      kit.food("thread of batter", { color: colour, rough: 0.25, wet: 0.7, relief: 0 }),
    );
    const mouth = new Vector3();
    const [a, b] = [1.6, end - 1.9];
    return {
      group,
      update(t) {
        const full = smooth(span(t, a + 0.2, b + 0.1));
        batter(full, 0, 0, t);
        const tip = hold(t, a - 0.5, a, b, b + 0.4);
        const around = t * 1.5;
        holder.position.set(
          -0.55 + 0.22 * Math.cos(around) - 0.25 * (1 - tip),
          1.75 + 0.4 * (1 - tip),
          0.18 * Math.sin(around),
        );
        holder.rotation.z = lerp(0, -1.05, tip);
        mouth.set(holder.position.x + 0.02, holder.position.y - 0.02, holder.position.z);
        thread(t, mouth, new Vector3(0.3, 0, 0), 0.12 + 0.28 * full, span(t, a - 0.05, a + 0.25), span(t, b, b + 0.22));
      },
      camera: follow([
        [0, { target: [0, 0.5, 0], azimuth: -22, elevation: 34, width: 4.2, height: 3 }],
        [a, { target: [-0.15, 0.85, 0], azimuth: -8, elevation: 32, width: 4.1, height: 3.1 }],
        [b, { target: [-0.1, 0.7, 0], azimuth: 4, elevation: 38, width: 3.7, height: 2.7 }],
        [end, { target: [0, 0.4, 0], azimuth: 14, elevation: 46, width: 3.2, height: 2.4 }],
      ]),
      mood: () => room(ROOM[script.room ?? "rose"]),
      locate(_id, out) {
        out.set(0.7, 0.45, 0.55);
      },
    };
  };

/** Turned out, cut, and a slice goes to the plate. */
export const serveCake =
  (script: ServeScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const table = marks.length > 2 ? marks[1] : 0.5;
    const end = marks[marks.length - 1];
    const colour = script.contents.colour ?? BATTER;
    const cloth = linen(kit, 4.6, 3.2);
    cloth.rotation.y = 0.14;
    kit.cast(cloth, group, 0);
    const stand = new Group();
    stand.add(bowl(kit, 1.5, 0.1, "#f3ead9", "#f8f1e4"));
    kit.cast(stand, group, 0.08);
    const [from, wide] = [-0.95, 0.72];
    const cake = new Group();
    cake.position.y = 0.1;
    const rest = wedge(kit, from + wide, from + TAU, colour);
    const slice = wedge(kit, from, from + wide, colour);
    // Whole until the server reaches it: no line where it will be cut.
    const whole = wedge(kit, 0, TAU, colour);
    cake.add(whole, rest, slice);
    kit.cast(cake, group, 0.15);
    const plate = new Group();
    plate.position.set(2.95, 0, 0.95);
    plate.add(bowl(kit, 0.98, 0.12, "#f3ead9", "#f8f1e4"));
    kit.cast(plate, group, Math.max(0.3, table - 0.4));

    // Cake slice: a thin triangle of steel under the wedge, and its handle.
    const server = new Group();
    const blade = kit.mesh(
      grid(16, 12, (u, v) => {
        const w = (v - 0.5) * 2 * (0.06 + 0.3 * u);
        return [u * 1.02 + 0.06, -0.012 + 0.006 * Math.cos(v * Math.PI * 2), w];
      }),
      kit.steel(),
      server,
    );
    blade.castShadow = true;
    kit.mesh(
      grid(
        24,
        12,
        (u, v) => {
          const w = v * TAU;
          const r = 0.05 + 0.02 * u;
          return [1.05 + u * 1.35, 0.02 + 0.42 * Math.pow(u, 0.8) + Math.sin(w) * r * 0.6, Math.cos(w) * r];
        },
        { wrap: true },
      ),
      kit.wood("walnut"),
      server,
    );
    const middle = from + wide / 2;
    server.rotation.y = middle;
    kit.cast(server, group, table + 0.2);

    const [dig, up, over, down] = [table + 0.5, table + 1.2, table + 2.3, table + 3.4];
    const home = new Vector3(0, 0.1, 0);
    // On the plate, the slice lies with its middle on the middle of the plate.
    const centre = new Vector3(Math.cos(middle) * TIN.r * 0.62, 0, -Math.sin(middle) * TIN.r * 0.62);
    const goal = new Vector3(2.95 - centre.x, 0.06, 0.95 - centre.z);
    const warm = steam(kit, group, [0, 0.55, 0], 2.2, 2, 2);
    return {
      group,
      update(t) {
        const rise = smooth(span(t, up, over));
        const across = easeInOut(span(t, over - 0.3, down - 0.15));
        const lower = smooth(span(t, down - 0.45, down));
        const pull = smooth(span(t, up, up + 0.8)) * 0.5;
        slice.position.set(
          lerp(Math.cos(middle) * pull, goal.x, across),
          lerp(0.75 * rise, goal.y - home.y, lower),
          lerp(-Math.sin(middle) * pull, goal.z, across),
        );
        whole.visible = t < up;
        rest.visible = slice.visible = t >= up;
        const enter = easeOut(span(t, dig, up - 0.05));
        const leave = smooth(span(t, down + 0.1, down + 0.8));
        const gap = (1 - enter) * 1.5 + leave * 1.6;
        server.position.set(
          slice.position.x + Math.cos(middle) * gap,
          cake.position.y + slice.position.y + 0.005 + (1 - enter) * 0.05 + leave * 0.3,
          slice.position.z - Math.sin(middle) * gap,
        );
        server.visible = leave < 0.99;
        warm(t, lerp(0.7, 0.2, clamp(t / Math.max(1, table + 2))) * smooth(span(t, 0.4, 1.2)));
      },
      camera: follow([
        [0, { target: [0, 0.4, 0], azimuth: -24, elevation: 32, width: 4.4, height: 3 }],
        [Math.max(0.6, table), { target: [0.2, 0.4, 0], azimuth: -12, elevation: 34, width: 4.1, height: 2.8 }],
        [over, { target: [0.8, 0.65, 0.3], azimuth: 2, elevation: 24, width: 4, height: 2.8 }],
        [down + 0.2, { target: [1.5, 0.4, 0.4], azimuth: 4, elevation: 32, width: 5.4, height: 3.3 }],
        [end, { target: [1, 0.4, 0.2], azimuth: -6, elevation: 37, width: 6.3, height: 3.8 }],
      ]),
      mood: () => room(ROOM[script.room ?? "sage"]),
      locate(_id, out) {
        out.set(0.4, 0.6, 0.4);
      },
    };
  };
