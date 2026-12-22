import { Group, Vector3 } from "three";
import { grains, steam, stream } from "../fx";
import { clamp, hold, lerp, smooth, span } from "../math";
import { batch } from "../props/batch";
import { bag, brush, torch } from "../props/hands";
import { jug } from "../props/tools";
import { food } from "../foods";
import { type BatchAct, type BatchScene, piecesOf } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

/** A tray and what is made on it, one thing after the other. */
export const batchSet =
  (script: BatchScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const look = script.batch;
    const end = marks[marks.length - 1];
    const when = (a: BatchAct) => {
      const i = script.chapters.findIndex((c) => c.act === a);
      return i < 0 ? null : ([marks[i], marks[i + 1]] as const);
    };
    const place = new Group();
    kit.cast(place, group, 0.05);
    const all = batch(kit, place, look);
    const [pipe, lay, fill, wash, strew, dust, burn, wait] = (
      ["pocher", "deposer", "remplir", "lustrer", "parsemer", "saupoudrer", "bruler", "patienter"] as const
    ).map(when);
    const down = pipe ?? lay;
    const tone = look.what ? food(piecesOf(look.what).food).raw : (look.fill ?? "#f7e3a6");

    const pouch = bag(kit, tone);
    if (pipe) kit.cast(pouch.group, group, pipe[0] + 0.2, pipe[1] - 0.7);
    const pot = new Group();
    pot.add(jug(kit, look.fill ?? tone));
    pot.scale.setScalar(0.72);
    if (fill) kit.cast(pot, group, fill[0] + 0.2, fill[1] - 0.6);
    const thread = stream(
      kit,
      group,
      kit.food(`thread ${look.fill}`, { color: look.fill ?? tone, rough: 0.25, wet: 0.7, relief: 0 }),
    );
    const wand = brush(kit);
    if (wash) kit.cast(wand, group, wash[0] + 0.2, wash[1] - 0.6);
    const fire = torch(kit);
    if (burn) kit.cast(fire.group, group, burn[0] + 0.2, burn[1] - 0.5);
    const snow = dust
      ? grains(
          kit,
          group,
          kit.mat(`dust ${look.dust}`, () => ({ color: look.dust ?? "#ffffff", roughness: 1 })),
          620,
          {
            from: new Vector3(0, 1.9, 0),
            spread: 1.75,
            floor: all.stand + 0.1,
            t0: dust[0] + 0.6,
            t1: dust[1] - 1.1,
            size: 0.012,
          },
        )
      : null;
    const warm = steam(kit, group, [0, 0.3, 0], 3.2, 2, 3);
    const mouth = new Vector3();
    /** Goes from one to the next, with a short stop on each. */
    const visit = (k: number) => {
      const f = clamp(k, 0, 0.9999) * all.n;
      const i = Math.floor(f);
      const next = Math.min(all.n - 1, i + 1);
      const m = smooth(clamp((f - i - 0.62) / 0.38));
      return {
        i,
        u: f - i,
        x: lerp(all.spots[i][0], all.spots[next][0], m),
        z: lerp(all.spots[i][1], all.spots[next][1], m),
        hop: Math.sin(m * Math.PI),
      };
    };
    const high = Boolean(look.in) || look.high ? 0.3 : 0.12;
    const shots: Array<[number, Shot]> = [];
    script.chapters.forEach((c, i) => {
      const [a, b] = [marks[i], marks[i + 1]];
      const hand = c.act !== "patienter" && c.act !== "parsemer";
      shots.push([
        a + (i ? 0.4 : 0),
        {
          target: [0, high + (hand ? 0.35 : 0.1), 0],
          azimuth: -20 + i * 9,
          elevation: 36,
          width: 4.9,
          height: hand ? 3.3 : 3,
        },
      ]);
      shots.push([b - 0.1, { target: [0.1, high, 0.05], azimuth: 2 + i * 9, elevation: 43, width: 3.9, height: 2.6 }]);
    });
    return {
      group,
      update(t) {
        const go = (m: readonly [number, number] | null, lead = 0.6, tail = 0.9) =>
          m ? span(t, m[0] + lead, m[1] - tail) : 0;
        all.draw({
          placed: down ? go(down) : 1,
          level: fill ? go(fill, 0.7, 1) : 1,
          bake: script.baked ?? 0,
          gloss: wash ? go(wash) : 0,
          top: strew ? go(strew, 0.5, 1) : 1,
          powder: dust ? go(dust, 0.8, 0.9) : script.dusted ? 1 : 0,
          torch: burn ? go(burn, 0.7, 1) : 0,
        });
        if (pipe) {
          const v = visit(go(pipe));
          pouch.group.position.set(
            v.x,
            all.top(v.i) +
              0.06 +
              0.22 * v.hop +
              0.8 * (1 - hold(t, pipe[0] + 0.2, pipe[0] + 0.6, pipe[1] - 0.95, pipe[1] - 0.6)),
            v.z,
          );
          pouch.press(go(pipe));
        }
        if (fill) {
          const v = visit(go(fill, 0.7, 1));
          const tip = hold(t, fill[0] + 0.3, fill[0] + 0.7, fill[1] - 1, fill[1] - 0.65);
          pot.position.set(v.x - 0.3, 1.25 + 0.25 * (1 - tip), v.z);
          pot.rotation.z = lerp(0, -1.02, tip) + 0.25 * v.hop * tip;
          mouth.set(pot.position.x + 0.02, pot.position.y - 0.02, v.z);
          thread(
            t,
            mouth,
            new Vector3(0.28, 0, 0),
            all.top(v.i),
            v.hop > 0.15 ? 0 : span(t, fill[0] + 0.6, fill[0] + 0.75),
            span(t, fill[1] - 1.05, fill[1] - 0.95),
          );
        } else thread(t, mouth, mouth, 0, 0, 0);
        if (wash) {
          const v = visit(go(wash));
          wand.position.set(v.x + 0.1 * Math.sin(v.u * 14), all.top(v.i) + 0.03 + 0.15 * v.hop, v.z);
        }
        if (burn) {
          const v = visit(go(burn, 0.7, 1));
          fire.group.position.set(
            v.x + 0.12 * Math.cos(v.u * 12) + 0.2,
            all.top(v.i) + 0.55 + 0.1 * v.hop,
            v.z + 0.12 * Math.sin(v.u * 12),
          );
          fire.set(t, hold(t, burn[0] + 0.6, burn[0] + 0.75, burn[1] - 1, burn[1] - 0.9));
        }
        snow?.(t);
        warm(
          t,
          wait && !script.cold
            ? 0.55 * smooth(span(t, wait[0] + 0.3, wait[0] + 1)) * (1 - 0.7 * span(t, wait[0] + 1, end))
            : 0,
        );
      },
      camera: follow(shots),
      mood: () => room(ROOM[script.room ?? (look.on === "grille" ? "sage" : "rose")]),
      locate: (_id, out) => void out.set(all.spots[0][0], all.stand + 0.2, all.spots[0][1]),
    };
  };
