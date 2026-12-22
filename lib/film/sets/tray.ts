import { Group, Vector3 } from "three";
import { type Bit, Swarm, grains } from "../fx";
import { grid } from "../geometry";
import { TAU, clamp, easeInOut, easeOut, fbm, lerp, phase, seeded, smooth, span } from "../math";
import { bowl, linen } from "../props/cookware";
import { ladle } from "../props/tools";
import { TRAY, paperSheet, rose, roseMaterial, rows, tray as sheet, truffle, truffleMaterial } from "../props/tray";
import type { TrayScene } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

const SHAPES = [1, 2, 3, 4];

/** Things made one by one: set down with a spoon, rolled, coated, then piled on a plate. */
export const tray =
  (script: TrayScene): SceneBuilder =>
  (kit, marks) => {
    const roses = script.what === "rose";
    const group = new Group();
    const rand = seeded(17);
    const shots: Array<[number, Shot]> = [];
    const parts: Array<(t: number) => void> = [];
    const when = (act: string) => {
      const i = script.chapters.findIndex((c) => c.act === act);
      return i < 0 ? null : ([marks[i], marks[i + 1]] as const);
    };
    const onTray = ["papier", "poser", "rouler"].map(when).filter((x) => x !== null);
    const lay = when("papier");
    const put = when("poser");
    const roll = when("rouler");
    const coat = when("enrober");
    const dish = when("servir");
    const end = marks[marks.length - 1];

    /* --------------------------------- tray -------------------------------- */
    if (onTray.length) {
      const leave = onTray[onTray.length - 1][1];
      const last = leave >= end - 0.01 ? Infinity : leave - 0.1;
      const plate = new Group();
      plate.add(sheet(kit));
      const paper = paperSheet(kit, plate);
      kit.cast(plate, group, 0, last);
      parts.push((t) => paper(lay ? 0.03 + 0.97 * phase(t, lay[0] + 1, lay[1] - 1) : 1));
      if (lay) {
        shots.push([lay[0], { target: [0, 0.3, 0], azimuth: -20, elevation: 36, width: 5.6, height: 3.6 }]);
        shots.push([lay[1] - 0.3, { target: [0, 0.1, 0], azimuth: 6, elevation: 46, width: 4.9, height: 3.4 }]);
      }

      if (put || roll) {
        const places = roses ? rows(5, 4) : rows(6, 4);
        const [a, b] = put ? [put[0] + 0.9, put[1] - 1.3] : [-9, -8];
        const each = (b - a) / places.length;
        const lie = TRAY.floor + (roses ? 0.02 : 0.15);
        const bits: Bit[] = places.map(([x, z], i) => ({
          shape: i % 4,
          at: new Vector3(x, lie, z),
          turn: new Group().quaternion.setFromAxisAngle(new Vector3(0, 1, 0), rand() * TAU).clone(),
          size: 0.94 + rand() * 0.14,
          t0: a + each * (i + 0.55),
          from: 0,
          luck: rand(),
        }));
        const rough = new Swarm(
          kit,
          plate,
          SHAPES.map((s) => (roses ? rose(s) : truffle(s, 0, false))),
          roses ? roseMaterial(kit) : truffleMaterial(kit, false),
          bits,
        );
        const round = roses
          ? null
          : new Swarm(
              kit,
              plate,
              SHAPES.map((s) => truffle(s, 1, false)),
              truffleMaterial(kit, false),
              bits,
            );
        const [r0, r1] = roll ? [roll[0] + 0.5, roll[1] - 1] : [1e6, 1e6 + 1];
        const spin = new Group();
        const axis = new Vector3();
        // One after the other, each makes a few quick turns, as between two palms.
        const rolling = (bit: Bit, i: number, t: number) => {
          const start = lerp(r0, r1 - 1.1, i / bits.length);
          return clamp((t - start) / 1.1);
        };
        parts.push((t) => {
          rough.draw((bit, look, i) => {
            const k = smooth(clamp((t - bit.t0) / 0.28));
            const r = rolling(bit, i, t);
            look.p.y += (1 - k) * 0.2;
            look.s *= k * (r > 0.5 ? 0 : 1);
            turn(look, bit, r);
          });
          round?.draw((bit, look, i) => {
            const r = rolling(bit, i, t);
            look.s *= r > 0.5 ? 1 : 0;
            turn(look, bit, r);
          });
        });
        const turn = (look: { p: Vector3; q: typeof spin.quaternion }, bit: Bit, r: number) => {
          if (r <= 0) return;
          const angle = easeInOut(r) * TAU * 2.5;
          look.p.x += Math.sin(angle) * 0.09 * Math.sin(Math.PI * r);
          look.p.z += (Math.cos(angle) - 1) * 0.09 * Math.sin(Math.PI * r);
          look.p.y += 0.12 * Math.sin(Math.PI * r);
          axis.set(Math.cos(bit.luck * 9), 0.2, Math.sin(bit.luck * 9)).normalize();
          look.q.premultiply(spin.quaternion.setFromAxisAngle(axis, angle));
        };
        if (put) {
          // The small spoon goes from one place to the next, and tips over each of them.
          const spoon = new Group();
          const tool = ladle(kit);
          tool.scale.setScalar(roses ? 0.62 : 0.5);
          tool.rotation.y = -0.35;
          spoon.add(tool);
          const hand = new Group();
          hand.add(spoon);
          kit.cast(hand, plate, a - 0.4, b + 0.2);
          parts.push((t) => {
            const f = clamp((t - a) / each, 0, places.length - 1);
            const i = Math.floor(f);
            const [p, q] = [places[i], places[Math.min(places.length - 1, i + 1)]];
            const k = smooth(clamp((f - i - 0.6) / 0.4));
            hand.position.set(lerp(p[0], q[0], k) + 0.08, 0.36 + 0.14 * Math.sin(k * Math.PI), lerp(p[1], q[1], k));
            spoon.rotation.z = 0.5 * (1 - smooth(clamp(Math.abs(f - i - 0.45) / 0.3)));
          });
          shots.push([put[0] + 0.2, { target: [0, 0.2, 0], azimuth: -16, elevation: 40, width: 5.2, height: 3.5 }]);
          shots.push([
            (put[0] + put[1]) / 2,
            { target: [-0.1, 0.2, -0.1], azimuth: -4, elevation: 40, width: 4.3, height: 3 },
          ]);
          shots.push([
            put[1] - 0.4,
            { target: [0.2, 0.15, 0.15], azimuth: 10, elevation: 38, width: 4.3, height: 2.7 },
          ]);
        }
        if (roll) {
          shots.push([roll[0] + 1, { target: [0, 0.15, 0], azimuth: 12, elevation: 40, width: 4.1, height: 2.5 }]);
          shots.push([
            roll[1] - 0.2,
            { target: [0.1, 0.12, 0.25], azimuth: -6, elevation: 36, width: 3.8, height: 2.1 },
          ]);
        }
      }
    }

    /* --------------------------------- cocoa ------------------------------- */
    if (coat) {
      const last = coat[1] >= end - 0.01 ? Infinity : coat[1] - 0.1;
      const well = new Group();
      const cloth = linen(kit, 3.6, 2.6);
      cloth.rotation.y = 0.2;
      well.add(cloth);
      const deep = bowl(kit, 1.5, 0.26, "#f3ead9", "#f8f1e4");
      deep.position.y = 0.03;
      well.add(deep);
      const powder = (u: number, v: number, t: number): [number, number, number] => {
        const [r, a] = [u * 1.12, v * TAU];
        const [x, z] = [Math.cos(a) * r, -Math.sin(a) * r];
        // The furrow where the truffles run.
        const track = 0.05 * Math.exp(-Math.pow((r - 0.62) / 0.17, 2)) * t;
        return [x, 0.2 + 0.05 * (1 - u) + 0.05 * (fbm(x * 5, z * 5) - 0.5) - track, z];
      };
      const bed = grid(34, 90, (u, v) => powder(u, v, 0), { wrap: true, flat: true });
      kit.mesh(bed, kit.food("cocoa bed", { color: "#77492f", rough: 1, relief: 2.4, cells: 40 }), well);
      kit.cast(well, group, coat[0] + 0.05, last);
      const n = 8;
      const [a, b] = [coat[0] + 0.8, coat[1] - 2];
      const bits: Bit[] = Array.from({ length: n }, (_, i) => ({
        shape: i % 4,
        at: new Vector3(0, 0.33, 0),
        turn: new Group().quaternion.setFromAxisAngle(new Vector3(0, 1, 0), rand() * TAU).clone(),
        size: 1.25 + rand() * 0.12,
        t0: a + i * 0.13,
        from: 1.6,
        luck: rand(),
      }));
      const bare = new Swarm(
        kit,
        well,
        SHAPES.map((s) => truffle(s, 1, false)),
        truffleMaterial(kit, false),
        bits,
      );
      const dusted = new Swarm(
        kit,
        well,
        SHAPES.map((s) => truffle(s, 1, true)),
        truffleMaterial(kit, true),
        bits,
      );
      const spin = new Group().quaternion;
      const axis = new Vector3();
      const place = (bit: Bit, look: { p: Vector3; q: typeof spin }, i: number, t: number) => {
        const land = clamp((t - bit.t0) / 0.42);
        const run = easeInOut(span(t, bit.t0 + 0.42, b + 0.4));
        const turned = run * TAU * 1.35;
        const angle = (i / n) * TAU + turned;
        const r = 0.62 + 0.09 * Math.sin(i * 2.3);
        look.p.set(Math.cos(angle) * r, 0.33 + (1 - land * land) * 1.6, -Math.sin(angle) * r);
        // It rolls without slipping: about the radius it runs around.
        axis.set(Math.cos(angle), 0, -Math.sin(angle));
        look.q.premultiply(spin.setFromAxisAngle(axis, -(turned * r) / 0.18));
        return { land, run };
      };
      const dust = grains(
        kit,
        well,
        kit.mat("grain cacao", () => ({ color: "#77492f", roughness: 1 })),
        260,
        { from: new Vector3(0, 1.7, 0), spread: 0.95, floor: 0.24, t0: b - 0.7, t1: b + 0.9, size: 0.014 },
      );
      parts.push((t) => {
        // The powder takes from below: the bare one shrinks inside the dusted one.
        bare.draw((bit, look, i) => {
          const { land, run } = place(bit, look, i, t);
          look.s *= smooth(clamp(land * 5)) * lerp(1, 0.9, smooth(clamp(run * 2.2)));
        });
        dusted.draw((bit, look, i) => {
          const { run } = place(bit, look, i, t);
          look.s *= run <= 0.02 ? 0 : lerp(0.9, 1.03, smooth(clamp(run * 2.2)));
        });
        bed.reshape((u, v) => powder(u, v, smooth(span(t, a + 0.4, a + 2))));
        dust(t);
      });
      shots.push([coat[0] + 0.6, { target: [0, 0.5, 0], azimuth: -18, elevation: 36, width: 4.4, height: 3.1 }]);
      shots.push([a + 2, { target: [0, 0.3, 0], azimuth: -4, elevation: 40, width: 3.4, height: 2.4 }]);
      shots.push([coat[1] - 0.2, { target: [0, 0.3, 0.1], azimuth: 10, elevation: 36, width: 2.9, height: 2 }]);
    }

    /* --------------------------------- plate ------------------------------- */
    if (dish) {
      const [a] = dish;
      const setting = new Group();
      const cloth = linen(kit, 4.4, 3.1);
      cloth.rotation.y = 0.14;
      setting.add(cloth);
      const plate = bowl(kit, 1.55, 0.13, "#f3ead9", "#f8f1e4");
      plate.position.y = 0.04;
      setting.add(plate);
      kit.cast(setting, group, a + 0.05);
      // A pile: seven, then four, then one; roses are larger, and lie wider.
      const size = roses ? 1.25 : 1.6;
      const d = roses ? 0.72 : 0.5;
      const ring = (n: number, r: number, y: number, turn: number) =>
        Array.from({ length: n }, (_, i): [number, number, number] => {
          const w = turn + (i / n) * TAU;
          return [Math.cos(w) * r, y, Math.sin(w) * r];
        });
      const floor = 0.15 + (roses ? 0 : 0.145 * size * 0.95);
      const rise = roses ? 0.34 : 0.38;
      const spots: Array<[number, number, number]> = roses
        ? [...ring(6, d, floor, 0.2), [0, floor, 0], ...ring(3, d * 0.55, floor + rise, 0.5)]
        : [
            ...ring(8, d * 1.42, floor, 0.1),
            ...ring(4, d * 0.6, floor, 0.4),
            ...ring(4, d * 0.88, floor + rise * 0.86, 0.2),
            [0, floor + rise, 0],
          ];
      const bits: Bit[] = spots.map(([x, y, z], i) => ({
        shape: i % 4,
        at: new Vector3(x + (rand() - 0.5) * 0.04, y, z + (rand() - 0.5) * 0.04),
        turn: new Group().quaternion.setFromAxisAngle(new Vector3(0, 1, 0), rand() * TAU).clone(),
        size: size * (0.95 + rand() * 0.1),
        t0: a + 0.7 + i * 0.13,
        from: 1.3,
        luck: rand(),
      }));
      const swarm = new Swarm(
        kit,
        setting,
        SHAPES.map((s) => (roses ? rose(s) : truffle(s, 1, true))),
        roses ? roseMaterial(kit) : truffleMaterial(kit, true),
        bits,
      );
      parts.push((t) =>
        swarm.draw((bit, look) => {
          const k = easeOut(clamp((t - bit.t0) / 0.4));
          look.p.y += (1 - k) * 0.9;
          look.s *= smooth(clamp((t - bit.t0) / 0.15));
        }),
      );
      shots.push([a + 0.7, { target: [0, 0.4, 0], azimuth: -24, elevation: 32, width: 4.8, height: 3.2 }]);
      shots.push([dish[1], { target: [0, 0.4, 0], azimuth: 10, elevation: 30, width: 3.7, height: 2.5 }]);
    }
    if (shots[0][0] > 0) shots.unshift([0, shots[0][1]]);
    shots.sort((p, q) => p[0] - q[0]);

    return {
      group,
      update: (t) => parts.forEach((p) => p(t)),
      camera: follow(shots),
      mood: () => room(ROOM[script.room ?? (roses ? "rose" : "cream")]),
      locate(id, out) {
        if (id === "cacao") out.set(0.95, 0.3, 0.5);
        else out.set(roses ? 0.8 : 0.7, 0.35, 0.65);
      },
    };
  };
