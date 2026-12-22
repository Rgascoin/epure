import { Color, Group, Vector3 } from "three";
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
import { TAU, clamp, easeInOut, hold, lerp, noise, phase, scatter, seeded, smooth, span } from "../math";
import { PAN, POT, RING, burner, pot } from "../props/cookware";
import { crystal, pepperMaterial, potatoGeometry, potatoSkinMaterial } from "../props/ingredients";
import { bottle, knife, mill } from "../props/tools";
import type { SceneBuilder } from "../types";
import {
  ROOM,
  follow,
  lardonTint,
  lardonsInPan,
  onionTint,
  onionsInPan,
  panStation,
  room,
  roundsInPan,
} from "./common";

/** Whole potatoes in a pot of cold water, that comes to a simmer; a knife checks them at the end. */
export const boil =
  (o: { potatoes: number }): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const ring = burner(kit);
    kit.cast(ring, group, 0);
    const vessel = new Group();
    vessel.position.y = RING;
    vessel.add(pot(kit));
    kit.cast(vessel, group, 0.12);

    const rand = seeded(21);
    const [boilAt, level] = [3, POT.height - 0.2];
    const water = pool(
      kit,
      vessel,
      POT.radius - 0.06,
      kit.mat("water", () => ({
        color: "#a9cfd0",
        roughness: 0.06,
        transparent: true,
        opacity: 0.42,
        clearcoat: 1,
        side: 2,
        depthWrite: false,
        envMapIntensity: 1.2,
      })),
      30,
    );
    const deep = Math.round(o.potatoes * 0.45);
    const spots = [...scatter(deep, POT.radius - 0.5, rand), ...scatter(o.potatoes - deep, POT.radius - 0.42, rand)];
    const bits: Bit[] = spots.map(([x, z], i) => ({
      shape: i % 4,
      at: new Vector3(x, i < deep ? 0.42 : 0.86, z),
      turn: tilt(rand, 0.3),
      size: 0.72 + rand() * 0.1,
      t0: 0.85 + i * 0.13,
      from: 3,
      luck: rand(),
    }));
    const potatoes = new Swarm(
      kit,
      vessel,
      [1, 2, 3, 4].map((s) => potatoGeometry(s)),
      potatoSkinMaterial(kit),
      bits,
    );
    const foam = kit.mat("bubble", () => ({
      color: "#f4fbfa",
      roughness: 0.05,
      transparent: true,
      opacity: 0.55,
      clearcoat: 1,
      depthWrite: false,
    }));
    const boilings = bubbles(
      kit,
      vessel,
      foam,
      70,
      (_, r) => {
        const [a, d] = [r() * TAU, Math.sqrt(r()) * (POT.radius - 0.14)];
        return [Math.cos(a) * d, 0, Math.sin(a) * d];
      },
      0.062,
    );
    const salt = grains(kit, vessel, crystal(kit), 60, {
      from: new Vector3(0.15, 2.9, 0.1),
      spread: 0.42,
      floor: level,
      t0: 2.15,
      t1: 2.85,
      size: 0.028,
    });
    const fire = flames(kit, ring);
    const mist = steam(kit, vessel, [0, level, 0], 2.5, 3, 3);

    const blade = knife(kit, 1.15);
    const hand = new Group();
    blade.rotation.set(0, 0, Math.PI / 2 - 0.28);
    // The point of the blade is the origin of the hand.
    blade.position.set(0.02, 0.6, 0);
    hand.add(blade);
    hand.rotation.y = 0.5;
    kit.cast(hand, vessel, end - 2.5);
    const target = bits.reduce((a, b) => (b.at.y > 0.8 && b.at.z > a.at.z ? b : a));

    return {
      group,
      update(t) {
        const heat = smooth(span(t, 2.3, boilAt + 1));
        fire(t, smooth(span(t, 0.75, 1.1)));
        const splash = bits.reduce((m, b) => m + Math.exp(-Math.pow((t - b.t0 - 0.62) / 0.16, 2)), 0);
        water(t, level, clamp(0.12 + heat * 0.85 + splash * 0.7, 0, 1.6));
        const poke = phase(t, end - 1.75, end - 1.15);
        potatoes.draw((bit, look) => {
          const free = smooth(span(t, bit.t0 + 0.5, bit.t0 + 1.2));
          dropBit(bit, look, t);
          look.p.y += free * (0.03 + heat * 0.05) * (noise(t * 1.7, bit.luck * 50) - 0.5) * 2;
          look.p.x += free * heat * 0.05 * (noise(t * 1.3, bit.luck * 90) - 0.5) * 2;
          if (bit === target) look.p.y -= 0.06 * hold(t, end - 1.45, end - 1.15, end - 0.8, end - 0.5);
          look.c.set("#ffffff").lerp(new Color("#ffe9b8"), heat * 0.5);
        });
        salt(t);
        boilings(t, heat, level);
        mist(t, heat * 0.95);
        hand.position.set(target.at.x, lerp(2.3, target.at.y + 0.16, poke), target.at.z);
        hand.position.y -= 0.2 * hold(t, end - 1.4, end - 1.1, end - 0.8, end - 0.45);
      },
      camera: follow([
        [0, { target: [0, 1.25, 0], azimuth: -14, elevation: 30, width: 4.4, height: 3.5 }],
        [boilAt, { target: [0, 1.35, 0], azimuth: 4, elevation: 44, width: 3.7, height: 2.9 }],
        [end, { target: [0.1, 1.45, 0.1], azimuth: 16, elevation: 48, width: 3.3, height: 2.6 }],
      ]),
      mood: () => room(ROOM.sage),
      locate(id, out) {
        if (id === "couteau") out.set(target.at.x, RING + target.at.y + 0.25, target.at.z);
        else if (id === "sel") out.set(0.2, RING + 2.1, 0.1);
        else out.set(-0.35, RING + level, 0.55);
      },
    };
  };

const fat = (kit: Parameters<SceneBuilder>[0]) =>
  kit.mat("fat", () => ({
    color: "#ffdc92",
    roughness: 0.08,
    transparent: true,
    opacity: 0.08,
    clearcoat: 1,
    depthWrite: false,
  }));
const drop = (kit: Parameters<SceneBuilder>[0]) =>
  kit.mat("drop", () => ({ color: "#f0c25e", roughness: 0.1, clearcoat: 1 }));

/** Lardons that brown in a dry pan, then onions that melt in their fat. Two chapters. */
export const fry =
  (o: { lardons: number; onions: number }): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const [, second, end] = marks;
    const { ring, vessel, swing } = panStation(kit, group, second + 1.5, 0);
    const lardons = lardonsInPan({ kit, parent: vessel, count: o.lardons, drop: [0.75, 1.75], seed: 3 });
    const onions = onionsInPan({ kit, parent: vessel, count: o.onions, drop: [second + 0.2, second + 1.35], seed: 4 });
    const grease = kit.mesh(disc(PAN.radius - 0.17), fat(kit), vessel, false);
    const fire = flames(kit, ring, 0.27, 0.62, 40);
    const jumps = spatter(kit, vessel, drop(kit), PAN.radius - 0.35, 0.2);
    const smoke = steam(kit, vessel, [0, 0.25, 0], 2.3, 2.3, 2);

    return {
      group,
      update(t) {
        const cook = span(t, 1.7, second - 0.2);
        const melt = span(t, second + 1.6, end - 0.7);
        const spoon = 0.4 + easeInOut(span(t, second + 1.8, end - 0.3)) * TAU * 1.7;
        const turned = spoon - 0.4;
        const force = smooth(span(t, second + 1.8, second + 2.2));
        fire(t, smooth(span(t, 0.65, 1)));
        grease.position.y = 0.074 + 0.018 * cook;
        grease.scale.setScalar(Math.max(0.01, smooth(cook)));
        grease.visible = cook > 0.02;
        swing(spoon, 1 - smooth(span(t, second + 1.6, second + 2)));
        lardons.draw((bit, look) => {
          dropBit(bit, look, t);
          // They quiver in the hot fat.
          const quiver = smooth(span(t, 1.9, 2.4)) * 0.012;
          look.p.y += quiver * noise(t * 22, bit.luck * 70);
          look.s *= 1 - 0.13 * cook;
          lardonTint(look.c, cook * 0.95, bit.luck);
          stirBit(bit, look, spoon, turned, force);
        });
        onions.draw((bit, look) => {
          dropBit(bit, look, t);
          look.p.y -= 0.05 * melt;
          look.s *= 1 - 0.14 * melt;
          onionTint(look.c, melt, bit.luck);
          stirBit(bit, look, spoon, turned, force);
        });
        jumps(t, smooth(span(t, 1.6, 2.4)) * (1 - 0.6 * smooth(span(t, second, second + 1))));
        smoke(t, 0.45 * smooth(span(t, 1.8, 3)));
      },
      camera: follow([
        [0, { target: [0, 0.6, 0], azimuth: -24, elevation: 34, width: 4.5, height: 3 }],
        [second, { target: [0, 0.55, 0], azimuth: -6, elevation: 46, width: 3, height: 2.35 }],
        [second + 1.5, { target: [0, 0.6, 0], azimuth: 2, elevation: 46, width: 3.7, height: 2.75 }],
        [end, { target: [0, 0.55, 0], azimuth: 16, elevation: 50, width: 2.9, height: 2.3 }],
      ]),
      mood: () => room(ROOM.ochre),
      locate(id, out) {
        if (id === "gras") out.set(0.55, RING + 0.12, 0.62);
        else if (id === "oignons") out.set(-0.5, RING + 0.25, 0.5);
        else out.set(-0.55, RING + 0.2, 0.35);
      },
    };
  };

/** The potatoes join the pan, the wine goes in, the spatula scrapes, the mill turns. */
export const deglaze =
  (o: { lardons: number; onions: number; rounds: number }): SceneBuilder =>
  (kit, marks) => {
    const group = new Group();
    const end = marks[marks.length - 1];
    const { ring, vessel, swing } = panStation(kit, group, 4.15, 0, end - 1.95);
    const lardons = lardonsInPan({ kit, parent: vessel, count: o.lardons, drop: [-9, -8], seed: 3 });
    const onions = onionsInPan({ kit, parent: vessel, count: o.onions, drop: [-9, -8], seed: 4 });
    const rounds = roundsInPan({ kit, parent: vessel, count: o.rounds, drop: [0.7, 1.7], seed: 6 });
    // The pan comes with what it holds: nothing in it before it is there.
    const fire = flames(kit, ring);
    const wine = kit.mat("wine", () => ({
      color: "#f7e29a",
      roughness: 0.05,
      transparent: true,
      opacity: 0.6,
      clearcoat: 1,
      side: 2,
      depthWrite: false,
      envMapIntensity: 1.3,
    }));
    const liquid = pool(kit, vessel, PAN.radius - 0.19, wine, 22);
    const thread = stream(
      kit,
      vessel,
      kit.mat("wine thread", () => ({
        color: "#fff0b4",
        emissive: "#d9a83a",
        emissiveIntensity: 0.25,
        roughness: 0.03,
        transparent: true,
        opacity: 0.8,
        clearcoat: 1,
      })),
    );
    const froth = bubbles(
      kit,
      vessel,
      kit.mat("froth", () => ({
        color: "#fdf3cf",
        roughness: 0.08,
        transparent: true,
        opacity: 0.6,
        clearcoat: 1,
        depthWrite: false,
      })),
      60,
      (_, r) => {
        const [a, d] = [r() * TAU, Math.sqrt(r()) * (PAN.radius - 0.2)];
        return [Math.cos(a) * d, 0, Math.sin(a) * d];
      },
      0.045,
    );
    const mist = steam(kit, vessel, [0, 0.3, 0], 2.8, 3, 3);

    const flask = new Group();
    flask.add(bottle(kit));
    kit.cast(flask, group, 1.75, 4.2);
    const mouth = new Vector3();
    const peppermill = mill(kit);
    const shaker = new Group();
    shaker.add(peppermill);
    kit.cast(shaker, group, end - 2.35);
    const pepper = grains(kit, vessel, pepperMaterial(kit), 90, {
      from: new Vector3(-0.35, 1.35, 0),
      spread: 0.7,
      floor: 0.44,
      t0: end - 1.65,
      t1: end - 0.6,
      size: 0.013,
      rest: true,
    });

    return {
      group,
      update(t) {
        const pour = [span(t, 2.55, 2.8), span(t, 3.75, 3.95)];
        const spoon = 0.4 + easeInOut(span(t, 4.4, end - 1.7)) * TAU * 1.5;
        const force = smooth(span(t, 4.4, 4.7)) * (1 - smooth(span(t, end - 1.9, end - 1.6)));
        const turned = spoon - 0.4;
        fire(t, smooth(span(t, 0.6, 0.9)) * 1.25);
        lardons.draw((bit, look) => {
          lardonTint(look.c, 0.95, bit.luck);
          look.s *= 0.87;
          stirBit(bit, look, spoon, turned, force || (t > 5 ? 0.0001 : 0));
        });
        onions.draw((bit, look) => {
          onionTint(look.c, 1, bit.luck);
          look.s *= 0.86;
          look.p.y -= 0.05;
          stirBit(bit, look, spoon, turned, force || (t > 5 ? 0.0001 : 0));
        });
        rounds.draw((bit, look) => {
          dropBit(bit, look, t);
          look.c.set("#ffffff").lerp(new Color("#f1cf86"), 0.75 * smooth(span(t, 3, 6.4)) * (0.5 + bit.luck * 0.5));
          stirBit(bit, look, spoon, turned, force || (t > 5 ? 0.0001 : 0));
        });
        const level = smooth(span(t, 2.75, 3.9)) - 0.96 * smooth(span(t, 4.3, end - 1.9));
        liquid(t, 0.09 + 0.15 * level, 0.9, level > 0.03);
        froth(t, clamp(level * 1.3), 0.11 + 0.15 * level);
        mist(t, 0.25 + 1.05 * hold(t, 2.8, 3.4, 5, 7));

        // The bottle comes from the left and tips over the pan.
        const tip = hold(t, 2.05, 2.6, 3.7, 4.15);
        flask.position.set(-1.0 - 0.25 * (1 - tip), RING + 1.75 + 0.45 * (1 - tip), 0.05);
        flask.rotation.set(0, 0, lerp(-0.35, -1.98, tip));
        mouth.set(flask.position.x + 0.02, flask.position.y - RING - 0.02, flask.position.z);
        thread(t, mouth, new Vector3(0.55, 0, 0.05), 0.2, pour[0], pour[1]);
        swing(spoon, 1 - hold(t, 4.2, 4.5, end - 1.95, end - 1.6));

        const grind = smooth(span(t, end - 1.75, end - 0.5));
        shaker.position.set(-0.35, RING + 1.45, 0);
        shaker.rotation.z = -0.12;
        (peppermill.userData.head as Group).rotation.y = Math.sin(grind * 14) * 0.9;
        pepper(t);
      },
      camera: follow([
        [0, { target: [0, 0.75, 0], azimuth: 14, elevation: 40, width: 4, height: 2.9 }],
        [2.6, { target: [-0.25, 1.15, 0], azimuth: 6, elevation: 30, width: 4.6, height: 3.4 }],
        [4.6, { target: [0, 0.75, 0], azimuth: -4, elevation: 42, width: 3.8, height: 2.8 }],
        [end, { target: [0, 1.15, 0], azimuth: -18, elevation: 34, width: 4.4, height: 3.5 }],
      ]),
      mood: () => room(ROOM.ochre),
      locate(id, out) {
        if (id === "vin") out.set(-0.68, RING + 1.1, 0.05);
        else if (id === "poivre") out.set(-0.35, RING + 1.5, 0.1);
        else out.set(0.6, RING + 0.25, 0.6);
      },
    };
  };
