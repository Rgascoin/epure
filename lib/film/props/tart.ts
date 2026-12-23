import { Color, Euler, Group, Quaternion, Vector3 } from "three";
import { food } from "../foods";
import { type Bit, Swarm, dropBit } from "../fx";
import { grid, type P3 } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, fbm, lerp, noise, scatter, seeded, smooth, span } from "../math";
import { type Pieces, type TartLook, piecesOf } from "../script";
import { cookTint, pieceGeometry, pieceMaterial, MANNERS } from "./pieces";

/** Anything round with a crust: a tart in its tin, a pizza, a galette. 1.25: 25 cm across. */
export const TART = { r: 1.25, floor: 0.07 };

/** Where everything stands, each from 0 to 1. */
export interface TartState {
  /** The sheet of dough takes the shape of the tin. */
  form?: number;
  /** What fills it, what was sown under, what is set out on top. */
  fill?: number;
  under?: number;
  pieces?: number;
  /** Is the filling pushed from one side to the other? */
  spread?: boolean;
  /** The crust, then what is in it. */
  bake?: number;
  set?: number;
  /** Browned from above, whatever the oven did. */
  torch?: number;
  gloss?: number;
  lines?: number;
}

const RAW = "#f4e4bb";
const GOLD = "#d39a4e";
const c1 = new Color();
const c2 = new Color();

export function tartTin(kit: Kit, look: TartLook) {
  const g = new Group();
  const { r } = TART;
  const h = heightOf(look);
  const m = kit.mat("tin", () => ({ color: "#6d7078", roughness: 0.38, metalness: 0.65, side: 2 }));
  const wall: Array<[number, number]> = [
    [0, 0],
    [r - 0.02, 0],
    [r + 0.05, h - 0.03],
    [r + 0.1, h - 0.02],
    [r + 0.1, h],
    [r + 0.035, h - 0.01],
    [r - 0.03, 0.02],
    [0, 0.02],
  ];
  const flutes = h > 0.45 ? 0 : 0.016;
  kit.mesh(
    grid(
      wall.length - 1,
      264,
      (u, v) => {
        const [d, y] = wall[Math.round(u * (wall.length - 1))];
        const k = d + (d > r - 0.1 ? flutes * Math.cos(v * TAU * 44) : 0);
        return [Math.cos(v * TAU) * k, y, -Math.sin(v * TAU) * k];
      },
      { wrap: true },
    ),
    m,
    g,
  );
  return g;
}

export const heightOf = (look: TartLook) =>
  look.height ?? (look.kind === "galette" ? 0.42 : look.kind === "pizza" ? 0.2 : 0.32);

/** Rings of things, from the outside in: [radius, angle, tilt] of each. */
function arrange(look: TartLook, n: number, size: number, reach: number) {
  const rand = seeded(19);
  const out: Array<{ x: number; z: number; turn: Quaternion }> = [];
  const put = (r: number, a: number, turn: Quaternion) => out.push({ x: Math.cos(a) * r, z: -Math.sin(a) * r, turn });
  const q = (yaw: number, tx = 0, tz = 0) => new Quaternion().setFromEuler(new Euler(tx, yaw, tz, "YXZ"));
  const gap = (look.gap ?? 0.42) * size;
  if (look.pattern === "rosace") {
    let r = reach - 0.12 * size;
    for (let ring = 0; r > 0.08; ring++, r -= 0.27 * size) {
      const count = Math.max(4, Math.round((TAU * r) / (0.15 * size)));
      for (let i = 0; i < count; i++) {
        const a = ((i + 0.5 * (ring % 2)) / count) * TAU;
        put(r, a, q(a + Math.PI / 2, -0.3, 0.32));
      }
    }
  } else if (look.pattern === "couronnes") {
    let r = reach - gap / 2;
    for (let ring = 0; r > gap * 0.3; ring++, r -= gap * 0.92) {
      const count = Math.max(3, Math.floor((TAU * r) / gap));
      for (let i = 0; i < count; i++) {
        const a = ((i + 0.5 * (ring % 2)) / count) * TAU;
        put(r, a, q(a + Math.PI / 2, (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.16));
      }
    }
    put(0, 0, q(0.4));
  } else if (look.pattern === "éventails") {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + 0.2;
      put(reach * 0.56, a, q(a + Math.PI));
    }
  } else
    for (const [x, z] of scatter(n, reach - 0.12, rand))
      out.push({ x, z, turn: q(rand() * TAU, (rand() - 0.5) * 0.7, (rand() - 0.5) * 0.7) });
  return out;
}

/** A tart, or the part of it between two angles: what is cut shows what is inside. */
export function tart(kit: Kit, parent: Group, look: TartLook, [a, b]: [number, number] = [0, TAU]) {
  const { r: R, floor } = TART;
  const H = heightOf(look);
  const whole = b - a > 6;
  const kind = look.kind ?? "moule";
  const sides = Math.max(12, Math.round(((b - a) / TAU) * 220));
  const at = (v: number) => lerp(a, b, v);
  const [raw, gold] = [new Color(look.dough ?? RAW), new Color(look.crust ?? GOLD)];
  const deep = gold.clone().multiplyScalar(0.62);
  const fillRaw = new Color(look.fill ?? "#fbeec6");
  const fillBaked = new Color(look.baked ?? look.fill ?? "#f3cf7e");
  const spot = fillBaked.clone().lerp(new Color("#8a4a1c"), look.spots ?? 0);
  const s: Required<TartState> = {
    form: 1,
    fill: 1,
    under: 1,
    pieces: 1,
    spread: false,
    bake: 0,
    set: 0,
    torch: 0,
    gloss: 0,
    lines: 1,
  };
  let now = 0;

  const crustTint = (x: number, z: number, edge: number) => {
    const n = fbm(x * 5 + 2, z * 5 + 7);
    const k = s.bake * (0.72 + 0.35 * edge) + (n - 0.5) * 0.3 * s.bake;
    return c1
      .copy(raw)
      .lerp(gold, smooth(clamp(k)))
      .lerp(deep, clamp(k * edge * 0.9 * smooth(clamp((n - 0.42) * 4))));
  };

  /* --------------------------------- shapes -------------------------------- */
  const puff = () => smooth(clamp(s.bake * 1.3));
  /** Top of a solid one (a pizza, a galette). */
  const solid = (d: number, w: number) => {
    const [x, z] = [Math.cos(w) * d, -Math.sin(w) * d];
    if (kind === "pizza") {
      const rim = smooth(clamp((d - R * 0.8) / 0.12)) * (1 - Math.pow(clamp((d - R * 0.9) / (R * 0.1)), 3));
      return (
        0.045 + rim * (0.05 + (H - 0.05) * puff() * (0.75 + 0.6 * (noise(Math.cos(w) * 4 + 3, Math.sin(w) * 4) - 0.4)))
      );
    }
    const dome = 1 - Math.pow(d / R, look.lines ? 3 : 7);
    return (
      (0.09 + 0.1 * puff()) * Math.pow(Math.max(0, 1 - Math.pow(d / R, 26)), 0.5) +
      dome * (H - 0.17) * (0.5 + 0.5 * puff()) +
      0.02 * (fbm(x * 5, z * 5) - 0.5)
    );
  };
  const level = () => floor + 0.02 + (H - floor - 0.075) * (look.level ?? 0.85) * s.fill;
  const surface = (d: number, w: number) => {
    const [x, z] = [Math.cos(w) * d, -Math.sin(w) * d];
    const laid = s.spread ? smooth(clamp(s.fill * 2.1 - (x / R + 1) * 0.5 - 0.1)) : 1;
    const y = s.spread ? lerp(floor, floor + 0.02 + (H - floor - 0.075) * (look.level ?? 0.85), laid) : level();
    const swell = (look.swell ?? 0.05) * s.set * (1 - Math.pow(d / R, 4)) + 0.025 * s.set * (fbm(x * 4, z * 4) - 0.5);
    const loose = s.spread
      ? 0.03 * laid * (fbm(x * 4 + 3, z * 4) - 0.5)
      : 0.008 * (1 - s.set) * Math.sin(d * 13 - now * 5) * (s.fill < 0.999 ? 1 : 0);
    return y + swell + loose;
  };
  const topOf = (d: number, w: number) =>
    kind === "moule" ? (look.fill && s.fill > 0.02 ? surface(d, w) : floor) : solid(d, w);

  const material = kit.food("tart crust", { painted: true, rough: 0.62, wet: 0.12, relief: 1.1, cells: 26 });
  const profile: Array<[number, number]> = [
    [0, floor],
    [(R - 0.07) * 0.5, floor],
    [R - 0.12, floor],
    [R - 0.065, floor + 0.05],
    [R - 0.035, H * 0.7],
    [R - 0.03, H],
    [R + 0.0, H + 0.025],
    [R + 0.03, H],
    [R + 0.02, H * 0.6],
    [R - 0.03, 0.02],
    [0, 0.02],
  ];
  const lengths = profile.map(([d, y], i) => (i === 0 ? 0 : i < 7 ? d + Math.max(0, y - floor) : R + H - i * 0.001));
  const flutes = H > 0.45 ? 0 : 0.018;
  const shell = (u: number, v: number): P3 => {
    const w = at(v);
    const f = u * (profile.length - 1);
    const i = Math.min(profile.length - 2, Math.floor(f));
    const k = f - i;
    const [d0, y0] = [lerp(profile[i][0], profile[i + 1][0], k), lerp(profile[i][1], profile[i + 1][1], k)];
    let d = d0 + (d0 > R - 0.09 ? flutes * Math.cos(w * 44) : 0);
    // At the rim, the hand left it a little uneven.
    let y = y0 + (y0 > H * 0.9 ? 0.02 * (noise(Math.cos(w) * 6, Math.sin(w) * 6) - 0.5) : 0);
    if (s.form < 0.999) {
      const reach = i >= 9 ? lerp(R + H, 0, k) : lerp(lengths[i], lengths[i + 1], k);
      // It comes down flat, lies on the rim, sinks from the middle while its edge slides in, then takes the exact shape.
      const above = H + 0.06 + 0.93 * (1 - smooth(clamp(s.form * 2.6)));
      const sunk = smooth(clamp((s.form - 0.36) / 0.5));
      const m = smooth(clamp((s.form - 0.8) / 0.2));
      const depth = sunk * (H + 0.04 - floor);
      const flat = lerp(R * 0.45, R - 0.12, sunk);
      const slope = Math.hypot(R - 0.045 - flat, depth);
      const over = (R + H - flat - slope) * (1 - sunk);
      const along = (reach / (R + H)) * (flat + slope + over);
      const up = clamp((along - flat) / slope);
      const beyond = Math.max(0, along - flat - slope);
      const x = along < flat ? along : lerp(flat, R - 0.045, up) + beyond;
      const thick = i >= 7 ? -0.03 : 0.02;
      const free = above - depth * (1 - up) + thick + 0.02 * (1 + Math.sin(w * 5)) * (reach / R) * (1 - sunk);
      d = lerp(x, d, m);
      y = lerp(free, y, m);
    }
    return [Math.cos(w) * d, y, -Math.sin(w) * d];
  };
  const shellPaint = (u: number, _v: number, p: P3) => crustTint(p[0], p[2], smooth(clamp((u - 0.42) / 0.12)));
  const body = (u: number, v: number): P3 => {
    const w = at(v);
    // A tin is narrower at the bottom: what is in it stays off the wall.
    const snug = look.tin ? 0.95 : 1;
    const wave =
      snug *
      (kind === "galette" && look.lines
        ? 1 + 0.016 * Math.abs(Math.sin(w * 16))
        : 1 + 0.02 * (noise(Math.cos(w) * 3, Math.sin(w) * 3) - 0.5));
    if (u < 0.8) {
      const d = Math.pow(u / 0.8, 0.8) * R;
      return [Math.cos(w) * d * wave, solid(d, w), -Math.sin(w) * d * wave];
    }
    const k = (u - 0.8) / 0.2;
    const d = R * (1 - k);
    return [Math.cos(w) * d * wave, 0, -Math.sin(w) * d * wave];
  };
  const bodyPaint = (u: number, v: number, p: P3) => {
    const [x, , z] = p;
    const d = Math.hypot(x, z);
    const w = at(v);
    if (kind === "pizza") {
      crustTint(x, z, smooth(clamp((d - R * 0.8) / 0.1)));
      const edge = R * (0.8 + 0.05 * noise(Math.cos(w) * 5, Math.sin(w) * 5));
      const wide = edge * (s.spread ? smooth(s.fill) : s.fill > 0 ? 1 : 0);
      const wind = 0.86 + 0.14 * Math.sin(d * 24 - w);
      return u < 0.8
        ? c1.lerp(c2.copy(fillRaw).lerp(fillBaked, s.set).multiplyScalar(wind), smooth(clamp((wide - d) / 0.05)))
        : c1;
    }
    const n = fbm(x * 6, z * 6);
    c1.copy(raw)
      .lerp(gold, smooth(clamp(s.bake * 1.2 - 0.2 * n)))
      .lerp(deep, s.bake * 0.7 * smooth(clamp((n - 0.44) * 4)));
    if (u >= 0.8) return c1;
    if (look.lines) {
      // Arcs from the middle to the edge, drawn with the point of a knife.
      const arc = Math.abs((((w / TAU) * 22 + (d / R) * 2.6) % 1) - 0.5) * 2;
      const drawn = smooth(clamp((s.lines * 1.05 - (w - a) / TAU) * 14));
      const line =
        smooth(clamp((arc - 0.8) / 0.14)) *
        drawn *
        smooth(clamp((d - 0.1) / 0.12)) *
        smooth(clamp((R * 0.95 - d) / 0.04));
      c1.lerp(s.bake > 0.4 ? c2.copy(deep).multiplyScalar(0.75) : c2.set("#dcb878"), line * 0.75);
    } else if (look.fill) c1.lerp(fillBaked, 0.55 * s.bake * smooth(clamp((noise(x * 7, z * 7) - 0.4) * 4)));
    return c1.lerp(c2.set("#f1b24a"), 0.3 * s.gloss * (1 - s.bake));
  };
  const crust =
    kind === "moule"
      ? grid(60, sides, shell, { wrap: whole, flat: true, paint: shellPaint })
      : grid(56, sides, body, { wrap: whole, flat: true, paint: bodyPaint });
  kit.mesh(
    crust,
    kind === "moule"
      ? material
      : kit.food("glazed crust", {
          painted: true,
          rough: 0.42,
          wet: kind === "pizza" ? 0.2 : 0.45,
          relief: 0.8,
          cells: 24,
        }),
    parent,
  );

  const inside = (u: number, v: number): P3 => {
    const [d, w] = [u * (R - 0.045), at(v)];
    return [Math.cos(w) * d, surface(d, w), -Math.sin(w) * d];
  };
  const insidePaint = (_u: number, _v: number, [x, , z]: P3) => {
    const n = fbm(x * 3.4 + 4, z * 3.4 + 1);
    const d = Math.hypot(x, z) / R;
    c1.copy(fillRaw).lerp(fillBaked, smooth(s.set));
    c1.lerp(spot, s.set * smooth(clamp((n - 0.5 + 0.12 * d) * 5)));
    return c1;
  };
  const pool =
    kind === "moule" && look.fill ? grid(38, sides, inside, { wrap: whole, flat: true, paint: insidePaint }) : null;
  const shine = look.shine ?? 0.6;
  const poolMesh =
    pool &&
    kit.mesh(
      pool,
      kit.food(`tart fill ${shine}`, { painted: true, rough: 0.5 - 0.35 * shine, wet: shine, relief: 0.2, cells: 12 }),
      parent,
    );

  /* ---------------------------------- cuts --------------------------------- */
  const faces = whole
    ? []
    : [a, b].map((w) => {
        const side = (u: number, v: number): P3 => {
          const d = u * (R - (kind === "moule" ? 0.02 : 0.01));
          const top = Math.max(topOf(Math.min(d, R - 0.05), w), kind === "moule" && d > R - 0.09 ? H : 0);
          return [Math.cos(w) * d, lerp(0.02, top, v), -Math.sin(w) * d];
        };
        const paint = (u: number, v: number, p: P3) => {
          const d = u * R;
          const crusty =
            kind === "moule"
              ? p[1] < floor + 0.01 || d > R - 0.1
              : p[1] < 0.06 || (kind === "galette" && v > 0.72) || (kind === "pizza" && d > R * 0.8);
          if (crusty) return c1.copy(raw).lerp(gold, 0.55 + 0.4 * noise(d * 9, v * 30));
          return c1
            .copy(look.heart ? c2.set(look.heart) : fillBaked)
            .multiplyScalar(noise(u * 40, v * 14) > 0.7 ? 0.9 : 1);
        };
        const g = grid(40, 12, side, { paint });
        kit.mesh(g, kit.food("tart cut", { painted: true, rough: 0.5, wet: 0.35, relief: 0.8, cells: 24 }), parent);
        return () => g.reshape(side, paint);
      });

  /* --------------------------------- pieces -------------------------------- */
  const inSector = (x: number, z: number) => {
    if (whole) return true;
    const w = (((Math.atan2(-z, x) - a) % TAU) + TAU) % TAU;
    return w < b - a;
  };
  const pile = (p: Pieces, under: boolean, over = false) => {
    const { food: name, n } = piecesOf(p);
    const f = food(name);
    const size = f.size ?? 1;
    const rand = seeded(under ? 5 : 8);
    const reach = R - (kind === "pizza" ? 0.32 : 0.1);
    const spots = under || over ? arrange({ pattern: "vrac" }, n, size, reach) : arrange(look, n, size, reach);
    const upright = f.piece === "fraise" || f.piece === "croissant" ? 1 : 0;
    const lift = MANNERS[f.piece ?? "de"].lift * size;
    const bits = spots.map((o, i): Bit => {
      const turn = o.turn.clone();
      if (f.piece === "fraise") turn.multiply(new Quaternion().setFromEuler(new Euler(0, 0, Math.PI / 2 - 0.15)));
      return {
        shape: i % 4,
        at: new Vector3(
          over ? -o.z : o.x,
          (over ? 0.1 : 0) + lift * (upright && f.piece === "croissant" ? 1.6 : 1),
          over ? o.x : o.z,
        ),
        turn,
        size: size * (0.94 + rand() * 0.12),
        t0: i / spots.length,
        from: 1.1,
        luck: rand(),
      };
    });
    const kept = bits.filter((q) => inSector(q.at.x, q.at.z));
    return {
      under,
      tint: cookTint(f),
      melts: name === "mozzarella",
      swarm: new Swarm(
        kit,
        parent,
        [1, 2, 3, 4].map((k) => pieceGeometry(name, k)),
        pieceMaterial(kit, name),
        kept,
      ),
    };
  };
  const piles = [
    ...(look.under ? [pile(look.under, true)] : []),
    ...(look.pieces ? [pile(look.pieces, false)] : []),
    ...(look.herbs ? [pile(look.herbs, false, true)] : []),
  ];

  let known = "";
  const draw = (next: TartState, t = 0) => {
    Object.assign(s, next);
    now = t;
    const moving = s.fill > 0 && s.fill < 0.999 ? t : 0;
    const key = [s.form, s.fill, s.bake, s.set, s.gloss, s.lines, moving].map((n) => n.toFixed(3)).join();
    if (key !== known) {
      known = key;
      crust.reshape(kind === "moule" ? shell : body, kind === "moule" ? shellPaint : bodyPaint);
      if (pool && poolMesh) {
        poolMesh.visible = s.fill > 0.01;
        if (poolMesh.visible) pool.reshape(inside, insidePaint);
      }
      for (const face of faces) face();
    }
    for (const { under, tint, swarm, melts } of piles) {
      const k = under ? s.under : s.pieces;
      swarm.draw((bit, q) => {
        // One after the other: `k` runs through them all.
        const own = clamp((k * 1.12 - bit.t0) / 0.12);
        const d = Math.hypot(bit.at.x, bit.at.z);
        const w = Math.atan2(-bit.at.z, bit.at.x);
        const ground = under
          ? bit.luck > 0.45 && kind === "moule"
            ? Math.max(floor, topOf(d, w) - 0.05)
            : floor
          : topOf(Math.min(d, R - 0.06), w);
        q.p.y += ground;
        if (under) dropBit({ ...bit, t0: 0 }, q, k >= 1 ? 9 : own * 0.5);
        else q.p.y += 0.8 * Math.pow(1 - own, 2);
        q.s *= own <= 0 ? 0 : smooth(clamp(own * 3));
        const heat = Math.max(s.set, s.torch * (0.5 + 0.7 * bit.luck));
        tint(q.c, heat, bit.luck);
        if (melts) {
          q.s *= 1 + 0.35 * s.set;
          q.p.y -= 0.05 * s.set;
        }
      });
    }
  };
  draw({});
  return { draw, topOf };
}
/** The progress of an act from its moment. */
export const during = (t: number, m: readonly [number, number] | null, lead = 0.7, tail = 1) =>
  m ? span(t, m[0] + lead, m[1] - tail) : 1;
