import { Group, Mesh, Vector3 } from "three";
import { steam } from "../fx";
import { clamp, easeIn, easeOut, lerp, seeded, smooth, span, TAU } from "../math";
import { BOARD, board, linen } from "../props/cookware";
import {
  peelStrip,
  potato,
  potatoFleshMaterial,
  potatoRound,
  potatoSkinMaterial,
  roundGeometry,
} from "../props/ingredients";
import { knife } from "../props/tools";
import type { SceneBuilder } from "../types";
import { ROOM, follow, room } from "./common";

const [L, R, SEED] = [1.45, 0.42, 2];
const STRIPS = 9;
const ROUNDS = 10;

/** A warm potato loses its skin strip by strip, then falls into rounds under the knife. */
export const peelAndSlice = (): SceneBuilder => (kit, marks) => {
  const group = new Group();
  const end = marks[marks.length - 1];
  const cloth = linen(kit, 2.3, 1.7);
  cloth.position.set(2.7, 0, -1.15);
  cloth.rotation.y = -0.4;
  kit.cast(cloth, group, 0);
  kit.cast(board(kit, 2.25, 1.35), group, 0.05);

  const centre = new Vector3(-0.75, BOARD + R * 0.93, 0.1);
  const body = new Group();
  body.position.copy(centre);
  const roll = new Group();
  body.add(roll);
  kit.cast(body, group, 0.3);

  // Two potatoes still wait, in their skin.
  const rand = seeded(12);
  for (const [x, z, s] of [
    [1.35, -0.62, 5],
    [1.75, -0.1, 9],
  ]) {
    const p = potato(kit, s, 1.05, 0.36);
    p.position.set(x, BOARD + 0.33, z);
    p.rotation.y = rand() * 3;
    kit.cast(p, group, 0.35 + rand() * 0.2, 4.5 + rand() * 0.2);
  }

  /* ---------------------------------- peel ---------------------------------- */
  const [peelFrom, peelTo] = [1, 4.5];
  const each = (peelTo - peelFrom) / STRIPS;
  const skins = Array.from({ length: STRIPS }, (_, i) => {
    const w = 1 / STRIPS;
    const { geometry, peel } = peelStrip(SEED, L, R, (i - 0.5) * w - 0.004, (i + 0.5) * w + 0.004);
    const m = kit.mesh(geometry, potatoSkinMaterial(kit), roll);
    return { m, peel, done: -1 };
  });
  // Where the strips end up: a small heap at the edge of the board.
  const heap = Array.from({ length: STRIPS }, (_, i) => {
    const { geometry, peel } = peelStrip(SEED, L, R, -0.05, 0.05);
    peel(1);
    geometry.computeBoundingBox();
    const c = geometry.boundingBox!.getCenter(new Vector3());
    geometry.translate(-c.x, -c.y, -c.z);
    const m = new Mesh(geometry, potatoSkinMaterial(kit));
    kit.keep(geometry);
    m.castShadow = m.receiveShadow = true;
    m.position.set(-1.75 + rand() * 0.55, BOARD + 0.14 + 0.05 * (i % 3), -0.95 + rand() * 0.4);
    m.rotation.set(rand() * 0.6, rand() * TAU, Math.PI / 2 + rand() * 0.6);
    m.scale.setScalar(0.8);
    kit.cast(m, group, peelFrom + (i + 1) * each - 0.1);
    return m;
  });
  void heap;

  /* ---------------------------------- slice --------------------------------- */
  const [cutFrom, cutTo] = [5.35, end - 1.1];
  const beat = (cutTo - cutFrom) / (ROUNDS - 1);
  const rounds = Array.from({ length: ROUNDS }, (_, i) => {
    const [u0, u1] = [0.015 + (0.97 * i) / ROUNDS, 0.015 + (0.97 * (i + 1)) / ROUNDS];
    const g = new Group();
    const m = kit.mesh(potatoRound(SEED, u0, u1, L, R), potatoFleshMaterial(kit), g);
    const x1 = (u1 - 0.5) * L;
    // Hinged on the lower edge of its right-hand face.
    g.position.set(x1, -R * 0.93, 0);
    m.position.set(-x1, R * 0.93, 0);
    roll.add(g);
    // Until the knife reaches it, a round is not a piece yet: `whole` is what is left of the potato.
    const whole = kit.mesh(potatoRound(SEED, 0.015, u1, L, R, 5 + i * 5), potatoFleshMaterial(kit), roll);
    return { g, x1, whole };
  });
  const extra = Array.from({ length: 9 }, (_, i) => {
    const m = kit.mesh(roundGeometry(i + 3, 0.36, 0.12), potatoFleshMaterial(kit));
    // Fanned out, each one leaning on the next.
    m.position.set(0.25 + i * 0.2, BOARD + 0.19, -0.82 + (rand() - 0.5) * 0.05);
    m.rotation.set(0, 0, 0.36);
    return kit.cast(m, group, end - 1.35 + i * 0.05);
  });
  void extra;

  const small = new Group();
  const paring = knife(kit, 0.85, "beech");
  small.add(paring);
  kit.cast(small, group, 0.75, peelTo + 0.15);
  const big = new Group();
  const chef = knife(kit, 2.1);
  chef.rotation.y = -Math.PI / 2;
  big.add(chef);
  kit.cast(big, group, 4.75, end - 0.75);
  const breath = steam(kit, group, [centre.x, centre.y + 0.2, centre.z], 1.5, 1.7, 2);

  const turnOf = (k: number) => {
    // The potato turns between two strips, so that the blade always works on top.
    const i = Math.min(STRIPS - 1, Math.floor(k));
    return ((i + smooth(clamp((k - i - 0.8) / 0.2)) * (i < STRIPS - 1 ? 1 : 0)) / STRIPS) * TAU;
  };

  return {
    group,
    update(t) {
      const k = clamp((t - peelFrom) / each, 0, STRIPS - 0.0001);
      const i = Math.floor(k);
      const p = t < peelFrom ? 0 : smooth(clamp((k - i) / 0.78));
      roll.rotation.x = t >= peelTo ? TAU : -turnOf(k) * -1;
      skins.forEach((s, n) => {
        const progress = n < i || t >= peelTo ? 1 : n === i ? p : 0;
        const gone = n < i || t >= peelTo ? 1 : 0;
        s.m.visible = !gone;
        if (s.done !== progress && !gone) {
          s.peel(progress);
          s.done = progress;
        }
      });

      const u = lerp(0.02, 0.98, p);
      const away = smooth(clamp((k - i - 0.78) / 0.22));
      small.position.set(
        centre.x + (u - 0.5) * L + 0.02 - away * L * 0.96,
        centre.y + R * (0.9 - 1.1 * Math.pow(Math.abs(2 * u - 1), 3) * 0.6) + away * 0.45,
        centre.z + 0.05,
      );
      small.rotation.set(-1.32, 0.55, 0.06, "YXZ");
      if (t < peelFrom) small.position.y += 0.4 * (1 - smooth(span(t, 0.75, peelFrom)));

      // The knife goes from right to left; each cut frees one round, that tips over and slides.
      const c = (t - cutFrom) / beat;
      rounds.forEach((r, n) => {
        const order = ROUNDS - 1 - n;
        const s = t - (cutFrom + order * beat + beat * 0.42);
        const f = clamp(s / 0.42);
        const slide = easeOut(clamp(s / 0.6));
        const last = n === 0;
        const lie = last ? easeIn(clamp((t - cutTo - 0.12) / 0.3)) : easeIn(f);
        r.g.rotation.z = -lie * (Math.PI / 2 - 0.2 - 0.015 * order);
        r.g.position.x = r.x1 + (last ? 0.05 * lie : slide * (0.1 + (ROUNDS - order) * 0.052));
        r.g.position.y = -R * 0.93 + 0.02 * lie;
        r.g.visible = s > 0 || last;
        // The last one is the end of the potato itself.
        r.whole.visible = !last && s <= 0 && (n === ROUNDS - 1 || t >= cutFrom + (order - 1) * beat + beat * 0.42);
      });
      const cut = clamp(Math.floor(c), -1, ROUNDS - 2);
      const w = clamp(c - Math.max(0, cut));
      const at = (n: number) => centre.x + rounds[clamp(ROUNDS - 2 - n, 0, ROUNDS - 1)].x1;
      const x = lerp(at(Math.max(0, cut)), at(Math.max(0, cut) + 1), smooth(clamp((w - 0.62) / 0.38)));
      const down = t < cutFrom || t > cutTo ? 0 : Math.sin(clamp(w / 0.74) * Math.PI);
      const rest = smooth(span(t, cutTo, cutTo + 0.5));
      big.position.set(
        x + 0.01 - rest * 0.35,
        BOARD + 0.01 + (1 - down) * (R * 1.9) + rest * 0.3,
        centre.z + 0.1 - 0.16 * down,
      );
      big.rotation.x = 0.16 * (1 - down);
      breath(t, 0.3 * (1 - span(t, 4, end)));
    },
    camera: follow([
      [0, { target: [0, 0.35, 0], azimuth: 18, elevation: 38, width: 5, height: 3.2 }],
      [1.6, { target: [-0.6, 0.5, 0.05], azimuth: 8, elevation: 34, width: 3.2, height: 2.1 }],
      [4.4, { target: [-0.6, 0.5, 0.05], azimuth: -4, elevation: 36, width: 3, height: 2 }],
      [5.6, { target: [-0.25, 0.5, 0], azimuth: -20, elevation: 34, width: 3.8, height: 2.5 }],
      [end, { target: [0, 0.35, 0], azimuth: -8, elevation: 46, width: 4.3, height: 2.9 }],
    ]),
    mood: () => room(ROOM.sky),
    locate(id, out) {
      if (id === "rondelle") out.set(0.35, BOARD + 0.15, 0.35);
      else out.set(centre.x - 0.35, centre.y + R * 0.8, centre.z + 0.15);
    },
  };
};
