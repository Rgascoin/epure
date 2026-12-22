import { Color, Euler, Group, Quaternion, Vector3 } from "three";
import { food } from "../foods";
import { type Bit, Swarm } from "../fx";
import { grid, roundedRect, swept } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, easeIn, fbm, lerp, noise, seeded, smooth } from "../math";
import { type BatchLook, type Pieces, piecesOf } from "../script";
import { BOARD, board, rack } from "./cookware";
import { MANNERS, cookTint, pieceGeometry, pieceMaterial } from "./pieces";
import { TRAY, paperSheet, rows, tray } from "./tray";

/** Many of the same thing, in rows: on a tray, on a rack, or each in its mould. */
export interface BatchState {
  /** How many are down, from 0 to 1. */
  placed?: number;
  /** How baked; how much the moulds hold. */
  bake?: number;
  level?: number;
  /** Egg wash, what is strewn on them, sugar, caramel. */
  gloss?: number;
  top?: number;
  powder?: number;
  torch?: number;
}

const MOULDS = {
  ramequin: { hw: 0.42, hd: 0.42, r: 0.42, h: 0.4, floor: 0.05 },
  caissette: { hw: 0.34, hd: 0.34, r: 0.34, h: 0.36, floor: 0.03 },
  cannelé: { hw: 0.26, hd: 0.26, r: 0.26, h: 0.48, floor: 0.03 },
  lingot: { hw: 0.43, hd: 0.22, r: 0.05, h: 0.17, floor: 0.02 },
  coquille: { hw: 0.4, hd: 0.25, r: 0.25, h: 0.14, floor: 0.02 },
  cercle: { hw: 0.33, hd: 0.33, r: 0.33, h: 0.2, floor: 0.01 },
} as const;

/** Height of what everything stands on. */
export const standOf = (look: BatchLook) =>
  look.on === "grille" ? 0.27 : look.on === "planche" ? BOARD : TRAY.floor + 0.02;

export function batch(kit: Kit, parent: Group, look: BatchLook) {
  const n = look.what ? piecesOf(look.what).n : (look.n ?? 6);
  const lines = Math.ceil(n / look.cols);
  const spots = rows(look.cols, lines, 7).slice(0, n);
  const stand = standOf(look);
  if (look.on === "grille") parent.add(rack(kit, 4, 2.8));
  else if (look.on === "planche") parent.add(board(kit, 2.15, 1.5));
  else {
    parent.add(tray(kit));
    if (!look.in) paperSheet(kit, parent)(1);
  }
  if (look.bath) {
    const water = kit.mat("bath", () => ({
      color: "#a9cfd0",
      roughness: 0.05,
      transparent: true,
      opacity: 0.5,
      clearcoat: 1,
      depthWrite: false,
    }));
    kit.mesh(
      grid(
        8,
        90,
        (u, v) => {
          const [x, z] = roundedRect(v, TRAY.hw, TRAY.hd, 0.18);
          return [x * u, 0.145, z * u];
        },
        { wrap: true, flat: true },
      ),
      water,
      parent,
      false,
    );
  }
  const s: Required<BatchState> = { placed: 1, bake: 0, level: 1, gloss: 0, top: 1, powder: 0, torch: 0 };

  /* --------------------------------- moulds -------------------------------- */
  const M = look.in ? MOULDS[look.in] : null;
  const fills: Array<() => void> = [];
  const levels: number[] = spots.map(() => 1);
  const surfaceY = (i: number) => {
    if (!M) return stand;
    return stand + M.floor + (M.h - M.floor - 0.05) * (look.full ?? 0.85) * levels[i];
  };
  const swell = () => (look.rise ?? 0) * smooth(clamp(s.bake * 1.2));
  if (M && look.in) {
    const metal =
      look.in === "ramequin"
        ? kit.enamel("#f6efe2")
        : look.in === "caissette"
          ? kit.mat("paper cup", () => ({ color: "#f3e9d6", roughness: 0.9, side: 2 }))
          : look.in === "cannelé"
            ? kit.mat("copper", () => ({ color: "#c77b4c", roughness: 0.3, metalness: 0.8, side: 2 }))
            : kit.mat("tin", () => ({ color: "#6d7078", roughness: 0.38, metalness: 0.65, side: 2 }));
    const [raw, baked] = [new Color(look.fill ?? "#f7e3a6"), new Color(look.baked ?? look.fill ?? "#d99a48")];
    const dark = baked.clone().multiplyScalar(0.62);
    const caramel = new Color("#a8521a");
    const sieved = new Color(look.dust ?? "#fffdf6");
    spots.forEach(([x, z], i) => {
      const cup = new Group();
      cup.position.set(x, stand, z);
      const round = M.hw === M.hd && M.r === M.hw;
      const flute = look.in === "caissette" || look.in === "cannelé";
      const narrow =
        look.in === "cannelé" || look.in === "caissette"
          ? 0.8
          : look.in === "ramequin" || look.in === "cercle"
            ? 1
            : 0.86;
      if (round)
        kit.mesh(
          grid(
            8,
            flute ? 120 : 64,
            (u, v) => {
              const path: Array<[number, number]> = [
                [0, 0],
                [narrow, 0],
                [lerp(narrow, 1, 0.5), M.h / 2],
                [1, M.h],
                [1.05, M.h + 0.015],
                [0.93, M.h],
                [lerp(narrow, 1, 0.5) - 0.08, M.h / 2],
                [narrow - 0.08, M.floor],
                [0, M.floor],
              ];
              const [d, y] = path[Math.round(u * 8)];
              const k =
                d * M.r * (flute && y > 0.02 ? 1 + 0.04 * Math.cos(v * TAU * (look.in === "cannelé" ? 12 : 24)) : 1);
              return [Math.cos(v * TAU) * k, y, -Math.sin(v * TAU) * k];
            },
            { wrap: true },
          ),
          metal,
          cup,
        );
      else
        kit.mesh(
          swept(
            [
              [1, 0],
              [0.05, 0],
              [0, M.h],
              [-0.03, M.h + 0.01],
              [0.04, M.h],
              [0.08, M.floor],
              [1, M.floor],
            ],
            M.hw,
            M.hd,
            Math.max(0.06, M.r),
            80,
          ),
          metal,
          cup,
        );
      parent.add(cup);
      if (!look.fill) return;
      const at = (u: number, v: number): [number, number, number] => {
        const k = (narrow + (0.95 - narrow) * (look.full ?? 0.85) * levels[i]) * 0.985;
        const [ex, ez] = round
          ? [Math.cos(v * TAU) * M.r, -Math.sin(v * TAU) * M.r]
          : roundedRect(v, M.hw - 0.02, M.hd - 0.02, Math.max(0.05, M.r - 0.02));
        const up = swell();
        // Over the brim, it spreads a little.
        const over = 1 + 0.12 * smooth(clamp((up - 0.1) * 5)) * u;
        const [px, pz] = [ex * u * k * over, ez * u * k * over];
        const dome =
          up *
          (look.in === "ramequin" && up > 0.2
            ? 1 - Math.pow(u, 9) * 0.45
            : 1 - Math.pow(u, look.in === "coquille" ? 1.6 : 2.4));
        return [px, surfaceY(i) - stand + dome + 0.02 * up * 4 * (fbm(px * 7 + i, pz * 7) - 0.5), pz];
      };
      const paint = (u: number, _v: number, p: [number, number, number]) => {
        const f = fbm(p[0] * 7 + i * 3, p[2] * 7);
        const k = smooth(clamp(s.bake * (1.05 + 0.3 * u) - 0.25 * f * (look.rise ? 1 : 0.2)));
        const c = raw.clone().lerp(baked, k);
        if (look.rise) c.lerp(dark, 0.55 * s.bake * smooth(clamp((u - 0.7) / 0.3)) * f);
        if (s.powder > 0) c.lerp(sieved, 0.85 * s.powder * smooth(clamp((noise(p[0] * 30, p[2] * 30, i) - 0.25) * 4)));
        if (s.torch > 0) {
          const own = smooth(clamp(s.torch * (n + 0.6) - i));
          c.lerp(caramel, own * (0.6 + 0.4 * smooth(clamp((f - 0.35) * 4)))).lerp(
            new Color("#4a200c"),
            own * 0.75 * smooth(clamp((f - 0.56) * 8)),
          );
        }
        return c;
      };
      const g = grid(22, 48, at, { wrap: true, flat: true, paint });
      const mesh = kit.mesh(
        g,
        kit.food(`mould fill ${look.rise ? "baked" : "set"}`, {
          painted: true,
          rough: look.rise ? 0.6 : 0.25,
          wet: look.rise ? 0.2 : 0.75,
          relief: look.rise ? 1 : 0.1,
          cells: 24,
        }),
        cup,
      );
      let known = "";
      fills.push(() => {
        const key = [levels[i], s.bake, s.powder, s.torch].map((q) => q.toFixed(3)).join();
        mesh.visible = levels[i] > 0.02;
        if (key === known) return;
        known = key;
        if (mesh.visible) g.reshape(at, paint);
      });
    });
  }

  /* ---------------------------------- items -------------------------------- */
  const make = (p: Pieces, bits: Bit[]) => {
    const { food: name } = piecesOf(p);
    return new Swarm(
      kit,
      parent,
      [1, 2, 3, 4].map((k) => pieceGeometry(name, k)),
      pieceMaterial(kit, name),
      bits,
    );
  };
  const rand = seeded(3);
  const f = look.what ? food(piecesOf(look.what).food) : null;
  const size = f?.size ?? 1;
  const lift = f ? MANNERS[f.piece ?? "de"].lift * size : 0;
  const loose = (wide: number) => (look.loose ? (rand() - 0.5) * wide : 0);
  const items =
    look.what && f
      ? make(
          look.what,
          spots.map(([x, z], i) => ({
            shape: i % 4,
            at: new Vector3(x + loose(0.24), stand + lift, z + loose(0.24)),
            turn: new Quaternion().setFromEuler(
              new Euler(
                0,
                (look.turn ?? 0) + (rand() - 0.5) * (look.loose ? TAU : look.turn === undefined ? 0.5 : 0.12),
                0,
              ),
            ),
            size: size * (look.loose ? 0.65 + rand() * 0.8 : 0.95 + rand() * 0.1),
            t0: i / n,
            from: 0.9,
            luck: rand(),
          })),
        )
      : null;
  const tint = f ? cookTint(f) : null;
  const grow = f?.puff ?? 0;
  const from = new Color(f?.raw ?? "#ffffff");
  const white = new Color((look.dust ?? "#ffffff") as string);
  // On something red, what is pale would turn blue: no channel is raised too far.
  const over = (to: number, raw: number) => to * Math.min(6, 1 / Math.max(raw, 0.02));
  // What has several colours of its own only gets a little paler, all of them alike.
  const paler = { cote: 1.18, buche: 1.7, "mont-blanc": 1.12 }[f?.piece as string];
  const dusted = paler
    ? new Color(paler, paler, paler)
    : new Color(over(white.r, from.r), over(white.g, from.g), over(white.b, from.b));

  const each = look.top ? piecesOf(look.top).n : 0;
  const topFood = look.top ? food(piecesOf(look.top).food) : null;
  const topSize = topFood?.size ?? 1;
  const reach = look.topReach ?? (M ? Math.min(M.hw, M.hd) * 0.68 : 0.17 * size);
  const crest = look.crest ?? (f ? MANNERS[f.piece ?? "de"].lift * size * 1.9 : 0);
  // A slice alone on each lies flat.
  const tilt = each === 1 ? 0.1 : 0.8;
  const strewn = look.top
    ? make(
        look.top,
        spots.flatMap(([x, z], i) =>
          Array.from({ length: each }, (_, j): Bit => {
            const [a, d] =
              each === 1
                ? [0, 0]
                : [j * 2.4 + i, Math.sqrt(lerp((look.topRing ?? 0) ** 2, 1, (j + 0.5) / each)) * reach];
            return {
              shape: (i + j) % 4,
              at: new Vector3(
                x + Math.cos(a) * d * (look.topLong ?? 1),
                crest * (look.topRing ? 1 : 1 - 0.35 * Math.pow(d / (reach + 0.01), 2)) +
                  MANNERS[topFood!.piece ?? "de"].lift * topSize * 0.7,
                z + Math.sin(a) * d,
              ),
              turn: new Quaternion().setFromEuler(
                new Euler((rand() - 0.5) * tilt, rand() * TAU, (rand() - 0.5) * tilt),
              ),
              size: topSize * (0.85 + rand() * 0.3),
              t0: (i + rand() * 0.6) / n,
              from: 1,
              luck: i,
            };
          }),
        ),
      )
    : null;
  const topTint = topFood ? cookTint(topFood) : null;

  const draw = (next: BatchState) => {
    Object.assign(s, next);
    levels.forEach((_, i) => (levels[i] = smooth(clamp(s.level * (n + 0.4) - i))));
    for (const fill of fills) fill();
    items?.draw((bit, q) => {
      const own = clamp((s.placed * 1.06 - bit.t0) * n * 0.9);
      const up = 1 + grow * smooth(clamp(s.bake * 1.25));
      q.s *= smooth(own) * up * lerp(1, 0.97, s.bake);
      q.p.y = stand + (q.p.y - stand) * up + 0.5 * Math.pow(1 - own, 2);
      tint!(q.c, Math.max(look.done ?? 0, s.bake), bit.luck);
      if (s.gloss > 0)
        q.c.lerp(new Color(q.c.r * 0.98, q.c.g * 0.86, q.c.b * 0.55), smooth(clamp(s.gloss * (n + 0.6) - bit.t0 * n)));
      if (s.powder > 0) q.c.lerp(dusted, 0.78 * smooth(clamp(s.powder * 1.5 - 0.5 * bit.luck)));
    });
    strewn?.draw((bit, q) => {
      const own = clamp((s.top * 1.12 - bit.t0) / 0.12);
      const i = bit.luck;
      const up = 1 + grow * smooth(clamp(s.bake * 1.25));
      q.p.y = (M ? surfaceY(i) + swell() * 0.8 + bit.at.y : stand + bit.at.y * up) + 0.9 * (1 - easeIn(own));
      q.s *= smooth(clamp(own * 4));
      topTint!(q.c, s.bake, (bit.luck * 0.37) % 1);
    });
  };
  draw({});
  return { draw, spots, stand, n, top: (i: number) => (M ? surfaceY(i) + swell() : stand + crest) };
}
