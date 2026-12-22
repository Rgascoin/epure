import { Group, Vector3 } from "three";
import { type Bit, Swarm, dropBit, flames, steam } from "../fx";
import { TAU, clamp, easeInOut, easeOut, lerp, seeded, smooth, span } from "../math";
import { BLINI, blini, dollop, fold, foldMaterial } from "../props/blini";
import { RING, bowl, burner, linen, pan } from "../props/cookware";
import { pieceGeometry, pieceMaterial } from "../props/pieces";
import { ladle, spatula } from "../props/tools";
import type { BliniScene } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

const ringOf = (r: number, turn: number): Array<[number, number]> => [
  ...Array.from({ length: 6 }, (_, i): [number, number] => {
    const a = turn + (i / 6) * TAU;
    return [Math.cos(a) * r, -Math.sin(a) * r];
  }),
  [0, 0],
];

/** Seven blinis: they spread, bubble and turn over in the pan, then get their garnish on a plate. */
export const blinis =
  (script: BliniScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const parts: Array<(t: number) => void> = [];
    const shots: Array<[number, Shot]> = [];
    const rand = seeded(12);
    const end = marks[marks.length - 1];

    script.chapters.forEach((c, chapter) => {
      const [a, b] = [marks[chapter], marks[chapter + 1]];
      const leave = b >= end - 0.01 ? Infinity : b - 0.1;

      /* -------------------------------- pan ------------------------------- */
      if (c.act === "cuire") {
        const stove = new Group();
        stove.add(burner(kit));
        const fire = flames(kit, stove);
        const vessel = new Group();
        vessel.position.y = RING;
        vessel.add(pan(kit));
        stove.add(vessel);
        kit.cast(stove, group, a, leave);
        const places = ringOf(0.77, 0.3);
        const [d0, each] = [a + 1, 0.36];
        const [f0, turnEach] = [a + 6.7, 0.36];
        const cakes = places.map(([x, z], i) => {
          const holder = new Group();
          holder.position.set(x, 0.075, z);
          const body = new Group();
          holder.add(body);
          vessel.add(holder);
          return {
            holder,
            body,
            x,
            z,
            cake: blini(kit, body, i + 1),
            land: d0 + each * (i + 0.5),
            flip: f0 + turnEach * i,
          };
        });
        parts.push((t) => {
          fire(t, 0.62);
          for (const { holder, body, cake, land, flip, x, z } of cakes) {
            holder.visible = t > land;
            const spread = easeOut(clamp((t - land) / 1));
            const done = clamp((t - land - 0.8) / (flip - land - 1));
            cake.draw({
              spread: clamp(spread),
              set: smooth(clamp((done - 0.15) / 0.85)),
              under: smooth(done),
              over: 0,
            });
            const k = easeInOut(clamp((t - flip) / 0.5));
            const hop = Math.sin(Math.PI * k);
            body.position.y = 0.42 * hop + BLINI.h * 0.95 * k;
            // It turns away from the centre of the pan, about its own diameter.
            body.rotation.x = Math.PI * k;
            holder.rotation.y = Math.atan2(x, z || 1) * 0.35;
          }
        });

        // The spoon that sets them down, then the spatula that turns them.
        const walk = (t: number, from: number, step: number) => {
          const f = clamp((t - from) / step, 0, places.length - 1);
          const i = Math.floor(f);
          const [p, q] = [places[i], places[Math.min(places.length - 1, i + 1)]];
          const k = smooth(clamp((f - i - 0.6) / 0.4));
          return { x: lerp(p[0], q[0], k), z: lerp(p[1], q[1], k), k, f: f - i };
        };
        const spoon = new Group();
        const tool = ladle(kit);
        tool.scale.setScalar(0.62);
        tool.rotation.y = 0.5;
        spoon.add(tool);
        const hand = new Group();
        hand.add(spoon);
        kit.cast(hand, vessel, d0 - 0.45, d0 + each * 7 + 0.05);
        const turner = new Group();
        const lifter = spatula(kit);
        lifter.rotation.set(0, 0, -1.02);
        turner.add(lifter);
        kit.cast(turner, vessel, f0 - 0.5, f0 + turnEach * 7 + 0.1);
        parts.push((t) => {
          const w = walk(t, d0, each);
          hand.position.set(w.x + 0.06, 0.42 + 0.12 * Math.sin(w.k * Math.PI), w.z);
          spoon.rotation.z = 0.55 * (1 - smooth(clamp(Math.abs(w.f - 0.45) / 0.3)));
          const s = walk(t, f0 - 0.08, turnEach);
          turner.position.set(s.x + 0.2, 0.12 + 0.22 * Math.sin(Math.PI * s.k), s.z + 0.04);
          turner.rotation.y = 0.35;
        });
        const smoke = steam(kit, vessel, [0, 0.2, 0], 1.9, 2.1, 3);
        parts.push((t) => smoke(t, 0.4 * span(t, a + 3.5, a + 6)));

        const y = RING + 0.2;
        shots.push([a, { target: [0.1, y, 0], azimuth: -24, elevation: 34, width: 5, height: 3.4 }]);
        shots.push([a + 3.4, { target: [0, y - 0.05, 0], azimuth: -14, elevation: 46, width: 3.5, height: 2.5 }]);
        shots.push([a + 6.4, { target: [0.05, y - 0.08, 0.1], azimuth: -4, elevation: 42, width: 2.7, height: 1.9 }]);
        shots.push([b, { target: [0, y - 0.05, 0.05], azimuth: 14, elevation: 42, width: 3, height: 2.1 }]);
      }

      /* ------------------------------- plate ------------------------------ */
      if (c.act === "garnir") {
        const setting = new Group();
        const cloth = linen(kit, 4.6, 3.2);
        cloth.rotation.y = -0.16;
        setting.add(cloth);
        const plate = bowl(kit, 1.6, 0.12, "#f3ead9", "#f8f1e4");
        plate.position.y = 0.05;
        setting.add(plate);
        kit.cast(setting, group, a, leave);
        const places = ringOf(0.86, 0.12);
        const floor = 0.15;
        places.forEach(([x, z], i) => {
          const holder = new Group();
          holder.position.set(x, floor + BLINI.h * 1.12, z);
          holder.rotation.set(Math.PI, i * 1.3, 0);
          const cake = blini(kit, holder, i + 1);
          cake.draw({ spread: 1, set: 1, under: 1, over: 0.9 });
          setting.add(holder);
        });
        const top = floor + BLINI.h * 1.02;
        const up = new Vector3(0, 1, 0);
        const spin = (angle: number) => new Group().quaternion.setFromAxisAngle(up, angle).clone();
        const at = (t0: number, each: number, y: number, dx = 0, dz = 0): Bit[] =>
          places.map(([x, z], i) => ({
            shape: i % 3,
            at: new Vector3(x + dx, top + y, z + dz),
            turn: spin(rand() * 0.9 - 0.45),
            size: 0.95 + rand() * 0.1,
            t0: t0 + each * i,
            from: 1.1,
            luck: rand(),
          }));
        const three = [1, 2, 3];
        const cream = new Swarm(
          kit,
          setting,
          three.map(dollop),
          kit.food("dollop", { color: "#fdf6e6", rough: 0.28, wet: 0.6, relief: 0.1 }),
          at(a + 1.15, 0.26, 0),
        );
        const salmon = new Swarm(
          kit,
          setting,
          three.map(fold),
          foldMaterial(kit),
          at(a + 3.5, 0.2, 0.055, -0.03, -0.02),
        );
        const beads: Bit[] = places.flatMap(([x, z], i) =>
          Array.from({ length: 15 }, (_, k) => {
            const [w, d] = [rand() * TAU, Math.sqrt(k / 15) * 0.075];
            return {
              shape: 0,
              at: new Vector3(
                x + 0.13 + Math.cos(w) * d,
                top + 0.085 + 0.05 * (1 - d / 0.075),
                z + 0.12 + Math.sin(w) * d,
              ),
              turn: spin(rand() * TAU),
              size: 0.17 + rand() * 0.03,
              t0: a + 5.3 + i * 0.17 + rand() * 0.12,
              from: 0.9,
              luck: rand(),
            };
          }),
        );
        const roe = new Swarm(
          kit,
          setting,
          [pieceGeometry("œufs de lump", 1)],
          kit.food("roe", { color: "#2b2730", rough: 0.16, wet: 1, relief: 0.05 }),
          beads,
        );
        const dill = new Swarm(
          kit,
          setting,
          three.map((s) => pieceGeometry("aneth", s)),
          pieceMaterial(kit, "aneth"),
          at(a + 7, 0.14, 0.24, -0.02, 0.05).map((bit) => ({ ...bit, size: 0.5, turn: spin(bit.luck * TAU) })),
        );
        const spoon = new Group();
        const tool = ladle(kit);
        tool.scale.setScalar(0.46);
        tool.rotation.y = 0.5;
        spoon.add(tool);
        kit.cast(spoon, setting, a + 0.75, a + 1.15 + 0.26 * 7);
        parts.push((t) => {
          cream.draw((bit, look) => {
            const k = clamp((t - bit.t0) / 0.3);
            look.s *= smooth(k);
            look.p.y += 0.12 * (1 - smooth(k));
          });
          for (const s of [salmon, roe, dill]) s.draw((bit, look) => dropBit(bit, look, t));
          const f = clamp((t - a - 1.02) / 0.26, 0, 6);
          const i = Math.floor(f);
          const [p, q] = [places[i], places[Math.min(6, i + 1)]];
          const k = smooth(clamp((f - i - 0.5) / 0.5));
          spoon.position.set(lerp(p[0], q[0], k) + 0.05, top + 0.26 + 0.1 * Math.sin(Math.PI * k), lerp(p[1], q[1], k));
          spoon.rotation.z = 0.5 * (1 - smooth(clamp(Math.abs(f - i - 0.35) / 0.3)));
        });
        shots.push([a + 0.02, { target: [0, 0.3, 0], azimuth: -26, elevation: 36, width: 4.8, height: 3.2 }]);
        shots.push([a + 3.2, { target: [0, 0.25, 0.05], azimuth: -10, elevation: 38, width: 3.5, height: 2.4 }]);
        shots.push([a + 7, { target: [0.1, 0.28, 0.3], azimuth: 8, elevation: 30, width: 2.6, height: 1.75 }]);
        shots.push([b, { target: [0, 0.25, 0.05], azimuth: 20, elevation: 32, width: 3.6, height: 2.4 }]);
      }
    });

    return {
      group,
      update: (t) => parts.forEach((p) => p(t)),
      camera: follow(shots),
      mood: () => room(ROOM[script.room ?? (script.chapters[0].act === "cuire" ? "sage" : "cream")]),
      locate: (id, out) => void (id === "poêle" ? out.set(-1.1, 0.8, 0.5) : out.set(0.95, 0.45, 0.2)),
    };
  };
