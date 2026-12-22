import { Group, Vector3 } from "three";
import { type Bit, Swarm, dropBit, steam, stream, tilt } from "../fx";
import { grid } from "../geometry";
import type { Kit } from "../kit";
import { TAU, hold, lerp, scatter, seeded, smooth, span } from "../math";
import { linen, rack } from "../props/cookware";
import { pieceGeometry, pieceMaterial } from "../props/pieces";
import { TART, during, heightOf, tart, tartTin } from "../props/tart";
import { brush, torch } from "../props/hands";
import { jug, knife, spatula } from "../props/tools";
import type { TartAct, TartLook, TartScene } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

/** Baking paper and dried beans, on the raw dough: `k` 0 to 1 brings them, then takes them away. */
export function weights(kit: Kit, parent: Group, h: number) {
  const g = new Group();
  parent.add(g);
  const r = TART.r - 0.09;
  kit.mesh(
    grid(
      18,
      90,
      (u, v) => {
        const a = v * TAU;
        const d = u < 0.7 ? (u / 0.7) * r : r + ((u - 0.7) / 0.3) * 0.1;
        const y =
          u < 0.7
            ? TART.floor + 0.02
            : TART.floor + 0.02 + ((u - 0.7) / 0.3) * (h + 0.12) * (1 + 0.18 * Math.sin(a * 9));
        return [Math.cos(a) * d, y, -Math.sin(a) * d];
      },
      { wrap: true },
    ),
    kit.mat("baking paper", () => ({ color: "#efe3c8", roughness: 0.8, side: 2 })),
    g,
  );
  const rand = seeded(12);
  const bits: Bit[] = scatter(150, r - 0.1, rand).map(([x, z], i) => ({
    shape: i % 4,
    at: new Vector3(x, TART.floor + 0.08 + 0.09 * rand(), z),
    turn: tilt(rand, 1),
    size: 1.15,
    t0: i / 150,
    from: 1.6,
    luck: rand(),
  }));
  const beans = new Swarm(
    kit,
    g,
    [1, 2, 3, 4].map((k) => pieceGeometry("haricots blancs", k)),
    pieceMaterial(kit, "haricots blancs"),
    bits,
  );
  return (paper: number, k: number) => {
    g.visible = paper > 0.01;
    g.position.y = 0.9 * (1 - paper);
    g.scale.setScalar(0.6 + 0.4 * paper);
    beans.draw((bit, look) => dropBit(bit, look, k >= 1 ? 9 : k * 1.9));
  };
}

/** What is set down on a crust, or poured in it, act after act. */
export const tartSet =
  (script: TartScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const look: TartLook = script.tart;
    const end = marks[marks.length - 1];
    const h = heightOf(look);
    const when = (act: TartAct) => {
      const i = script.chapters.findIndex((c) => c.act === act);
      return i < 0 ? null : ([marks[i], marks[i + 1]] as const);
    };
    const [form, load, pour, spread, sow, set, glaze, piped, close, score, wait] = (
      [
        "foncer",
        "lester",
        "verser",
        "tartiner",
        "semer",
        "ranger",
        "napper",
        "meringuer",
        "souder",
        "rayer",
        "patienter",
      ] as const
    ).map(when);
    const cloth = linen(kit, 3.7, 2.8);
    cloth.rotation.y = -0.2;
    kit.cast(cloth, group, 0);
    const place = new Group();
    place.position.y = 0.05;
    if (wait) {
      kit.cast(rack(kit, 3.3, 2.7), group, 0.05);
      place.position.y = 0.28;
    }
    const inTin = (look.kind ?? "moule") === "moule" || look.tin;
    if (inTin && !script.bare) place.add(tartTin(kit, look));
    kit.cast(place, group, 0.12);
    const pie = tart(kit, place, look);
    const beans = load ? weights(kit, place, h) : null;

    /* --------------------------------- hands -------------------------------- */
    const colour = look.fill ?? "#fbeec6";
    const pot = new Group();
    pot.add(jug(kit, colour));
    if (pour) kit.cast(pot, group, pour[0] + 0.25, pour[1] - 0.7);
    const thread = stream(
      kit,
      place,
      kit.food(`thread ${colour}`, { color: colour, rough: 0.25, wet: 0.7, relief: 0 }),
    );
    const mouth = new Vector3();
    const flat = new Group();
    const tool = spatula(kit);
    tool.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(0.75, 1.5, 0.5).normalize());
    flat.add(tool);
    if (spread) kit.cast(flat, group, spread[0] + 0.2, spread[1] - 0.6);
    const wand = brush(kit);
    if (glaze) kit.cast(wand, group, glaze[0] + 0.3, glaze[1] - 0.6);
    const fire = torch(kit);
    if (piped) kit.cast(fire.group, group, lerp(piped[0], piped[1], 0.55), piped[1] - 0.5);
    const hand = new Group();
    const blade = knife(kit, 1.15);
    blade.rotation.set(0, 0, Math.PI / 2 - 0.35);
    blade.position.set(0.02, 0.6, 0);
    hand.add(blade);
    if (score) kit.cast(hand, group, score[0] + 0.3, score[1] - 0.7);
    const warm = steam(kit, group, [0, 0.4, 0], 2.4, 2, 2);
    const shiny = glaze
      ? kit.mesh(
          grid(
            30,
            120,
            (u, v) => {
              const [d, a] = [u * (TART.r - 0.06), v * TAU];
              return [Math.cos(a) * d, pie.topOf(d, a) + 0.06, -Math.sin(a) * d];
            },
            { wrap: true, flat: true },
          ),
          kit.mat("glaze", () => ({
            color: "#ffcf7a",
            roughness: 0.05,
            transparent: true,
            opacity: 0,
            clearcoat: 1,
            depthWrite: false,
          })),
          place,
          false,
        )
      : null;

    const shots: Array<[number, Shot]> = [];
    script.chapters.forEach((c, i) => {
      const [a, b] = [marks[i], marks[i + 1]];
      const wide = c.act === "foncer" || c.act === "verser" || c.act === "souder";
      shots.push([
        a + (i ? 0.4 : 0),
        {
          target: [0, wide ? 0.6 : 0.3, 0],
          azimuth: -20 + i * 8,
          elevation: 36,
          width: wide ? 4.2 : 3.7,
          height: wide ? 3 : 2.6,
        },
      ]);
      shots.push([b - 0.1, { target: [0, 0.22, 0], azimuth: -4 + i * 8, elevation: 47, width: 3.15, height: 2.45 }]);
    });

    return {
      group,
      update(t) {
        const p = during(t, set ?? null, 0.6, 1.1);
        const kisses = piped ? span(t, piped[0] + 0.5, lerp(piped[0], piped[1], 0.55)) : null;
        const burn = piped ? span(t, lerp(piped[0], piped[1], 0.6), piped[1] - 0.9) : 0;
        pie.draw(
          {
            form: during(t, form ?? null, 0.5, 1.2),
            fill: spread ? during(t, spread, 0.5, 0.9) : during(t, pour ?? null, 1.1, 1.3),
            spread: Boolean(spread),
            under: during(t, sow ?? null, 0.6, 1.1),
            pieces: kisses ?? p,
            bake: script.baked ?? 0,
            set: script.cooked ?? script.baked ?? 0,
            torch: burn,
            gloss: glaze ? during(t, glaze, 0.6, 1) : 0,
            lines: during(t, score ?? null, 0.7, 0.9),
          },
          t,
        );
        place.position.y =
          (wait ? 0.28 : 0.05) + (close ? 0.9 * Math.pow(1 - smooth(span(t, close[0] + 0.5, close[0] + 1.6)), 2) : 0);
        if (load && beans) {
          const [a, b] = load;
          beans(smooth(span(t, a + 0.6, a + 1.4)), span(t, a + 1.4, b - 1.1));
        }
        if (pour) {
          const [a, b] = pour;
          const tip = hold(t, a + 0.5, a + 1.05, b - 1.35, b - 0.95);
          pot.position.set(-0.6 - 0.25 * (1 - tip), 1.55 + 0.4 * (1 - tip), 0.15 * Math.sin(t * 1.5));
          pot.rotation.z = lerp(0, -1.03, tip);
          mouth.set(pot.position.x + 0.02, pot.position.y - 0.05, pot.position.z);
          thread(
            t,
            mouth,
            new Vector3(0.3, 0, 0),
            pie.topOf(0.3, 0),
            span(t, a + 1, a + 1.25),
            span(t, b - 1.35, b - 1.15),
          );
        } else thread(t, mouth, mouth, 0, 0, 0);
        if (spread) {
          const k = span(t, spread[0] + 0.5, spread[1] - 0.9);
          const on = hold(t, spread[0] + 0.2, spread[0] + 0.5, spread[1] - 1, spread[1] - 0.6);
          flat.position.set(lerp(-1.05, 1, smooth(k)), 0.12 + h * 0.8 + 0.8 * (1 - on), 0.5 * Math.sin(k * 16));
        }
        if (glaze) {
          const k = span(t, glaze[0] + 0.6, glaze[1] - 1);
          const a = k * TAU * 2.6;
          const d = lerp(1.05, 0.15, k);
          const y = pie.topOf(d, a) + 0.14;
          wand.position.set(Math.cos(a) * d, y + place.position.y + 0.05, -Math.sin(a) * d);
          if (shiny) {
            (shiny.material as unknown as { opacity: number }).opacity = look.kind === "galette" ? 0.12 * k : 0.26 * k;
            shiny.visible = k > 0.01;
          }
        }
        if (piped) {
          const a = burn * TAU * 2.2;
          const d = lerp(1, 0.1, burn);
          fire.group.position.set(Math.cos(a) * d + 0.25, h + 0.75, -Math.sin(a) * d + 0.15);
          fire.set(t, burn > 0.001 && burn < 0.999 ? 1 : 0);
        }
        if (score) {
          const k = span(t, score[0] + 0.7, score[1] - 0.9);
          const a = k * TAU;
          const d = lerp(0.15, 1.15, Math.abs(((k * 11) % 1) * 2 - 1));
          hand.position.set(Math.cos(a) * d, pie.topOf(d, a) + 0.07, -Math.sin(a) * d);
        }
        warm(t, wait ? 0.5 * smooth(span(t, 0.4, 1.2)) * (1 - 0.6 * span(t, 1, end)) : 0);
      },
      camera: follow(shots),
      mood: () => room(ROOM[script.room ?? "rose"]),
      locate: (_id, out) => void out.set(0.7, h + 0.1, 0.6),
    };
  };
