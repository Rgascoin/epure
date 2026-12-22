import { Color, Group, type MeshPhysicalMaterial, Quaternion, Vector3 } from "three";
import { type Food, type FoodName, food } from "../foods";
import {
  type Bit,
  Swarm,
  bubbles,
  disc,
  dropBit,
  flames,
  grains,
  pool,
  spatter,
  steam,
  stirBit,
  stream,
  tilt,
} from "../fx";
import { grid } from "../geometry";
import type { Kit } from "../kit";
import { TAU, clamp, easeInOut, fbm, hold, lerp, noise, phase, scatter, seeded, smooth, span } from "../math";
import { CUP, PAN, POT, RING, bowl, burner, cup, linen, pan, pot } from "../props/cookware";
import { pepperMaterial } from "../props/ingredients";
import { LIES } from "../props/shapes";
import { MANNERS, cookTint, pieceGeometry, pieceMaterial } from "../props/pieces";
import { flask } from "../props/wholes";
import { bottle, jug, knife, mill, mixer, spatula, whisk } from "../props/tools";
import { type Cue, type Pieces, type VesselScene, cuesOf, isBowl, isPlated, piecesOf } from "../script";
import type { SceneBuilder, Shot } from "../types";
import { ROOM, follow, room } from "./common";

/**
 * A pan, a pot or a bowl, and everything that can happen in it. The scene is
 * the sum of its cues (lib/film/script.ts): pieces fall, liquids are poured,
 * things cook, are stirred, reduce, become a batter.
 */

interface Vessel {
  /** Height of its base above the table; inner floor; inner radius at the floor and at the brim; depth. */
  base: number;
  floor: number;
  low: number;
  high: number;
  depth: number;
  /** Height of the liquid for a level of 1. */
  brim: number;
}

const VESSELS: Record<VesselScene["set"], Vessel> = {
  sauteuse: { base: RING, floor: 0.07, low: PAN.radius - 0.15, high: PAN.radius, depth: PAN.wall, brim: 0.17 },
  casserole: {
    base: RING,
    floor: 0.07,
    low: POT.radius - 0.07,
    high: POT.radius - 0.05,
    depth: POT.height,
    brim: 1.11,
  },
  saladier: { base: 0, floor: 0.08, low: 0.62, high: 1.32, depth: 0.95, brim: 0.72 },
  assiette: { base: 0, floor: 0.06, low: 0.63, high: 1.5, depth: 0.42, brim: 0.3 },
  tasse: { base: 0, floor: 0.08, low: CUP.r * 0.75, high: CUP.r - 0.03, depth: CUP.h, brim: 0.74 },
  // The bowl rests on the rim of the pot.
  "bain-marie": { base: RING + POT.height - 0.36, floor: 0.08, low: 0.62, high: 1.32, depth: 0.95, brim: 0.72 },
};

const listOf = (p: Pieces | Pieces[] | undefined) => (p ? (Array.isArray(p) ? p : [p]) : []);

const blendTone = new Color();
const coatTone = new Color();
const tossed = new Quaternion();
const across = new Vector3(0, 0, 1);

/** What falls as powder rather than in pieces. */
const isPowder = (f: Food) => !f.piece && f.whole === "poudre";

interface Pile {
  name: FoodName;
  food: Food;
  swarm: Swarm;
  tint: ReturnType<typeof cookTint>;
  /** Height of its lowest piece; the tint that turns it into a given colour. */
  low: number;
  rides: (i: number) => boolean;
  coated: (to: Color) => Color;
  /** When its first piece falls, and how done it is then. */
  from: number;
  done: number;
}

export const vessel =
  (script: VesselScene): SceneBuilder =>
  (kit, marks) => {
    const { cues } = cuesOf(script);
    const kind = script.set;
    const V = VESSELS[kind];
    const inBowl = isBowl(kind);
    const plated = isPlated(kind);
    const stove = kind !== "saladier" && !plated;
    const zoom = script.scale ?? 1;
    const group = new Group();
    const end = marks[marks.length - 1];
    const each = <K extends keyof Cue>(k: K) => cues.filter((c) => c[k] !== undefined);

    /* ------------------------------ what it is ------------------------------ */
    const ring = new Group();
    if (!stove) {
      const cloth = linen(kit, 3.1, 2.3);
      cloth.rotation.y = 0.3;
      kit.cast(cloth, group, 0);
    } else {
      ring.add(burner(kit));
      kit.cast(ring, group, 0);
    }
    if (kind === "bain-marie") {
      const under = pot(kit);
      under.position.y = RING;
      kit.cast(under, group, 0.05);
    }
    const body = new Group();
    body.position.y = V.base;
    body.add(
      kind === "sauteuse"
        ? pan(kit)
        : kind === "casserole"
          ? pot(kit)
          : kind === "tasse"
            ? cup(kit)
            : kind === "assiette"
              ? bowl(kit, V.high, V.depth, "#f3ead9", "#f8f1e4")
              : bowl(kit, V.high + 0.08, V.depth, "#5f7f86"),
    );
    kit.cast(body, group, 0.12);
    /** Inner radius at a height, a little inside the wall. */
    const radius = (y: number) => {
      const k = clamp((y - V.floor) / V.depth);
      return lerp(V.low, V.high, inBowl ? Math.pow(k, 0.58) : kind === "assiette" ? Math.pow(k, 0.365) : k) - 0.03;
    };

    /* ----------------------------- how done it is --------------------------- */
    const cooking = each("cook");
    const doneness = (from: number, start: number, t: number) => {
      let k = start;
      for (const c of cooking)
        if (c.to > from) k = lerp(k, Math.max(k, c.cook!), span(t, Math.max(from + 0.5, c.from), c.to - 0.15));
      return k;
    };
    /** Warmed gently, a liquid does not bubble; from 0.6 on, it boils. */
    const boil = smooth(span(Math.max(0, ...cooking.map((c) => c.cook!), each("reduce").length ? 1 : 0), 0.4, 0.6));
    const heats = [...cooking, ...each("reduce")];
    const lit = stove ? (heats[0]?.from ?? 0.7) : 1e6;
    /** Off the heat, until something cooks again. */
    const offs = each("off").map((c) => ({ from: c.from, to: heats.find((h) => h.from > c.from)?.from ?? 1e6 }));
    const hot = (t: number) =>
      stove
        ? smooth(span(t, lit, lit + 0.9)) *
          offs.reduce((k, o) => k * (1 - hold(t, o.from, o.from + 0.6, o.to, o.to + 0.7)), 1)
        : 0;
    /** Cream on boiling sugar: it rises at once, then falls back. */
    const foams = each("foam");
    const foam = (t: number) =>
      foams.reduce((m, c) => Math.max(m, hold(t, c.from + 1, c.from + 1.5, c.to - 0.6, c.to + 0.5)), 0);

    /* -------------------------------- liquids ------------------------------- */
    const held = (script.holds ?? []).flatMap((h) => ("pour" in h ? [h] : []));
    const pours = each("pour");
    const first = held[0]?.pour ?? pours.find((c) => food(c.pour!).liquid)?.pour;
    const level = (t: number) => {
      let l = held[0]?.level ?? 0;
      for (const c of cues) {
        if (c.pour && !c.swirl) l = lerp(l, Math.max(l, c.level ?? 0.9), smooth(span(t, c.from + 1, c.to)));
        if (c.reduce !== undefined) l = lerp(l, l * c.reduce, smooth(span(t, c.from, c.to)));
      }
      return l;
    };
    const natural = first ? food(first).liquid : undefined;
    const juice = natural && script.colour ? { ...natural, colour: script.colour, opacity: 0.97 } : natural;
    /** Colour of what is poured: a soup that comes in a jug is a soup. */
    const pouring = (name: FoodName) =>
      script.colour && name === first ? script.colour : (food(name).liquid?.colour ?? food(name).raw);
    const top = (t: number) => V.floor + 0.02 + V.brim * (level(t) + 0.17 * foam(t));
    const liquidMaterial =
      juice &&
      kit.mat(`liquid ${first} ${script.colour ?? ""}`, () => ({
        color: juice.colour,
        roughness: 0.06,
        transparent: juice.opacity < 1,
        opacity: juice.opacity,
        clearcoat: 1,
        side: 2,
        depthWrite: juice.opacity > 0.9,
        envMapIntensity: 1.25,
      }));
    // Clear water in a bowl is a surface like that of a pot; anything else makes a batter.
    const clear = inBowl && Boolean(held[0] && juice && juice.opacity < 0.9 && !script.colour);
    const surface = (!inBowl || clear) && liquidMaterial ? pool(kit, body, 1, liquidMaterial, 28) : null;
    const boilings =
      surface &&
      bubbles(
        kit,
        body,
        kit.mat("bubble", () => ({
          color: "#f4fbfa",
          roughness: 0.05,
          transparent: true,
          opacity: 0.55,
          clearcoat: 1,
          depthWrite: false,
        })),
        70,
        (_, r) => {
          const [a, d] = [r() * TAU, Math.sqrt(r()) * (V.low - 0.07)];
          return [Math.cos(a) * d, 0, Math.sin(a) * d];
        },
        kind === "casserole" ? 0.062 : 0.045,
      );
    const jets = pours.map((c, i) => {
      const f = food(c.pour!);
      const from = f.liquid?.from ?? "pichet";
      const holder = new Group();
      if (from !== "bouteille") holder.add(jug(kit, pouring(c.pour!)));
      else if (c.pour === "vin blanc" || c.pour === "vin rouge") holder.add(bottle(kit, c.pour === "vin rouge"));
      else {
        // Its mouth at the origin, like the others.
        const plain = flask(kit, c.pour!, true);
        plain.position.y = -1.72;
        holder.add(plain);
      }
      kit.cast(holder, group, c.from, c.to + 0.3);
      const material = kit.mat(`thread ${c.pour} ${pouring(c.pour!)}`, () => ({
        color: new Color(pouring(c.pour!)).lerp(new Color("#ffffff"), 0.25),
        emissive: pouring(c.pour!),
        emissiveIntensity: script.colour ? 0.5 : 0.18,
        roughness: 0.04,
        transparent: (f.liquid?.opacity ?? 1) < 0.9,
        opacity: Math.max(0.8, f.liquid?.opacity ?? 1),
        clearcoat: 1,
      }));
      return { c, holder, from, thread: stream(kit, body, material), mouth: new Vector3(), side: i % 2 ? 1 : -1 };
    });

    /** Cream on a soup: a ribbon that winds from the middle outwards, as the jug turns. */
    const swirls = each("swirl").map((c) => {
      const wide = kind === "tasse" ? 0.3 : 0.62;
      const spot = (u: number): [number, number] => {
        const a = 0.6 + u * TAU * 2.1;
        const r = wide * (0.1 + 0.9 * u);
        return [Math.cos(a) * r, -Math.sin(a) * r];
      };
      const grown = (t: number) => span(t, c.from + 0.95, c.to - 0.1);
      const at = (k: number, y: number) => (u: number, v: number) => {
        const [x, z] = spot(u * k);
        const d = Math.hypot(x, z) || 1;
        const w =
          (v - 0.5) *
          wide *
          0.24 *
          (0.7 + 0.6 * noise(u * 9, 4)) *
          Math.pow(Math.sin(Math.PI * clamp(u * 0.94 + 0.05)), 0.4);
        return [x + (x / d) * w, y + 0.008 + 0.012 * (1 - Math.pow(2 * v - 1, 2)), z + (z / d) * w] as [
          number,
          number,
          number,
        ];
      };
      const geometry = grid(120, 6, at(0, 0));
      const mesh = kit.mesh(
        geometry,
        kit.mat(`swirl ${c.pour}`, () => ({ color: pouring(c.pour!), roughness: 0.25, clearcoat: 0.8, side: 2 })),
        body,
        false,
      );
      mesh.renderOrder = 5;
      return {
        c,
        tip: (t: number) => {
          const [x, z] = spot(grown(t));
          return new Vector3(x, 0, z);
        },
        draw(t: number, y: number) {
          const k = grown(t);
          mesh.visible = k > 0.01;
          if (mesh.visible) geometry.reshape(at(k, y));
        },
      };
    });

    /* --------------------------------- pieces ------------------------------- */
    let heap = 0;
    let seed = 3;
    const area = Math.PI * Math.pow(Math.max(0.7, V.low - 0.15), 2);
    const piles: Pile[] = [];
    const snows: Array<(t: number) => void> = [];
    const powders: Array<{ from: number; colour: Color; x: number; z: number; r: number; h: number }> = [];
    const pile = (p: Pieces, from: number, to: number, done: number, own?: number) => {
      const { food: name, n } = piecesOf(p);
      const f = food(name);
      const s = own ?? seed;
      seed++;
      if (isPowder(f)) {
        const a = s * 2.4;
        powders.push({
          from,
          colour: new Color(f.raw),
          x: Math.cos(a) * 0.3,
          z: Math.sin(a) * 0.26,
          r: 0.34 + 0.2 * (f.size ?? 1),
          h: 0.34 * (f.size ?? 1),
        });
        snows.push(
          grains(
            kit,
            body,
            kit.mat(`grain ${name}`, () => ({ color: f.raw, roughness: 0.9 })),
            150,
            {
              from: new Vector3(Math.cos(a) * 0.3, 2.3, Math.sin(a) * 0.26),
              spread: 0.26,
              floor: V.floor + 0.12,
              t0: from,
              t1: from + 0.8,
              size: name === "sucre" ? 0.02 : 0.026,
            },
          ),
        );
        return;
      }
      if (!f.piece) return;
      const m = MANNERS[f.piece];
      const raw = new Color(f.raw);
      const rand = seeded(s);
      const size = (f.size ?? 1) * zoom;
      const deepWater = kind === "casserole" && held.length > 0;
      // Butter floats on what is in the pot when it falls.
      const floats = deepWater && (name === "beurre" || name === "vanille");
      const there = plated ? level(from) : 0;
      const reach =
        (there > 0.03 ? 0.5 : 1) *
        Math.max(
          0.25,
          radius(V.floor + heap + 0.1) - (m.margin - (f.piece === "feuille" ? -0.12 : 0.12)) * Math.min(1.1, size),
        );
      // On a plate, what comes after the soup lies on it.
      const lie = there > 0.03 ? top(from) + m.lift * size * 0.45 + heap * 0.3 : V.floor + m.lift * size + heap;
      const layers = Math.max(1, n / 2.2);
      const low = Math.round(n * 0.45);
      const spots = deepWater
        ? [...scatter(low, reach - 0.05, rand), ...scatter(n - low, reach, rand)]
        : scatter(n, reach, rand);
      const alone = n === 1 && (f.piece in LIES || f.piece === "flan");
      // Piled up: the large ones in the middle, one on the other; the small ones strewn on them.
      if (script.stack || alone)
        spots.splice(
          0,
          n,
          ...(m.volume >= 0.02 && f.piece in LIES
            ? spots.map((): [number, number] => [(rand() - 0.5) * 0.05, (rand() - 0.5) * 0.05])
            : scatter(n, 0.34 * zoom, rand)),
        );
      const piled = script.stack && f.piece in LIES;
      const stackAt = heap;
      const bits: Bit[] = spots.map(([x, z], i) => ({
        shape: i % 4,
        at: new Vector3(
          x,
          script.fry
            ? top(0) + 0.02 * size
            : script.stack
              ? V.floor + stackAt + m.lift * size + (piled ? m.step * size * i : m.step * size * Math.floor(i / 6))
              : floats
                ? top(to + 0.5) + 0.03
                : deepWater
                  ? i < low
                    ? V.floor + m.lift * size
                    : top(0) - (script.chunky ? 0.03 : 0.2) * size
                  : lie + m.step * size * Math.floor(i / layers),
          z,
        ),
        turn:
          alone && !script.stack ? new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), 0.25) : tilt(rand, m.lean),
        size: size * (f.piece === "patate" ? 0.72 + rand() * 0.1 : 0.88 + rand() * 0.24),
        t0: from < 0 ? -9 : lerp(from, to, i / n),
        from: 3 * (0.9 + rand() * 0.25),
        luck: rand(),
      }));
      if (script.stack) heap += piled ? m.step * size * n : m.step * size * Math.ceil(n / 6) * 0.6;
      else if (!deepWater) heap += (n * m.volume * size * size * size) / area / 2;
      piles.push({
        name,
        food: f,
        swarm: new Swarm(
          kit,
          body,
          [1, 2, 3, 4].map((k) => pieceGeometry(name, k)),
          pieceMaterial(kit, name),
          bits,
        ),
        tint: cookTint(f),
        low: lie,
        // In a stew, these come up with the sauce; the others stay at the bottom.
        rides: (i: number) => f.piece === "oeuf plat" || (deepWater ? i >= low : i % 2 === 0),
        // Pieces are painted with their raw colour: the tint is what brings it to the other one.
        coated: (to) =>
          coatTone.setRGB(to.r / Math.max(raw.r, 0.02), to.g / Math.max(raw.g, 0.02), to.b / Math.max(raw.b, 0.02)),
        from,
        done,
      });
    };
    for (const h of script.holds ?? []) if ("add" in h) pile(h.add, -9, -8, h.done ?? 0, h.seed);
    for (const c of cues)
      for (const p of listOf(c.add))
        pile(p, c.from, c.to - 0.05, c.done ?? (plated && !p.startsWith("beurre") ? 1 : 0));
    for (const c of cues) if (c.sprinkle === "persil") pile("persil*26", c.from, c.to, 0);

    /** In a pot, a powder stands in a heap until it is mixed or dissolved. */
    const heaps = inBowl
      ? []
      : powders.map((p) => {
          const r = p.r * 1.25;
          const mesh = kit.mesh(
            grid(
              14,
              40,
              (u, v) => {
                const [x, z] = [Math.cos(v * TAU) * u * r, -Math.sin(v * TAU) * u * r];
                return [x, p.h * 1.5 * Math.exp(-u * u * 3.2) * (1 + 0.16 * (fbm(x * 6 + 2, z * 6) - 0.5)) - 0.03, z];
              },
              { wrap: true, flat: true },
            ),
            kit.food(`heap #${p.colour.getHexString()}`, {
              color: `#${p.colour.getHexString()}`,
              rough: 0.95,
              relief: 0.8,
              cells: 40,
            }),
            body,
          );
          const melt = cues.find((c) => (c.blend || c.cook !== undefined) && c.to > p.from + 1);
          return (t: number, y: number) => {
            const k = smooth(span(t, p.from + 0.25, p.from + 1)) * (melt ? 1 - phase(t, melt.from, melt.to - 0.5) : 1);
            mesh.visible = k > 0.01;
            mesh.position.set(p.x * 0.4, V.floor, p.z * 0.4);
            // It stands on the bottom and comes out of the liquid.
            mesh.scale.set(0.7 + 0.3 * k, Math.max(0.01, k * (1 + (y - V.floor) * 1.6)), 0.7 + 0.3 * k);
          };
        });

    /* --------------------------------- batter ------------------------------- */
    const flips = each("flip");
    const blends = each("blend");
    const coats = each("coat").map((c) => ({ c, colour: new Color(c.coat) }));
    const batter =
      inBowl && !clear
        ? batterOf(kit, body, {
            powders,
            blends,
            pours,
            rises: each("rise"),
            firms: each("firm"),
            pieces: piles.map((p) => p.name),
            held,
            colour: script.colour,
            radius,
            floor: V.floor,
            brim: V.brim,
          })
        : null;

    /* ---------------------------------- hands ------------------------------- */
    const stirs = cues.filter((c) => c.stir || c.coat || (c.blend && inBowl));
    const blending = script.tool === "mixeur";
    const whisking = inBowl ? script.tool !== "spatule" : script.tool === "fouet";
    const tool = blending ? mixer(kit) : whisking ? whisk(kit) : spatula(kit);
    const holder = new Group();
    holder.add(tool);
    if (stirs.length) kit.cast(holder, group, stirs[0].from - 0.25, stirs[stirs.length - 1].to + 0.4);
    const turnsOf = (c: Cue) => (c.stir ?? 2.6) * TAU;
    const turned = (t: number) =>
      stirs.reduce((sum, c) => sum + easeInOut(span(t, c.from + 0.1, c.to - 0.1)) * turnsOf(c), 0);
    const active = (t: number) =>
      stirs.reduce((m, c) => Math.max(m, hold(t, c.from - 0.05, c.from + 0.3, c.to - 0.2, c.to + 0.15)), 0);
    const lean = new Quaternion();
    const up = new Vector3();
    const swing = (angle: number, lift: number, y: number) => {
      const r = inBowl ? 0.42 : kind === "casserole" ? 0.5 : 0.66;
      holder.position.set(Math.cos(angle) * r, V.base + y + lift * 1.1, -Math.sin(angle) * r);
      // The handle stays on the same side, as in a hand; only the blade goes round.
      up.set(
        1.15 - Math.cos(angle) * 0.35,
        kind === "casserole" ? 2.6 : 1.75,
        0.75 + Math.sin(angle) * 0.35,
      ).normalize();
      // A blender is held upright, its bell on the bottom.
      if (blending) up.set(0.42 - Math.cos(angle) * 0.12, 2, 0.3 + Math.sin(angle) * 0.12).normalize();
      else if (inBowl) up.set(0.62 - Math.cos(angle) * 0.2, 2, 0.45 + Math.sin(angle) * 0.2).normalize();
      tool.quaternion.copy(lean.setFromUnitVectors(new Vector3(0, 1, 0), up));
      tool.rotateY(-angle * (inBowl ? 1.6 : 0.35));
    };

    const pinches = each("sprinkle")
      .filter((c) => c.sprinkle !== "persil")
      .map((c) => {
        const pepper = c.sprinkle === "poivre";
        const fine = c.sprinkle === "épices";
        const f = food(c.sprinkle!);
        const holderOf = new Group();
        const grinder = pepper ? mill(kit) : null;
        if (grinder) {
          holderOf.add(grinder);
          // It makes room for what comes next in the same chapter.
          const busy = cues.some((o) => o.chapter === c.chapter && o.from >= c.to - 0.01);
          kit.cast(holderOf, group, c.from - 0.4, busy ? c.to + 0.1 : Math.max(c.to + 0.6, end));
        }
        const height = kind === "casserole" ? 2.9 : 1.55;
        const floor = kind === "casserole" ? top(c.to) : V.floor + 0.14 + heap * 2;
        const fallOf = grains(
          kit,
          body,
          pepper
            ? pepperMaterial(kit)
            : kit.mat(`grain ${c.sprinkle}`, () => ({ color: f.raw, roughness: 0.4, clearcoat: 0.4 })),
          pepper ? 90 : fine ? 170 : 70,
          {
            from: new Vector3(pepper ? -0.35 : 0.15, pepper ? 1.35 : height, 0.05),
            spread: pepper ? 0.7 : 0.45,
            floor,
            t0: c.from + (pepper ? 0.25 : 0),
            t1: c.to,
            size: pepper ? 0.013 : fine ? 0.014 : 0.026,
            rest: kind !== "casserole" && c.sprinkle !== "sel",
          },
        );
        return { c, holderOf, grinder, fallOf };
      });

    const pokes = each("poke").map((c) => {
      const blade = knife(kit, 1.15);
      const hand = new Group();
      blade.rotation.set(0, 0, Math.PI / 2 - 0.28);
      // The point of the blade is the origin of the hand.
      blade.position.set(0.02, 0.6, 0);
      hand.add(blade);
      hand.rotation.y = 0.5;
      kit.cast(hand, body, c.from - 0.05);
      const bits = piles.flatMap((p) => p.swarm.bits);
      const high = Math.max(...bits.map((b) => b.at.y)) - 0.12;
      const target = bits.reduce((a, b) => (b.at.y >= high && (a.at.y < high || b.at.z > a.at.z) ? b : a));
      return { c, hand, target };
    });

    /* ----------------------------------- air -------------------------------- */
    const fire = !stove
      ? null
      : flames(kit, ring, 0.27, kind === "sauteuse" ? 0.62 : 0.45, kind === "sauteuse" ? 40 : 30);
    const mist =
      script.cold || (!stove && !plated)
        ? null
        : steam(kit, body, [0, kind === "casserole" ? 1.05 : 0.3, 0], 2.6, 3, 3);
    // Egg whites and cream rise without a bubble: only a dough has them.
    const swelling = each("rise").some((c) => c.firm === undefined)
      ? bubbles(
          kit,
          body,
          kit.mat("dough bubble", () => ({ color: "#efe0c0", roughness: 0.35, clearcoat: 0.5 })),
          60,
          (_, r) => {
            const [a, d] = [r() * TAU, Math.sqrt(r()) * 0.95];
            return [Math.cos(a) * d, 0, Math.sin(a) * d];
          },
          0.05,
        )
      : null;
    const drips = jets.map(({ c, side }) =>
      c.drip
        ? grains(
            kit,
            body,
            kit.mat(`drop of ${c.pour}`, () => ({ color: food(c.pour!).raw, roughness: 0.08, clearcoat: 1 })),
            Math.round((c.to - c.from) * 5),
            {
              from: new Vector3(side * 0.33, 1.9, 0.05),
              spread: 0.02,
              floor: 0.2,
              t0: c.from + 0.9,
              t1: c.to - 0.1,
              size: 0.048,
            },
          )
        : null,
    );
    const fatty = piles.some((p) => p.name === "lardons" || p.name === "beurre") || first === "huile";
    const grease =
      stove && !inBowl && fatty && !(kind === "casserole" && held.length)
        ? kit.mesh(
            disc((kind === "casserole" ? POT.radius : PAN.radius) - 0.17),
            kit.mat(`fat ${kind}`, () => ({
              color: "#ffdc92",
              roughness: 0.08,
              transparent: true,
              opacity: kind === "casserole" ? 0.5 : 0.08,
              clearcoat: 1,
              depthWrite: false,
            })),
            body,
            false,
          )
        : null;
    const jumps =
      kind === "sauteuse"
        ? spatter(
            kit,
            body,
            kit.mat("drop", () => ({ color: "#f0c25e", roughness: 0.1, clearcoat: 1 })),
            PAN.radius - 0.35,
            0.2,
          )
        : null;

    /* --------------------------------- picture ------------------------------ */
    const shots = framing(script, cues, end);
    const wet = kind === "casserole" && Boolean(surface);

    return {
      group,
      update(t) {
        const heat = hot(t);
        const angle = 0.4 + turned(t);
        const force = active(t);
        fire?.(t, !stove ? 0 : smooth(span(t, 0.65, 1)) * (each("reduce").length ? 1.25 : 1));

        const y = top(t);
        const splash = piles.reduce(
          (m, p) =>
            m + (wet ? p.swarm.bits.reduce((k, b) => k + Math.exp(-Math.pow((t - b.t0 - 0.62) / 0.16, 2)), 0) : 0),
          0,
        );
        const share = level(t);
        surface?.(
          t,
          y,
          wet
            ? clamp(0.12 + heat * boil * 0.85 + splash * 0.7, 0, 1.6)
            : plated
              ? 0.05
              : // A thin film of oil ripples no deeper than itself: below, the pan would show through.
                Math.min(0.35 + 0.55 * heat, Math.max(0, y - V.floor - 0.008) / 0.09),
          share > 0.03,
          radius(y) - (wet || plated ? 0 : 0.05),
        );
        boilings?.(t, Math.max(heat * boil * clamp(Math.max(share * 1.6, 0.35)), foam(t)), y + 0.01);
        for (const h of heaps) h(t, y);

        for (const p of piles) {
          const cook = doneness(p.from, p.done, t);
          const mixed = batter ? batter.mixed(t, p.from) : 0;
          p.swarm.draw((bit, look, i) => {
            dropBit(bit, look, t);
            if (script.chunky && !inBowl && !plated && p.rides(i))
              look.p.y += Math.max(0, top(t) + (p.food.piece === "oeuf plat" ? 0.05 : -0.03) * bit.size - bit.at.y);
            look.s *= (1 - (p.food.shrink ?? 0) * cook) * (1 + (p.food.puff ?? 0) * smooth(clamp(cook * 1.25)));
            for (const c of flips)
              if (c.from > bit.t0) {
                const k = clamp((t - c.from - 0.12 * bit.luck) / 0.85);
                look.p.y += 1.5 * k * (1 - k) * 1.6;
                look.q.premultiply(tossed.setFromAxisAngle(across, easeInOut(k) * Math.PI));
              }
            // In a hot pan, butter is soon gone; in a hot sauce, it melts as it is stirred.
            if ((p.name === "beurre" || p.name === "chocolat") && !inBowl)
              look.s *=
                1 -
                Math.max(
                  p.name === "beurre" ? smooth(clamp(cook / 0.22)) : 0,
                  ...blends.map((b) => (b.from > p.from ? smooth(span(t, b.from + 0.2, b.to - 0.7)) : 0)),
                );
            // Under the blades, everything is soon part of the soup.
            if (blending && !inBowl)
              for (const b of blends)
                if (b.from > bit.t0)
                  look.s *= 1 - smooth(clamp(span(t, b.from + 0.4, b.to - 0.6) * 1.7 - bit.luck * 0.7));
            p.tint(look.c, cook, bit.luck);
            for (const k of coats)
              if (k.c.to > bit.t0)
                look.c.lerp(
                  p.coated(k.colour),
                  smooth(clamp(span(t, k.c.from + 0.3, k.c.to - 0.5) * 1.7 - bit.luck * 0.7)),
                );
            if (wet) {
              const free = smooth(span(t, bit.t0 + 0.5, bit.t0 + 1.2));
              look.p.y += free * (0.03 + heat * 0.05) * (noise(t * 1.7, bit.luck * 50) - 0.5) * 2;
              look.p.x += free * heat * 0.05 * (noise(t * 1.3, bit.luck * 90) - 0.5) * 2;
            } else if (!inBowl) {
              // It quivers on the hot iron.
              look.p.y +=
                smooth(span(t, Math.max(p.from + 1.2, lit), Math.max(p.from + 1.7, lit + 0.5))) *
                0.012 *
                noise(t * 22, bit.luck * 70);
              if (p.food.piece === "lamelle") look.p.y -= 0.05 * cook;
            }
            if (batter) {
              // Pieces rest on the batter, then melt into it.
              const s = clamp((t - bit.t0 - 0.5) / 0.3);
              // A lot of them make a heap, higher in its middle, that sinks as it melts.
              const stack =
                p.swarm.bits.length > 12 ? (bit.at.y - p.low) * (coats.length ? 1.7 : 1.15) * (1 - mixed) : 0;
              const dome = Math.max(0.15, 1.25 - Math.hypot(look.p.x, look.p.z));
              look.p.y = lerp(look.p.y, batter.height(look.p.x, look.p.z, t) + 0.05 * look.s + stack * dome, s);
              look.p.y -= mixed * 0.25;
              look.s *= 1 - smooth(mixed);
            }
            if (turned(t) > 0 && bit.t0 + 0.6 < t) stirBit(bit, look, angle, turned(t), Math.max(force, 0.0001));
            for (const k of pokes)
              if (bit === k.target)
                look.p.y -= 0.06 * hold(t, k.c.from + 0.95, k.c.from + 1.25, k.c.from + 1.6, k.c.from + 1.9);
          });
        }
        batter?.draw(t, angle, force);
        swelling?.(
          t,
          each("rise").reduce((m, c) => Math.max(m, smooth(span(t, c.from + 0.8, c.to))), 0) * (1 - 0.8 * force),
          batter?.height(0.5, 0, t) ?? 0,
        );
        if (liquidMaterial && !batter) {
          liquidMaterial.color.set(juice!.colour);
          liquidMaterial.opacity = juice!.opacity;
          for (const b of blends) {
            const k = smooth(span(t, b.from + 0.2, b.to - 0.2));
            liquidMaterial.color.lerp(blendTone.set(b.blend!), k);
            liquidMaterial.opacity = lerp(liquidMaterial.opacity, 0.97, k);
          }
        }
        for (const snow of snows) snow(t);
        for (const s of swirls) s.draw(t, y);

        for (const { c, holder: h, from, thread, mouth, side } of jets) {
          const tip = hold(t, c.from + 0.3, c.from + 0.85, c.to - 0.2, c.to + 0.25);
          const rise = kind === "casserole" ? 0.95 : inBowl ? 0.55 : kind === "tasse" ? 0.35 : 0;
          const bottled = from === "bouteille";
          const x = side * (c.drip ? 0.35 : bottled ? 1 : 0.55);
          h.position.set(x + side * 0.25 * (1 - tip), V.base + (bottled ? 1.75 : 1.35) + rise + 0.45 * (1 - tip), 0.05);
          h.rotation.set(0, side > 0 ? Math.PI : 0, bottled ? lerp(-0.35, -1.98, tip) : lerp(0, -1.02, tip));
          mouth.set(h.position.x - side * 0.02, h.position.y - V.base - 0.02, h.position.z);
          const floor = batter ? batter.height(0, 0, t) : Math.max(y - 0.02, 0.2);
          drips[jets.findIndex((j) => j.c === c)]?.(t);
          if (!c.drip)
            thread(
              t,
              mouth,
              c.swirl
                ? swirls.find((s) => s.c === c)!.tip(t)
                : new Vector3(-side * (kind === "tasse" ? 0.05 : bottled ? 0.55 : 0.4), 0, 0.05),
              plated ? y : floor,
              span(t, c.from + 0.8, c.from + 1.05),
              span(t, c.to - 0.15, c.to + 0.05),
            );
        }

        if (stirs.length)
          swing(
            angle,
            1 - force,
            inBowl && batter ? batter.height(0.4, 0, t) - 0.28 : blending ? 0.24 : kind === "casserole" ? 0.55 : 0.1,
          );
        for (const { c, holderOf, grinder, fallOf } of pinches) {
          fallOf(t);
          if (!grinder) continue;
          holderOf.position.set(-0.35, V.base + 1.45 + (kind === "casserole" ? 1 : 0), 0);
          holderOf.rotation.z = -0.12;
          (grinder.userData.head as Group).rotation.y = Math.sin(smooth(span(t, c.from + 0.1, c.to + 0.2)) * 14) * 0.9;
        }
        for (const { c, hand, target } of pokes) {
          const down = phase(t, c.from + 0.65, c.from + 1.25);
          hand.position.set(target.at.x, lerp(2.3, target.at.y + 0.16, down), target.at.z);
          hand.position.y -= 0.2 * hold(t, c.from + 1, c.from + 1.3, c.from + 1.6, c.from + 1.95);
        }

        const cooked = smooth(span(t, lit + 0.1, lit + 3.5));
        if (grease) {
          grease.position.y = 0.074 + 0.018 * cooked;
          grease.scale.setScalar(Math.max(0.01, cooked));
          grease.visible = cooked > 0.02;
        }
        jumps?.(
          t,
          kind === "sauteuse" && share < 0.05 ? smooth(span(t, lit, lit + 0.8)) * (0.4 + 0.6 * (1 - force)) : 0,
        );
        // Something cold on hot iron: a burst of steam.
        const burst =
          kind === "sauteuse"
            ? pours.reduce((m, c) => Math.max(m, hold(t, c.from + 1.05, c.from + 1.65, c.to + 1.1, c.to + 3.1)), 0)
            : 0;
        mist?.(t, plated ? 0.5 * smooth(clamp(share * 8)) : (wet ? 0.95 : 0.42) * heat + 1.05 * burst + 1.3 * foam(t));
      },
      camera: follow(shots),
      mood: () =>
        room(
          ROOM[
            script.room ??
              (kind === "sauteuse" ? "ochre" : kind === "casserole" ? "sage" : kind === "bain-marie" ? "sky" : "cream")
          ],
        ),
      locate(id, out) {
        const p = piles.find((q) => q.name === id);
        const jet = jets.find((j) => j.c.pour === id);
        if (jet) out.set(jet.holder.position.x + jet.side * -0.32, jet.holder.position.y - 0.65, 0.05);
        else if (id === "sel" || id === "poivre")
          out.set(id === "sel" ? 0.2 : -0.35, V.base + (kind === "casserole" ? 2.1 : 1.3), 0.1);
        else if (p) {
          const near = p.swarm.bits.reduce((a, b) => (b.at.z + b.at.x * 0.4 > a.at.z + a.at.x * 0.4 ? b : a));
          out.set(near.at.x * 0.9, V.base + near.at.y + 0.05, near.at.z * 0.9);
        } else out.set(0.55, V.base + top(0) + 0.05, 0.62);
      },
    };
  };

/** The camera: wide when something arrives, close when something changes, drifting from left to right all along. */
function framing(script: VesselScene, cues: Cue[], end: number): Array<[number, Shot]> {
  const kind = script.set;
  const y =
    kind === "casserole"
      ? 0.72
      : kind === "bain-marie"
        ? 1.12
        : kind === "saladier"
          ? -0.05
          : kind === "tasse"
            ? 0.02
            : kind === "assiette"
              ? -0.22
              : 0;
  const size =
    kind === "casserole"
      ? 1.06
      : kind === "bain-marie"
        ? 1.32
        : kind === "saladier"
          ? 1.08
          : kind === "tasse"
            ? 0.86
            : 1;
  const turn = (t: number) => lerp(-20, 16, t / end);
  const shot = (t: number, name: "open" | "add" | "close" | "tall" | "poke"): Shot => {
    const [h, elevation, width, height] = {
      open: [0.6, 34, 4.4, 3],
      add: [0.62, 42, 3.8, 2.85],
      close: [0.56, 48, 3, 2.35],
      tall: [1.12, 32, 4.5, 3.45],
      poke: [0.74, 47, 3.3, 2.65],
    }[name];
    return {
      target: [name === "tall" ? -0.12 : 0, h + y, 0],
      azimuth: turn(t),
      elevation,
      width: width * size,
      height: height * size,
    };
  };
  const out: Array<[number, Shot]> = [[0, shot(0, "open")]];
  const last = cues[cues.length - 1];
  for (const c of cues) {
    const name = c.poke ? "poke" : c.pour || c.sprinkle ? "tall" : c.add ? "add" : "close";
    const at = Math.max(
      out[out.length - 1][0] + 0.5,
      c.from + (name === "close" ? Math.min(2.4, (c.to - c.from) * 0.6) : 0.7),
    );
    out.push([at, shot(at, name)]);
    // Long gestures keep moving in.
    if (name === "tall" && c !== last) out.push([Math.max(at + 0.3, c.to - 0.1), shot(c.to, name)]);
  }
  const close = last.pour || last.sprinkle ? "tall" : last.poke ? "poke" : "close";
  if (end > out[out.length - 1][0] + 0.2) out.push([end, shot(end, close)]);
  return out;
}

/** What a bowl holds: heaps of powder on what is already there, then one smooth batter with the trace of the whisk. */
function batterOf(
  kit: Kit,
  body: Group,
  o: {
    powders: Array<{ from: number; colour: Color; x: number; z: number; r: number; h: number }>;
    blends: Cue[];
    pours: Cue[];
    rises: Cue[];
    firms: Cue[];
    held: Array<{ pour: FoodName; level: number }>;
    /** What it looks like at the start, when it is no longer the food it was. */
    colour?: string;
    /** What lies in it, when nothing is poured: it is what melts. */
    pieces: FoodName[];
    radius: (y: number) => number;
    floor: number;
    brim: number;
  },
) {
  const start = new Color(o.colour ?? food(o.held[0]?.pour ?? o.pours[0]?.pour ?? o.pieces[0] ?? "crème").raw);
  // Nothing wet in the bowl: flours, matt and dusty.
  const dry = !o.pours.length && !o.held.length && o.powders.length > 1;
  const material = kit.food(dry ? "dry mix" : "batter", {
    painted: true,
    rough: dry ? 0.95 : 0.3,
    wet: dry ? 0 : 0.7,
    relief: dry ? 0.8 : 0.15,
    cells: dry ? 40 : 8,
  }) as MeshPhysicalMaterial;
  const mixed = (t: number, since = -99) => {
    let k = 0;
    for (const c of o.blends) if (c.to > since) k = Math.max(k, span(t, c.from + 0.3, c.to - 0.35));
    return k;
  };
  /** The heaps still standing: those that no whisk has passed over since they fell. */
  const standing = (t: number) =>
    o.powders.map((p) => ({
      p,
      k: smooth(span(t, p.from + 0.25, p.from + 1)) * (1 - smooth(clamp(mixed(t, p.from) * 1.5))),
    }));
  const level = (t: number) => {
    let l = o.held[0]?.level ?? 0.05;
    for (const c of o.pours) l += (c.level ?? 0.25) * smooth(span(t, c.from + 1, c.to));
    for (const p of o.powders) l += (dry ? 0.2 : 0.05) * p.h * 3 * smooth(clamp(mixed(t, p.from)));
    for (const c of o.rises) l = lerp(l, Math.max(l, c.level ?? 0.9), smooth(span(t, c.from, c.to)));
    return Math.min(1, l);
  };
  const colourAt = (t: number, c: Color) => {
    c.copy(start);
    for (const p of o.pours) c.lerp(new Color(food(p.pour!).raw), 0.4 * span(t, p.from + 1, p.to));
    for (const b of o.blends) c.lerp(new Color(b.blend), smooth(span(t, b.from + 0.3, b.to - 0.35)));
    return c;
  };
  let heaps = standing(0);
  let [base, spiral, sweep, now, firm, peak] = [0, 0, 0, 0, 0, 0];
  const mound = (x: number, z: number) => {
    let y = 0;
    for (const { p, k } of heaps) {
      if (k < 0.01) continue;
      const d = Math.hypot(x - p.x, z - p.z) / p.r;
      y = Math.max(y, k * p.h * Math.exp(-d * d * 1.6) * (1 + 0.12 * (fbm(x * 6, z * 6) - 0.5)));
    }
    return y;
  };
  const relief = (x: number, z: number) => {
    const r = Math.hypot(x, z);
    const a = Math.atan2(-z, x);
    return (
      spiral * (0.035 + 0.1 * firm) * Math.sin(r * 17 - (a - sweep)) * smooth(clamp(r / 0.25)) * (1 - 0.5 * r) +
      peak * Math.exp(-Math.pow(r / 0.15, 2))
    );
  };
  const height = (x: number, z: number, t: number) => {
    if (t !== now) prepare(t);
    return base + mound(x, z) + relief(x, z);
  };
  const prepare = (t: number) => {
    now = t;
    heaps = standing(t);
    base = o.floor + 0.02 + o.brim * level(t);
    // Only pieces so far: no surface to be seen.
    if (!o.held.length && o.pieces.length && !o.powders.length) {
      const there = o.pours.reduce((k, c) => Math.max(k, span(t, c.from + 0.9, c.from + 1.3)), clamp(mixed(t) * 5));
      base -= 0.1 * (1 - there);
    }
  };
  const tone = new Color();
  const out = new Color();
  const at = (u: number, v: number) => {
    const r = u * (o.radius(base) + 0.02);
    const a = v * TAU;
    const [x, z] = [Math.cos(a) * r, -Math.sin(a) * r];
    return [x, base + mound(x, z) + relief(x, z), z] as [number, number, number];
  };
  let streak = 0;
  const paint = (_u: number, _v: number, p: [number, number, number]) => {
    out.copy(tone);
    for (const { p: h, k } of heaps) {
      if (k < 0.01) continue;
      const d = Math.hypot(p[0] - h.x, p[2] - h.z) / h.r;
      out.lerp(h.colour, smooth(clamp((1.25 - d) / 0.5)) * smooth(clamp(k * 2)));
    }
    if (streak > 0.01) {
      // Half mixed: ribbons of what was there before.
      const a = Math.atan2(-p[2], p[0]) - sweep;
      const r = Math.hypot(p[0], p[2]);
      out.lerp(
        start,
        streak * smooth(clamp((noise(r * 7 - a * 1.3, Math.cos(a) * 2 + 3, Math.sin(a) * 2 + 3) - 0.5) * 4)),
      );
    }
    return out;
  };
  prepare(0);
  const geometry = grid(34, 96, at, { wrap: true, flat: true, paint });
  kit.mesh(geometry, material, body);
  return {
    height,
    mixed,
    draw(t: number, angle: number, force: number) {
      prepare(t);
      sweep = angle;
      const m = mixed(t);
      firm = o.firms.reduce((k, c) => lerp(k, c.firm!, smooth(span(t, c.from + 0.3, c.to))), 0);
      spiral = Math.max(force, (0.55 + 0.35 * firm) * smooth(clamp(m * 1.4)));
      // Firm enough, it follows the whisk that leaves, and stands.
      peak = 0.3 * smooth(clamp(firm * 2 - 1)) * (1 - force);
      streak = 4 * m * (1 - m) * 0.8;
      colourAt(t, tone);
      geometry.reshape(at, paint);
    },
  };
}
