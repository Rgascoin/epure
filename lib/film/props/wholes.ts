import { LIES, isModelled } from "./shapes";
import { Color, CylinderGeometry, Euler, Group, LatheGeometry, type Object3D, TorusGeometry, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { type FoodName, food } from "../foods";
import { Swarm, tilt } from "../fx";
import { grid, soften } from "../geometry";
import { type Kit, lathe2 } from "../kit";
import { clamp, smooth, TAU, fbm, noise, seeded } from "../math";
import { BOARD, board, bowl } from "./cookware";
import { wholeBird } from "./bird";
import { cheeseHalf, garlicBulb, onion, pastille, potatoGeometry } from "./ingredients";
import { pieceGeometry, pieceMaterial } from "./pieces";
import { CHEESE } from "./reblochon";
import { WHOLE, slice } from "./croque";
import { salmonPiece } from "./salmon";
import { bottle } from "./tools";

/** Milk, oil: a plain glass bottle, corked unless it is being poured. */
export function flask(kit: Kit, name: FoodName, open = false) {
  const f = food(name);
  const g = new Group();
  const outline = soften(
    [
      [0, 0],
      [0.32, 0],
      [0.32, 1.05],
      [0.15, 1.4],
      [0.15, 1.72],
    ],
    0.22,
    8,
  );
  const liquid = kit.mesh(
    new LatheGeometry(
      lathe2([
        ...outline.filter(([, y]) => y < 1.12).map(([r, y]): [number, number] => [Math.max(0, r - 0.03), y + 0.03]),
        [0, 1.12],
      ]),
      44,
    ),
    kit.mat(`filled ${name}`, () => ({
      color: f.raw,
      roughness: 0.25,
      transparent: (f.liquid?.opacity ?? 1) < 0.9,
      opacity: Math.max(0.75, f.liquid?.opacity ?? 1),
      side: 2,
    })),
  );
  liquid.renderOrder = 3;
  g.add(liquid);
  const glass = kit.mesh(new LatheGeometry(lathe2(outline), 52), kit.glass("#eef3ee", 0.22));
  glass.renderOrder = 4;
  g.add(glass);
  const cork = kit.mesh(new CylinderGeometry(0.13, 0.12, 0.16, 24), kit.wood("beech"));
  cork.position.y = 1.76;
  cork.visible = !open;
  g.add(cork);
  return g;
}

/** A food as it comes home from the market. `w`: the room it takes; `tall`: it goes to the back row. */
export interface Whole {
  object: Object3D;
  w: number;
  tall?: boolean;
  /** Where a note points, from its foot. */
  tip: [number, number, number];
}

const BLUE = "#5f7f86";

export function whole(kit: Kit, name: FoodName, n = 1, seed = 1): Whole {
  const f = food(name);
  const g = new Group();
  const rand = seeded(seed * 13 + 5);
  const put = (o: Object3D, x: number, y: number, z: number, turn = 0) => {
    o.position.set(x, y, z);
    o.rotation.y = turn;
    g.add(o);
  };
  const size = f.size ?? 1;
  const several = (one: (i: number) => Object3D, step: number, y = 0): Whole => {
    // One behind the other, a little apart: never in a line.
    for (let i = 0; i < n; i++)
      put(one(i), (i - (n - 1) / 2) * step, y, (i % 2) * -0.3 + (rand() - 0.5) * 0.1, rand() * 3);
    return { object: g, w: step * n, tip: [((n - 1) / 2) * step * 0.6, 0.5, 0.05] };
  };

  switch (f.whole) {
    case "patate": {
      const heap: Array<[number, number, number]> = [
        [-0.7, 0.32, 0.1],
        [-0.15, 0.32, 0.5],
        [0.45, 0.32, -0.1],
        [-0.2, 0.32, -0.33],
        [0.7, 0.32, 0.47],
        [0, 0.8, 0.05],
        [-0.55, 0.32, -0.57],
      ];
      put(board(kit, 1.5, 0.95), 0, 0, 0);
      heap.slice(0, n > 1 ? n : 7).forEach(([x, y, z], i) => {
        const p = kit.mesh(
          potatoGeometry(i + 2 + seed, 0.92 + rand() * 0.12, 0.33 + rand() * 0.03),
          kit.food("potato skin", { painted: true, rough: 0.72, relief: 1.6, cells: 22 }),
        );
        p.rotation.z = (rand() - 0.5) * 0.2;
        put(p, x, BOARD + y, z, rand() * 2 - 1);
      });
      return { object: g, w: 3.1, tip: [-0.55, 0.75, 0.1] };
    }
    case "bulbe":
      return several(() => onion(kit, 0.42 * size), 0.85 * size);
    case "ail":
      return several(() => garlicBulb(kit), 0.65);
    case "racine": {
      for (let i = 0; i < Math.max(2, n); i++) {
        const r = kit.mesh(
          potatoGeometry(
            i + seed,
            1.9,
            0.17 + 0.04 * rand(),
            f.inner && name !== "carotte" ? f.inner : f.raw,
            new Color(f.raw).multiplyScalar(0.7).getStyle(),
          ),
          kit.food("root", { painted: true, rough: 0.55, relief: 0.8, cells: 20 }),
        );
        put(
          r,
          (rand() - 0.5) * 0.15,
          0.19 + (i === 2 ? 0.27 : 0),
          (i % 2) * 0.42 - 0.2 + (i === 2 ? 0.1 : 0),
          (rand() - 0.5) * 0.35,
        );
      }
      return { object: g, w: 2, tip: [0.3, 0.4, 0.15] };
    }
    case "boule":
      if (name === "citron" || name === "citron vert")
        return several((i) => {
          // Longer than wide, with a tip at each end, lying on its side.
          const lemon = kit.mesh(
            grid(
              44,
              40,
              (u, v) => {
                const a = u * Math.PI;
                const tip = Math.exp(-Math.pow(u / 0.1, 2)) + 0.7 * Math.exp(-Math.pow((1 - u) / 0.1, 2));
                const r = 0.33 * size * Math.pow(Math.sin(a), 0.85);
                return [
                  -Math.cos(a) * 0.42 * size - Math.sign(Math.cos(a)) * tip * 0.09 * size,
                  0.32 * size + Math.cos(v * TAU) * r,
                  Math.sin(v * TAU) * r,
                ];
              },
              { wrap: true, paint: (u) => new Color(f.raw).lerp(new Color("#b9b04a"), u < 0.06 ? 0.5 : 0) },
            ),
            kit.food("lemon", { painted: true, rough: 0.42, wet: 0.4, relief: 0.7, cells: 26 }),
          );
          const turned = new Group();
          lemon.rotation.y = 0.5 - i * 0.9;
          turned.add(lemon);
          return turned;
        }, 0.86 * size);
      return several(
        () =>
          kit.mesh(
            grid(
              36,
              48,
              (u, v) => {
                const a = u * Math.PI;
                const dip = Math.exp(-Math.pow(u / 0.09, 2)) * 0.14 + Math.exp(-Math.pow((1 - u) / 0.08, 2)) * 0.06;
                const r = 0.4 * size * (1 + 0.035 * Math.cos(v * TAU * 5) * Math.sin(a));
                return [
                  Math.cos(v * TAU) * Math.sin(a) * r,
                  Math.cos(a) * r * 0.92 + 0.37 * size - Math.cos(a) * dip * size,
                  Math.sin(v * TAU) * Math.sin(a) * r,
                ];
              },
              {
                wrap: true,
                paint: (u, v) =>
                  new Color(name === "pomme" ? (f.inner ?? f.raw) : f.raw).lerp(
                    new Color(name === "tomate" || name.startsWith("poivron") ? "#5f8a3a" : "#e9c95a"),
                    u < 0.07 ? 0.75 : name === "pomme" ? 0.45 * noise(v * 14, u * 3) : 0,
                  ),
              },
            ),
            kit.food("fruit", { painted: true, rough: 0.32, wet: 0.6, relief: 0.15 }),
          ),
        0.82 * size,
      );
    case "oeuf":
      return several(() => {
        const e = kit.mesh(
          grid(
            28,
            36,
            (u, v) => {
              const a = u * Math.PI;
              const r = Math.sin(a) * 0.215 * (1 - 0.14 * Math.cos(a));
              return [Math.cos(a) * 0.29, Math.cos(v * TAU) * r + 0.21, Math.sin(v * TAU) * r];
            },
            {
              wrap: true,
              paint: (_u, _v, p) =>
                new Color("#e8c19c").lerp(new Color("#c98f66"), fbm(p[0] * 20, p[1] * 20, p[2] * 20) * 0.35),
            },
          ),
          kit.food("egg", { painted: true, rough: 0.5, relief: 0.2 }),
        );
        return e;
      }, 0.52);
    case "bloc": {
      if (name === "chocolat") {
        const m = kit.food("chocolate", { color: f.raw, rough: 0.32, wet: 0.4, relief: 0.1 });
        put(kit.mesh(new RoundedBoxGeometry(1.2, 0.06, 0.8, 3, 0.02), m), 0, 0.04, 0);
        for (let i = 0; i < 12; i++)
          put(
            kit.mesh(new RoundedBoxGeometry(0.26, 0.07, 0.23, 3, 0.03), m),
            -0.43 + (i % 4) * 0.287,
            0.085,
            -0.25 + Math.floor(i / 4) * 0.25,
          );
        return { object: g, w: 1.3, tip: [0.2, 0.12, 0.2] };
      }
      const butter = name === "beurre";
      put(bowl(kit, butter ? 0.42 : 0.75, 0.07, "#f3ead9"), 0, 0, 0);
      const b = kit.mesh(
        new RoundedBoxGeometry(butter ? 0.36 : 0.85, butter ? 0.17 : 0.34, butter ? 0.24 : 0.5, 4, 0.03),
        kit.food(`block ${name}`, { color: butter ? "#f9dc78" : f.raw, rough: 0.4, wet: 0.3, relief: 0.4, cells: 8 }),
      );
      put(b, 0, butter ? 0.17 : 0.24, 0, 0.5);
      return { object: g, w: butter ? 0.9 : 1.5, tip: [0.05, butter ? 0.26 : 0.4, 0.08] };
    }
    case "meule": {
      const top = cheeseHalf(kit, 1);
      const bottom = cheeseHalf(kit, 5);
      bottom.rotation.z = Math.PI;
      top.add(pastille(kit));
      for (const half of [top, bottom]) {
        half.position.y = CHEESE.h / 2 + 0.07;
        g.add(half);
      }
      put(kit.mesh(new CylinderGeometry(0.86, 0.86, 0.06, 56), kit.wood("walnut")), 0, 0.05, 0);
      g.scale.setScalar(1.12);
      const holder = new Group();
      holder.add(g);
      return { object: holder, w: 1.9, tip: [0.05, 0.48, 0.45] };
    }
    case "bouteille": {
      if (name === "vin blanc" || name === "vin rouge") {
        put(bottle(kit, name === "vin rouge"), 0, 2.95, 0, 0.12);
        return { object: g, w: 0.8, tall: true, tip: [0.15, 1.6, 0.2] };
      }
      g.add(flask(kit, name));
      return { object: g, w: 0.85, tall: true, tip: [0.15, 0.9, 0.2] };
    }
    case "bouquet": {
      // Lying down, fanned out from the string that ties it.
      const sprigs = Array.from({ length: 24 }, () => {
        const lean = (rand() - 0.5) * 1.05;
        const reach = 0.5 + rand() * 0.42;
        return {
          shape: Math.floor(rand() * 4),
          at: new Vector3(-0.62 + Math.cos(lean) * reach, 0.09 + rand() * 0.17, -Math.sin(lean) * reach),
          turn: new Group().quaternion
            .setFromEuler(new Euler((rand() - 0.5) * 2, lean, (rand() - 0.4) * 0.3, "YXZ"))
            .clone(),
          size: 1.5 + rand() * 0.4,
          t0: 0,
          from: 0,
          luck: rand(),
        };
      });
      const leaves = new Swarm(
        kit,
        g,
        [1, 2, 3, 4].map((k) => pieceGeometry(name, k)),
        pieceMaterial(kit, name),
        sprigs,
      );
      leaves.draw((bit, look) => void look.c.setScalar(0.85 + 0.3 * bit.luck));
      const stems = kit.food(`stems ${name}`, { color: new Color(f.raw).lerp(new Color("#c9d79a"), 0.5).getStyle() });
      for (let i = 0; i < 12; i++) {
        const stem = kit.mesh(new CylinderGeometry(0.014, 0.018, 0.85, 6), stems, g);
        const lean = (rand() - 0.5) * 0.4;
        stem.rotation.set(0, lean, Math.PI / 2, "YXZ");
        stem.position.set(-0.55, 0.05 + rand() * 0.1, (rand() - 0.5) * 0.12);
      }
      const string = kit.mesh(
        new TorusGeometry(0.085, 0.022, 8, 24),
        kit.mat("string", () => ({ color: "#d9c39a" })),
        g,
      );
      string.rotation.y = Math.PI / 2;
      string.position.set(-0.58, 0.1, 0);
      return { object: g, w: 1.7, tip: [0.15, 0.25, 0.1] };
    }
    case "gousse": {
      [0, 1].forEach((i) => {
        const pod = kit.mesh(pieceGeometry(name, i + 1), pieceMaterial(kit, name), g);
        pod.scale.setScalar(1.25);
        pod.position.set(i * 0.12 - 0.06, 0.09 + i * 0.03, i * 0.2 - 0.1);
        pod.rotation.y = 0.35 - i * 0.3;
        pod.castShadow = true;
      });
      return { object: g, w: 1.5, tip: [0.25, 0.12, 0.05] };
    }
    case "banane": {
      for (let i = 0; i < Math.max(2, n); i++) {
        const fruit = kit.mesh(
          grid(
            44,
            20,
            (u, v) => {
              const a = (u - 0.5) * 1.75;
              const b = v * TAU;
              const end = Math.pow(Math.sin(Math.PI * clamp(0.03 + u * 0.94)), 0.42);
              // The stalk is long and thin.
              const r = 0.165 * end * (1 - 0.55 * smooth(clamp((u - 0.86) / 0.08))) * (1 + 0.03 * Math.cos(b * 5));
              const d = 0.78 + Math.cos(b) * r;
              return [Math.sin(a) * d, 0.17 + Math.sin(b) * r, 0.62 - Math.cos(a) * d];
            },
            {
              wrap: true,
              paint: (u, _v, p) =>
                new Color("#f0c63a")
                  .lerp(
                    new Color("#6b4a24"),
                    smooth(clamp((fbm(p[0] * 11 + i * 7, p[1] * 11, p[2] * 11) - 0.6) * 9)) * 0.75,
                  )
                  .lerp(new Color("#5a4326"), smooth(clamp((Math.abs(u - 0.5) - 0.455) / 0.03))),
            },
          ),
          kit.food("banana", { painted: true, rough: 0.5, wet: 0.25, relief: 0.3, cells: 14 }),
        );
        put(fruit, (i - (n - 1) / 2) * 0.07, i === 2 ? 0.17 : 0, (i % 3) * 0.3 - 0.3, i * 0.14 - 0.12);
      }
      return { object: g, w: 1.6, tip: [0.2, 0.32, 0.3] };
    }
    case "volaille": {
      put(board(kit, 1.6, 1.05), 0, 0, 0);
      const bird = new Group();
      wholeBird(kit, bird);
      bird.scale.setScalar(2.9 * size);
      put(bird, 0, BOARD, 0);
      return { object: g, w: 3.2, tip: [0, 1.15, 0.2] };
    }
    case "tranches": {
      // Eight slices: a leaning row on a small board.
      put(board(kit, 0.95, 0.72), 0, 0, 0);
      for (let i = 0; i < 8; i++) {
        const s = new Group();
        slice(kit, s, WHOLE, i + 1);
        s.scale.setScalar(0.92);
        s.rotation.z = Math.PI / 2 - 0.14;
        put(s, -0.4 + i * 0.145, BOARD + 0.47, 0);
      }
      return { object: g, w: 1.9, tip: [0.2, 1.1, 0.2] };
    }
    case "filet": {
      put(board(kit, 1.65, 0.72), 0, 0, 0);
      const fillet = new Group();
      salmonPiece(kit, fillet, { from: () => 0.2, to: () => 0.93, scale: 3.9 });
      put(fillet, -0.05, BOARD, 0);
      return { object: g, w: 3.3, tip: [0.35, 0.45, 0.1] };
    }
    case "pot": {
      put(bowl(kit, 0.42 * size, 0.5, "#efe3cd", "#f7f0e2"), 0, 0, 0);
      const top = kit.mesh(
        grid(
          14,
          48,
          (u, v) => {
            const r = u * 0.37 * size;
            const a = v * TAU;
            return [Math.cos(a) * r, 0.42 + 0.03 * Math.sin(r * 22 - a) * (1 - u), -Math.sin(a) * r];
          },
          { wrap: true },
        ),
        kit.food(`pot ${name}`, { color: f.raw, rough: 0.3, wet: 0.6, relief: 0.1 }),
      );
      put(top, 0, 0, 0);
      return { object: g, w: 0.95, tip: [0.08, 0.5, 0.1] };
    }
    case "poudre": {
      const r = 0.55 * (0.55 + 0.45 * size);
      put(bowl(kit, r, 0.34, name === "sucre" ? "#b8402a" : BLUE), 0, 0, 0);
      const heap = kit.mesh(
        grid(
          20,
          56,
          (u, v) => {
            const a = v * TAU;
            const d = u * r * 0.93;
            const [x, z] = [Math.cos(a) * d, -Math.sin(a) * d];
            return [x, 0.29 + 0.3 * size * Math.pow(1 - u, 1.3) + 0.02 * (fbm(x * 9 + seed, z * 9) - 0.5), z];
          },
          { wrap: true, flat: true },
        ),
        kit.food(`heap ${name}`, { color: f.raw, rough: 0.95, relief: 0.8, cells: 40 }),
      );
      put(heap, 0, 0, 0);
      return { object: g, w: r * 2.3, tip: [0.08, 0.45, 0.1] };
    }
    default: {
      put(bowl(kit, 0.62, 0.42, BLUE), 0, 0, 0);
      // Large cuts: a few of them, and smaller, or they would hide their own bowl.
      const wide = f.piece && isModelled(f.piece) ? LIES[f.piece].margin * size : 0;
      const large = f.piece === "escalope" || f.piece === "cuisse" || wide > 0.24;
      const bits = Array.from({ length: wide > 0.8 ? 1 : wide > 0.24 ? 4 : large ? 5 : 34 }, (_, i) => {
        const [a, d] = large
          ? [i * 1.9, i === 4 || wide > 0.8 ? 0 : 0.17]
          : [rand() * TAU, Math.sqrt(rand()) * (0.3 + 0.008 * i)];
        return {
          shape: i % 4,
          at: new Vector3(Math.cos(a) * d, 0.18 + i * (large ? 0.06 : 0.0085), Math.sin(a) * d),
          turn: tilt(rand, 0.5),
          size:
            wide > 0.24
              ? (size * (wide > 0.8 ? 0.62 : 0.34)) / wide
              : (f.piece === "cuisse" ? 0.64 : large ? 0.5 : 0.8) * Math.min(1.05, size + 0.2),
          t0: 0,
          from: 0,
          luck: rand(),
        };
      });
      new Swarm(
        kit,
        g,
        [1, 2, 3, 4].map((k) => pieceGeometry(name, k)),
        pieceMaterial(kit, name),
        bits,
      ).draw(() => {});
      return { object: g, w: 1.35, tip: [0.15, 0.52, -0.05] };
    }
  }
}
