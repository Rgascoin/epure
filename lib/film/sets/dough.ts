import { Color, Group } from "three";
import { grid, type P3 } from "../geometry";
import { TAU, clamp, easeInOut, fbm, hold, lerp, noise, smooth, span } from "../math";
import { BOARD, board } from "../props/cookware";
import { pin } from "../props/hands";
import type { DoughAct, DoughScene } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

/** A dough on a floured board: kneaded, risen, rolled out, folded in three, or rolled up on its filling. */
export const dough =
  (script: DoughScene): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const plank = board(kit, 2.35, 1.6);
    kit.cast(plank, group, 0);
    const tone = new Color(script.colour ?? "#f4e6c4");
    const filling = new Color(script.fill ?? script.colour ?? "#fbe08a");
    // Flour, thrown on the board.
    kit.cast(
      kit.mesh(
        grid(
          20,
          80,
          (u, v) => {
            const a = v * TAU;
            const r = u * 1.5 * (0.85 + 0.35 * noise(Math.cos(a) * 2, Math.sin(a) * 2 + 4));
            return [Math.cos(a) * r * 1.3, BOARD + 0.004, -Math.sin(a) * r * 0.95];
          },
          { wrap: true, flat: true },
        ),
        kit.mat("flour", () => ({
          color: "#fdf9ee",
          roughness: 1,
          transparent: true,
          opacity: 0.4,
          depthWrite: false,
          alphaMap: kit.grain(30, 2),
        })),
        undefined,
        false,
      ),
      group,
      0.1,
    );
    const when = (a: DoughAct) => {
      const i = script.chapters.findIndex((c) => c.act === a);
      return i < 0 ? null : ([marks[i], marks[i + 1]] as const);
    };
    const [knead, swell, roll, fold, curl] = (["petrir", "gonfler", "abaisser", "plier", "roulade"] as const).map(when);
    const sheetFirst = !knead && !swell && !roll;
    const material = kit.food("dough", { painted: true, rough: 0.6, wet: 0.12, relief: 0.35, cells: 18 });

    /* ------------------------------- ball to sheet ---------------------------- */
    const rect = script.shape === "rectangle";
    const [L, D] = [1.75, 1.15];
    const wide = script.wide ?? 1.4;
    let [k, press, turn, rough, big] = [0, 0, 0, 0, 1];
    const ball = (u: number, v: number): P3 => {
      const a = v * TAU;
      const R0 = 0.62 * big;
      const [ca, sa] = [Math.cos(a), Math.sin(a)];
      const square = rect ? Math.pow(Math.pow(Math.abs(ca), 7) + Math.pow(Math.abs(sa), 7), -1 / 7) : 1;
      const [rx, rz] = rect ? [L * square, D * square] : [wide, wide * 0.98];
      const edge = 1 + 0.06 * (noise(ca * 2 + 5, sa * 2) - 0.5) * k;
      // From a ball to a disc: the profile gets lower and squarer.
      const e = lerp(1, 0.32, k);
      const p = u * Math.PI;
      const s = Math.pow(Math.sin(p), e);
      const y = -Math.cos(p);
      const h = lerp(0.5 * big * (1 - 0.34 * press), 0.045, smooth(k));
      const n = 1 + rough * 0.3 * (fbm(ca * s * 2.4 + turn, y * 2.4, sa * s * 2.4) - 0.5);
      const pushed = 1 + 0.26 * press * Math.pow(Math.max(0, Math.cos(a - 0.4)), 2);
      return [
        ca * s * lerp(R0 * pushed, rx * edge, k) * n,
        BOARD +
          0.01 +
          Math.max(0, h + (y < 0 ? -h * Math.pow(-y, 0.6) : h * y) * n) *
            (1 - 0.3 * press * Math.exp(-Math.pow((ca * s - 0.3) * 2.4, 2))),
        sa * s * lerp(R0, rz * edge, k) * n,
      ];
    };
    const tint = (_u: number, _v: number, p: P3) =>
      tone.clone().lerp(new Color("#fffaf0"), 0.35 * smooth(clamp((fbm(p[0] * 6, p[2] * 6) - 0.5) * 5)));
    const lump = grid(44, 88, ball, { wrap: true, flat: true, paint: tint });
    const lumpMesh = kit.mesh(lump, material);
    kit.cast(lumpMesh, group, sheetFirst ? 1e6 : 0.25);
    const roller = pin(kit);
    if (roll) kit.cast(roller, group, roll[0] + 0.25, roll[1] - 0.75);

    /* ---------------------------- folded, or rolled up -------------------------- */
    let [f1, f2, r] = [0, 0, 0];
    const T = 0.045;
    /** The sheet, seen from above: `s` along it, `side` its upper or lower face. */
    const sheetAt = (s: number, z: number, side: number): P3 => {
      if (fold) {
        const third = (2 * L) / 3;
        const x = (s - 0.5) * 2 * L;
        const flat: P3 = [x, BOARD + T * (side > 0 ? 2 : 0.2), z];
        const over = (hinge: number, far: number, f: number, base: number): P3 => {
          const a = f * Math.PI;
          const d = far - hinge;
          const y = side > 0 ? T : -T;
          return [
            hinge + Math.cos(a) * d + (hinge > 0 ? 1 : -1) * Math.sin(a) * 0.03 - Math.sin(a) * y * Math.sign(d),
            BOARD + T + base * f + Math.abs(Math.sin(a) * d) + Math.cos(a) * y,
            z,
          ];
        };
        if (x > third / 2) return over(third / 2, x, f1, T * 2.2);
        if (x < -third / 2) return over(-third / 2, x, f2, T * 4.4);
        return flat;
      }
      // Rolled from the left: what is rolled up rides on the edge of what is not.
      const len = 2 * L;
      const x = s * len;
      const done = r * len;
      const off = side > 0 ? T : -T;
      if (x >= done) return [x - L, BOARD + T + off, z];
      const R = Math.sqrt((done * T * 2.6) / Math.PI + 0.004);
      const back = done - x;
      const a = back / Math.max(0.09, R * (1 - 0.45 * (back / (done + 0.001))));
      const rr = Math.max(0.02, R * (1 - 0.88 * Math.sqrt(back / (done + 0.001)))) + off * 0.6;
      const own = R - (R - rr) * smooth(clamp(back / 0.4));
      return [done - L - Math.sin(a) * own, BOARD + R + T * 0.4 - Math.cos(a) * own, z];
    };
    const sheets = [1, -1].map((side) => {
      const at = (u: number, v: number) => sheetAt(u, (v - 0.5) * 2 * D * (1 + 0.02 * Math.sin(u * 9)), side);
      const paint = (u: number, v: number) => {
        const spread = script.fill && side > 0 && u > 0.03 && u < 0.97 && v > 0.03 && v < 0.97;
        return spread ? filling.clone().multiplyScalar(0.93 + 0.12 * fbm(u * 12, v * 8)) : tone.clone();
      };
      const g = grid(150, 24, at, { paint });
      const m = kit.mesh(
        g,
        script.fill && side > 0
          ? kit.food("spread", { painted: true, rough: 0.35, wet: 0.5, relief: 0.5, cells: 16 })
          : material,
      );
      kit.cast(m, group, sheetFirst ? 0.25 : 1e6);
      return { g, at };
    });
    const shots: Array<[number, Shot]> = [];
    script.chapters.forEach((c, i) => {
      const [a, b] = [marks[i], marks[i + 1]];
      const near = c.act === "petrir" || c.act === "gonfler";
      shots.push([
        a + (i ? 0.4 : 0),
        { target: [0, 0.5, 0], azimuth: -22 + i * 10, elevation: 34, width: 5, height: 3.2 },
      ]);
      shots.push([
        b - 0.1,
        {
          target: [0, near ? 0.5 : 0.25, 0],
          azimuth: 2 + i * 10,
          elevation: near ? 32 : 46,
          width: near ? 3.2 : 4.3,
          height: near ? 2.2 : 2.9,
        },
      ]);
    });
    return {
      group,
      update(t) {
        if (!sheetFirst) {
          const beat = knead ? hold(t, knead[0] + 0.7, knead[0] + 1, knead[1] - 1.3, knead[1] - 0.9) : 0;
          const phase = knead ? (t - knead[0]) * 1.15 : 0;
          press = beat * Math.pow(Math.max(0, Math.sin(phase * Math.PI)), 1.5);
          turn = Math.floor(phase) * 1.3 * beat;
          rough = knead ? 1 - 0.75 * smooth(span(t, knead[0] + 0.6, knead[1] - 1)) : 0.2;
          big = swell ? lerp(1, 1.42, smooth(span(t, swell[0] + 0.7, swell[1] - 0.8))) : 1;
          lumpMesh.rotation.y = knead ? Math.floor(phase) * 0.8 * beat : 0;
          k = roll ? smooth(span(t, roll[0] + 0.7, roll[1] - 1.2)) : 0;
          lump.reshape(ball, tint);
          if (roll) {
            const w = span(t, roll[0] + 0.6, roll[1] - 1.1);
            const on = hold(t, roll[0] + 0.3, roll[0] + 0.65, roll[1] - 1.15, roll[1] - 0.8);
            const x = Math.sin(w * TAU * 2.5) * lerp(0.35, 1.25, w);
            roller.position.set(
              x,
              BOARD + 0.26 + lerp(0.8, 0.09, smooth(clamp(w * 2.2))) * (1 - 0.35 * Math.abs(x)) + 0.9 * (1 - on),
              0,
            );
            roller.rotation.z = -x / 0.24;
          }
        } else {
          if (fold) {
            const [a, b] = fold;
            f1 = easeInOut(span(t, a + 0.8, lerp(a, b, 0.42)));
            f2 = easeInOut(span(t, lerp(a, b, 0.46), b - 1));
          }
          if (curl) r = 0.985 * smooth(span(t, curl[0] + 0.9, curl[1] - 1));
          for (const { g, at } of sheets) g.reshape(at);
        }
      },
      camera: follow(shots),
      mood: () => room(ROOM[script.room ?? "cream"]),
      locate: (_id, out) => void out.set(0.5, BOARD + 0.4, 0.5),
    };
  };
