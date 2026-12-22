import { Group, Vector3 } from "three";
import { food } from "../foods";
import { cookTint, pieceGeometry, pieceMaterial } from "../props/pieces";
import { type Bit, Swarm, dropBit, grains, steam, stream, tilt } from "../fx";
import { grid } from "../geometry";
import { TAU, clamp, easeIn, easeInOut, easeOut, hold, lerp, phase, seeded, smooth, span } from "../math";
import { tart } from "../props/tart";
import { TIN, rising, tin, wedge } from "../props/cake";
import { LOAF, icing, lining, loafPiece, loafTin, risingLoaf } from "../props/loaf";
import { rack } from "../props/cookware";
import { knife } from "../props/tools";
import { BOARD, board, bowl, linen } from "../props/cookware";
import { jug } from "../props/tools";
import { type DishScene, type ServeScene, piecesOf } from "../script";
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
    const loaf = script.contents.cover === "cake";
    mould.add(loaf ? loafTin(kit) : tin(kit));
    kit.cast(mould, group, 0.12);
    const batter = loaf ? risingLoaf(kit, mould, colour, script.contents) : rising(kit, mould, colour, script.contents);
    const { flat } = script.contents;
    const paper = loaf && !flat ? lining(kit, mould) : null;
    // A terrine: handfuls fall in, and sink in what is there already.
    const rand = seeded(6);
    const packed = flat
      ? (script.contents.under ?? []).map((p, j) => {
          const { food: name, n } = piecesOf(p);
          const f = food(name);
          return {
            tint: cookTint(f),
            swarm: new Swarm(
              kit,
              mould,
              [1, 2, 3, 4].map((k) => pieceGeometry(name, k)),
              pieceMaterial(kit, name),
              Array.from({ length: n }, (_, i): Bit => ({
                shape: i % 4,
                at: new Vector3((rand() - 0.5) * 1.9, 0.13 + (0.3 * i) / n, (rand() - 0.5) * 0.62),
                turn: tilt(rand, 0.5),
                size: (f.size ?? 1) * 0.9,
                t0: 1 + j * 0.4 + ((end - 3) * i) / n,
                from: 1.8,
                luck: rand(),
              })),
            ),
          };
        })
      : null;
    if (script.empty)
      return {
        group,
        update(t) {
          batter(0, 0, 0);
          paper?.(phase(t, 1, 2.7), t > 0.55);
        },
        camera: follow([
          [0, { target: [0, 0.7, 0], azimuth: -24, elevation: 32, width: 4.4, height: 3.2 }],
          [end, { target: [0, 0.4, 0], azimuth: 0, elevation: 40, width: 3.9, height: 2.7 }],
        ]),
        mood: () => room(ROOM[script.room ?? "rose"]),
        locate: (_id, out) => void out.set(0.6, LOAF.h + 0.2, LOAF.hd + 0.1),
      };
    const holder = new Group();
    holder.add(jug(kit, colour));
    if (!packed) kit.cast(holder, group, 0.75, end - 1.35);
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
        batter(full, 0, 0, packed ? 0 : t);
        for (const { tint, swarm } of packed ?? [])
          swarm.draw((bit, look) => {
            dropBit(bit, look, t);
            tint(look.c, 0, bit.luck);
          });
        paper?.(1);
        const tip = hold(t, a - 0.5, a, b, b + 0.4);
        const around = t * 1.5;
        holder.position.set(
          -0.55 + 0.22 * Math.cos(around) - 0.25 * (1 - tip),
          1.75 + 0.4 * (1 - tip),
          0.18 * Math.sin(around),
        );
        holder.rotation.z = lerp(0, -1.05, tip);
        mouth.set(holder.position.x + 0.02, holder.position.y - 0.02, holder.position.z);
        thread(
          t,
          mouth,
          new Vector3(0.3, 0, 0),
          0.12 + 0.28 * full,
          packed ? 0 : span(t, a - 0.05, a + 0.25),
          packed ? 0 : span(t, b, b + 0.22),
        );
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
    if (script.contents.cover === "cake") return serveLoaf(script)(kit, marks);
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
    const pie = script.contents.tart;
    const part = (a: number, b: number) => {
      if (!pie) return wedge(kit, a, b, colour, script.contents);
      const g = new Group();
      tart(kit, g, pie, [a, b]).draw({
        bake: script.contents.before ?? 1,
        set: script.contents.before ?? 1,
        torch: 0.85,
      });
      return { group: g, dust: () => {} };
    };
    const rest = part(from + wide, from + TAU);
    const slice = part(from, from + wide);
    // Whole until the server reaches it: no line where it will be cut.
    const whole = part(0, TAU);
    cake.add(whole.group, rest.group, slice.group);
    const { dusted } = script.contents;
    // Seen through a sieve held above: the sugar snows, and the crust turns white.
    const snow = dusted
      ? grains(
          kit,
          group,
          kit.mat("icing sugar", () => ({ color: "#fffdf8", roughness: 1 })),
          420,
          {
            from: new Vector3(0, 1.75, 0),
            spread: TIN.r * 0.93,
            floor: 0.45,
            t0: table + 0.1,
            t1: table + 1.5,
            size: 0.011,
          },
        )
      : null;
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
    kit.cast(server, group, table + (script.contents.dusted ? 2 : 0.2));

    const cut = table + (dusted ? 1.9 : 0);
    const [dig, up, over, down] = [cut + 0.5, cut + 1.2, cut + 2.3, cut + 3.4];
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
        if (snow) {
          snow(t);
          const k = smooth(span(t, table + 0.4, table + 1.9));
          for (const part of [whole, rest, slice]) part.dust(k);
        }
        slice.group.position.set(
          lerp(Math.cos(middle) * pull, goal.x, across),
          lerp(0.75 * rise, goal.y - home.y, lower),
          lerp(-Math.sin(middle) * pull, goal.z, across),
        );
        whole.group.visible = t < up;
        rest.group.visible = slice.group.visible = t >= up;
        const enter = easeOut(span(t, dig, up - 0.05));
        const leave = smooth(span(t, down + 0.1, down + 0.8));
        const gap = (1 - enter) * 1.5 + leave * 1.6;
        server.position.set(
          slice.group.position.x + Math.cos(middle) * gap,
          cake.position.y + slice.group.position.y + 0.005 + (1 - enter) * 0.05 + leave * 0.3,
          slice.group.position.z - Math.sin(middle) * gap,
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

/** The loaf cools on its rack, then goes to the board, where the knife takes three slices. */
const serveLoaf =
  (script: ServeScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const table = marks.length > 2 ? marks[1] : 0.4;
    const end = marks[marks.length - 1];
    const colour = script.contents.colour ?? BATTER;
    const cloth = linen(kit, 4.8, 3.2);
    cloth.rotation.y = 0.14;
    kit.cast(cloth, group, 0);
    const grille = rack(kit);
    kit.cast(grille, group, 0.05, table - 0.45);
    const plank = board(kit, 2.3, 1.15);
    kit.cast(plank, group, table - 0.1);

    // From the right-hand end: the heel, then three slices.
    const cuts = [0.72, 0.56, 0.4, 0.24];
    const loaf = new Group();
    loaf.rotation.y = 0.22;
    const whole = loafPiece(kit, -1, 1, colour, script.contents);
    const rest = loafPiece(kit, -1, cuts[3], colour, script.contents);
    const { iced } = script.contents;
    const glaze = iced ? icing(kit, whole, -1, 1, iced) : null;
    if (iced) icing(kit, rest, -1, cuts[3], iced)(1);
    const slices = cuts.map((c, i) => {
      const x = c * LOAF.hw;
      // Each one tips over on its lower right edge.
      const x1 = (i === 0 ? 1 : cuts[i - 1]) * LOAF.hw;
      const hinge = new Group();
      const piece = loafPiece(kit, c, i === 0 ? 1 : cuts[i - 1], colour, script.contents);
      if (iced) icing(kit, piece, c, i === 0 ? 1 : cuts[i - 1], iced)(1);
      hinge.position.x = x1;
      piece.position.x = -x1;
      hinge.add(piece);
      loaf.add(hinge);
      return { hinge, x, x1 };
    });
    loaf.add(whole, rest);
    kit.cast(loaf, group, 0.12);
    const blade = new Group();
    const chef = knife(kit, 2.2);
    chef.rotation.y = -Math.PI / 2;
    blade.add(chef);
    blade.rotation.y = 0.22;
    const from = table + (iced ? 3.6 : 0.75);
    const pot = new Group();
    pot.add(jug(kit, iced ?? "#ffffff"));
    if (iced) kit.cast(pot, group, table, table + 2.9);
    const ribbon = stream(
      kit,
      group,
      kit.food("thread of icing", { color: iced ?? "#ffffff", rough: 0.25, wet: 0.7, relief: 0 }),
    );
    const lip = new Vector3();
    const each = Math.min(1.15, (end - 1.6 - from) / cuts.length);
    const holder = new Group();
    holder.add(blade);
    kit.cast(holder, group, from - 0.55, from + each * cuts.length + 0.25);
    const warm = steam(kit, group, [0, 0.85, 0], 2.6, 2, 3);
    return {
      group,
      update(t) {
        const down = smooth(span(t, table - 0.4, table + 0.15));
        loaf.position.y = lerp(0.29, BOARD, down) + 0.35 * Math.sin(Math.PI * down);
        loaf.position.x = -0.35 * down;
        if (glaze) {
          const k = span(t, table + 0.9, table + 2.9);
          glaze(k);
          const tip = hold(t, table + 0.3, table + 0.8, table + 2.3, table + 2.7);
          const along = lerp(-1.1, 1, span(t, table + 0.8, table + 2.4));
          pot.position.set(loaf.position.x + along - 0.35, 1.95 + 0.4 * (1 - tip), -0.22 * along);
          pot.rotation.z = lerp(0, -1.02, tip);
          lip.set(pot.position.x + 0.02, pot.position.y - 0.02, pot.position.z);
          ribbon(
            t,
            lip,
            new Vector3(lip.x + 0.3, 0, lip.z),
            BOARD + 0.72,
            span(t, table + 0.75, table + 1),
            span(t, table + 2.3, table + 2.5),
          );
        }
        whole.visible = t < from + each * 0.5;
        rest.visible = !whole.visible;
        slices.forEach(({ hinge, x1 }, i) => {
          hinge.visible = !whole.visible;
          const k = easeIn(span(t, from + each * (i + 0.55), from + each * (i + 0.95)));
          hinge.rotation.z = -k * (Math.PI / 2 - 0.16 - 0.1 * i);
          // They lie on one another, like tiles.
          hinge.position.x = x1 + k * (0.3 - i * 0.09);
          hinge.position.y = k * 0.03 * i;
        });
        const f = clamp((t - from) / each, 0, cuts.length - 0.001);
        const i = Math.floor(f);
        const w = f - i;
        const next = Math.min(cuts.length - 1, i + 1);
        const x = lerp(slices[i].x, slices[next].x, smooth(clamp((w - 0.68) / 0.32)));
        const cut = t < from ? 0 : smooth(clamp(w / 0.5)) * (1 - smooth(clamp((w - 0.55) / 0.2)));
        const saw = 0.14 * Math.sin(w * 26) * cut;
        blade.position.set(
          loaf.position.x + x * Math.cos(0.22) + saw * Math.sin(0.22),
          BOARD + 0.02 + (1 - cut) * 1.05,
          -x * Math.sin(0.22) + 0.15 + saw * Math.cos(0.22),
        );
        warm(t, 0.6 * smooth(span(t, 0.4, 1.2)) * (1 - span(t, 1.5, table + 0.5)));
      },
      camera: follow([
        [0, { target: [0, 0.55, 0], azimuth: -26, elevation: 26, width: 4.6, height: 3 }],
        [Math.max(0.6, table), { target: [0, 0.5, 0], azimuth: -4, elevation: 30, width: 4.5, height: 3 }],
        [from + each * 2, { target: [0.4, 0.5, 0], azimuth: 22, elevation: 30, width: 4.6, height: 2.9 }],
        [end, { target: [0.35, 0.45, 0], azimuth: 30, elevation: 32, width: 4.4, height: 2.8 }],
      ]),
      mood: () => room(ROOM[script.room ?? "sage"]),
      locate: (_id, out) => void out.set(0.5, 0.9, 0.3),
    };
  };
