import { Group, Vector3 } from "three";
import type { Line2 } from "three/addons/lines/Line2.js";
import type { LineMaterial } from "three/addons/lines/LineMaterial.js";
import type { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import type { Vec3 } from "./body";
import { filletLine, type Across } from "./fillet";
import { FilletStage, type FilletPart, type FilletPose } from "./fillet-stage";
import { type Grip, Part, type StepScene, along, carry, clamp, easeInOut, phase, v3 } from "../plate/plate-stage";
import { type FishStageOptions } from "./fish-plate";

/**
 * « Préparer un filet de cabillaud »: the black membrane of the belly comes
 * off, the pin bones leave in one strip (la coupe en V), the skin is lifted,
 * the fillet is parted into back, belly and tail; last, a poached piece is
 * flaked by hand, as for a brandade.
 */

interface CodPose extends FilletPose {
  /** The membrane lifted off the belly, from the head to the vent. */
  membrane: number;
  /** The two sides of the V (0 to 2), then the strip of bones taken away. */
  vee: number;
  strip: number;
  peel: number;
  away: number;
  cuts: number;
  spread: number;
  /** The poached piece: its presence, then its flakes drawn apart. */
  cooked: number;
  flakes: number;
}

/** The V runs along the row of pin bones, as far as the abdominal cavity. */
const ROW = 0.36;
const VEE_END = 0.525;
const veeBack = (h: number) => ROW - 0.012 - 0.05 * h;
const veeBelly = (h: number) => ROW + 0.012 + 0.05 * h;
/** The tail piece first, then the back in three. */
const CUTS = [VEE_END, 0.425, 0.325];
const TAB = 0.955;
/** The poached piece: whole flakes, between two leaves of the muscle. */
const FLAKES = 9;
/** Flakes are thinner than the leaves drawn on the raw flesh, which come in pairs. */
const THIN = 0.62;

export class CodStage extends FilletStage<CodPose> {
  private readonly main = new Group();
  private readonly meats: FilletPart[];
  private readonly strip: FilletPart;
  private readonly back: FilletPart;
  private readonly belly: FilletPart;
  private readonly rear: FilletPart;
  private readonly tab: FilletPart;
  /** The end of the flesh, once cut from the bit left on the skin. */
  private readonly heel: LineSegments2;
  private readonly portions: FilletPart[];
  private readonly accent: LineMaterial;
  private readonly veeLines: [Line2, Line2];
  private readonly cutLines: Line2[];
  /** The rim of the groove the strip of bones leaves. */
  private readonly groove: LineSegments2;
  private readonly lining = new Part();
  private readonly poached = new Part();
  private readonly flakes: FilletPart[] = [];
  private readonly loose: Group;

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: FishStageOptions) {
    super(canvas, host, options);
    const { shape } = this;
    const end = shape.tail;
    this.drawWhole();

    /* ------------------------------- fillet ------------------------------- */
    this.fillet.group.add(this.main);
    const parent = this.main;
    const front = { from: () => 0, to: () => VEE_END, parent };
    this.back = this.piece({ ...front, name: "dos", belly: veeBack, nu: 40, seams: ["to", "belly"] });
    this.belly = this.piece({ ...front, name: "ventre", back: veeBelly, nu: 40, seams: ["to", "back"] });
    this.strip = this.piece({ ...front, name: "aretes", back: veeBack, belly: veeBelly, nu: 40, nb: 4 });
    this.rear = this.piece({
      from: () => VEE_END,
      to: () => TAB,
      parent,
      name: "queue",
      nu: 44,
      seams: ["from", "to"],
    });
    this.tab = this.piece({ from: () => TAB, to: () => end, parent, nu: 3, seams: ["from"] });
    const end0 = filletLine(shape, [TAB, 0], [TAB, 1], 1, 16);
    const end1 = filletLine(shape, [TAB, 1], [TAB, 1], 0, 1);
    this.heel = this.strokes([end0, [end0[16], end1[0]]], this.fillet.add(this.ink(1.5), 0.2), this.rear.group);
    const stops = [0, CUTS[2], CUTS[1], CUTS[0]];
    this.portions = [0, 1, 2].map((i) =>
      this.piece({ from: () => stops[i], to: () => stops[i + 1], belly: veeBack, name: `dos-${i + 1}`, nu: 14 }),
    );
    this.meats = [this.back, this.belly, this.strip, this.rear, this.tab, ...this.portions];
    this.drawPins(this.strip.group);
    this.skinSheet({ from: () => 0, to: () => end, name: "peau", nu: 60 });

    this.accent = this.ink(3.4, this.palette.accent);
    const side = (lengthwise: (h: number) => number): Vec3[] =>
      filletLine(shape, [shape.head(lengthwise(1)), lengthwise(1)], [VEE_END, lengthwise(1)], 1, 40);
    const vee = [side(veeBack), side(veeBelly)];
    this.veeLines = [
      this.cut(vee[0], this.accent, this.fillet.group),
      this.cut(vee[1], this.accent, this.fillet.group),
    ];
    const close = filletLine(shape, [VEE_END, veeBack(1)], [VEE_END, veeBelly(1)], 1, 6);
    this.groove = this.strokes([...vee, close], this.fillet.add(this.ink(1.5), 0.2), this.main);
    this.cutLines = CUTS.map((u, i) =>
      this.cut(filletLine(shape, [u, 0], [u, i ? veeBack(1) : 1], 1, 24), this.accent, this.main),
    );

    /* ----------------------- the membrane, once off ----------------------- */
    const rim: Vec3[] = [];
    const wide = (t: number) => 0.004 + 0.03 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.15 + 0.85 * t)), 0.7);
    const point = (i: number, s: number): Vec3 => {
      const t = i / 30;
      return [0.29 - 0.27 * t, 0.004 + 0.003 * Math.sin(i * 1.7), s * wide(t) + 0.004 * Math.sin(i * 0.8 + s)];
    };
    for (let i = 0; i <= 30; i++) rim.push(point(i, -1));
    for (let i = 30; i >= 0; i--) rim.push(point(i, 1));
    this.mesh(
      this.ribbon(rim),
      this.lining.add(this.fill(options.palette.dark ? "#14100e" : "#3b3431")),
      this.lining.group,
    );
    this.strokes([[...rim, rim[0]]], this.lining.add(this.ink(1.4)), this.lining.group);
    this.pieces.set("membrane", this.lining.group);
    this.scene.add(this.lining.group);

    /* -------------------------- the poached piece ------------------------- */
    // Flakes part along the leaves the flesh is drawn with (see filletMaterial).
    const leaves = options.species.vertebrae * 0.72;
    const first = Math.floor(shape.x(0.31) * leaves);
    const leaf =
      (n: number): Across =>
      (b, h) => {
        const a = Math.abs(b - 0.42);
        const k = (first - n * THIN + 0.5) / leaves;
        let u = 0.35;
        for (let i = 0; i < 6; i++) u = shape.x(0) - k - 0.16 * a - 0.05 * a * a + 0.55 * h * shape.thickness(u, b);
        return u;
      };
    for (let i = 0; i < FLAKES; i++) {
      const o = { from: leaf(i), to: leaf(i + 1), belly: () => veeBack(0.5), nu: 6, nb: 12 };
      const flake = this.piece({ ...o, part: this.poached, name: `feuillet-${i + 1}` });
      flake.flesh.uniforms.uCooked.value = 1;
      flake.flesh.uniforms.uTrimmed.value = 2;
      flake.flesh.uniforms.uMembrane.value = 2;
      this.flakes.push(flake);
    }
    this.loose = this.skinSheet({
      from: leaf(0),
      to: leaf(FLAKES),
      belly: veeBack(0.5),
      nu: 20,
      part: this.poached,
      name: "peau-pochee",
    });
    const bone = (x: number, z: number, a: number): Vec3[] =>
      Array.from({ length: 9 }, (_, i) => {
        const t = i / 8 - 0.5;
        const y = 0.9 * t * t * 0.05;
        return [x + 0.05 * t * Math.cos(a) - y * Math.sin(a), 0.003, z + 0.05 * t * Math.sin(a) + y * Math.cos(a)];
      });
    // Two strokes each, pale on ink: they read on a light board as on a dark one.
    const bones = [bone(0.115, 0.1, 0.5), bone(0.085, 0.118, -0.2), bone(0.128, 0.128, 0.1)];
    this.strokes(bones, this.poached.add(this.ink(4.4)), this.poached.group, 4);
    this.strokes(bones, this.poached.add(this.ink(2, "#fbf3e2")), this.poached.group, 5);
    this.scene.add(this.poached.group);

    this.steps = this.script(vee.map((line) => line.map(v3)));
    this.start();
  }

  private script(vee: Vector3[][]): StepScene<CodPose>[] {
    const { shape, rest } = this;
    const base: CodPose = {
      ...this.basePose(),
      membrane: 0,
      vee: 0,
      strip: 0,
      peel: 0,
      away: 0,
      cuts: 0,
      spread: 0,
      cooked: 0,
      flakes: 0,
    };
    const lined: CodPose = { ...base, membrane: 1 };
    const boned: CodPose = { ...lined, vee: 2, strip: 2, pins: 1 };
    const skinned: CodPose = { ...boned, peel: 1, skin: 0 };
    const tmp = new Vector3();
    const [tailX, headX] = [shape.x(TAB) - 0.012, shape.x(shape.head(0)) + 0.03];
    // The point of the blade slipped under the membrane, at the head end of the belly.
    const under = v3(shape.at(shape.head(0.7) + 0.005, 0.7, 1));
    const lifting = (tip: Vector3): Grip => ({
      tip,
      handle: new Vector3(0.82, 0.24, 0.52).normalize(),
      edge: new Vector3(-0.5, -0.2, 0.84).normalize(),
    });

    return [
      // 1. Se repérer
      this.wholeScene(base),
      // 2. Retirer la membrane noire
      {
        start: { ...base, ...lifting(under) },
        gesture: {
          duration: 3400,
          linear: true,
          apply: (pose, t) => {
            pose.membrane = phase(t, 0.08, 1);
            tmp.copy(under);
            tmp.x -= 0.05 * phase(t, 0.02, 0.3);
            if (t <= 0.34) this.hold(pose, lifting(tmp));
            else carry(pose, lifting(tmp), rest, phase(t, 0.34, 0.66));
          },
        },
      },
      // 3. Retirer les arêtes (coupe en V)
      {
        start: { ...lined, ...this.alongGrip(vee[0][0].clone()) },
        gesture: {
          duration: 5200,
          linear: true,
          apply: (pose, t) => {
            const a = phase(t, 0.03, 0.34);
            const b = phase(t, 0.42, 0.73);
            pose.vee = a + b;
            pose.strip = phase(t, 0.78, 1);
            const one = along(vee[0], a, new Vector3());
            const two = along(vee[1], b, tmp);
            if (t <= 0.34) this.hold(pose, this.alongGrip(one));
            else if (t < 0.42) carry(pose, this.alongGrip(one), this.alongGrip(two), phase(t, 0.34, 0.42), 0.05);
            else if (t <= 0.73) this.hold(pose, this.alongGrip(two));
            else carry(pose, this.alongGrip(two), rest, phase(t, 0.73, 0.92));
          },
        },
      },
      // 4. Lever la peau
      {
        start: {
          ...boned,
          ...this.flatGrip(tailX, 0.005, 1),
          target: new Vector3(0, 0, -0.045),
          width: 1.02,
          height: 0.86,
        },
        gesture: {
          duration: 4800,
          linear: true,
          apply: (pose, t) => {
            pose.peel = phase(t, 0.05, 0.7);
            pose.away = phase(t, 0.76, 1);
            const g = this.flatGrip(tailX + (headX - tailX) * pose.peel, 0.005, 1);
            if (t <= 0.7) this.hold(pose, g);
            else carry(pose, g, rest, phase(t, 0.7, 0.92));
          },
        },
      },
      // 5. Séparer le dos, le ventre et la queue
      {
        start: { ...skinned, ...this.acrossGrip(CUTS[0], 0.12), azimuth: 0.12, width: 1.04, height: 0.76 },
        gesture: {
          duration: 4600,
          linear: true,
          apply: (pose, t) => {
            const last = CUTS.length - 1;
            const f = clamp(t / 0.7, 0, 1) * CUTS.length;
            const i = Math.min(last, Math.floor(f));
            const local = f - i;
            const down = phase(local, 0.05, 0.5);
            const up = phase(local, 0.55, 1);
            pose.cuts = i + down;
            const u = i < last ? CUTS[i] + (CUTS[i + 1] - CUTS[i]) * up : CUTS[i];
            const g = this.acrossGrip(u, 0.12 - 0.108 * down + (i < last ? 0.108 * up : 0));
            if (t <= 0.7) this.hold(pose, g);
            else carry(pose, this.acrossGrip(CUTS[last], 0.012), rest, phase(t, 0.7, 0.9), 0.12);
            pose.spread = phase(t, 0.74, 1);
          },
        },
      },
      // 6. Effeuiller
      {
        start: {
          ...skinned,
          fillet: 0,
          cooked: 1,
          tool: 0.5,
          target: new Vector3(0.01, 0, 0.0),
          polar: 0.6,
          width: 0.56,
          height: 0.42,
        },
        gesture: {
          duration: 3000,
          apply: (pose, t) => {
            pose.flakes = t;
          },
        },
      },
    ];
  }

  protected arrange(p: CodPose, xray: number) {
    this.placeWhole(p, xray);

    const lifted = 0.19 + 0.42 * clamp(p.membrane / 0.75, 0, 1);
    for (const m of this.meats) m.flesh.uniforms.uMembrane.value = p.membrane > 0.001 ? lifted : 0;
    const off = clamp((p.membrane - 0.35) / 0.65, 0, 1);
    this.lining.apply(off * p.fillet * (1 - clamp(p.vee * 6, 0, 1)), 0);
    this.lining.group.position.set(0, 0.03 * (1 - off), 0.05 + 0.145 * off);

    // The V: once the strip is out, the two cut faces have a contour of their own.
    this.strip.group.visible = p.strip < 1.9;
    this.strip.group.position.set(0, 0.06 * Math.sin(Math.PI * clamp(p.strip, 0, 1)), 0.235 * Math.min(1, p.strip));
    this.groove.visible = p.strip > 0.01 && p.spread <= 0.001;
    this.strip.contour.visible = p.strip > 0.01;
    this.drawn(this.veeLines[0], p.vee, p.strip);
    this.drawn(this.veeLines[1], p.vee - 1, p.strip);
    this.cutLines.forEach((line, i) => this.drawn(line, p.cuts - i, p.spread));
    const gone = p.strip < 1.9 ? p.strip : p.spread;
    this.accent.opacity = p.fillet * (1 - clamp(gone / 0.25, 0, 1));

    // Skinning, then the cuts of the fishmonger.
    const freed = clamp(p.peel / 0.08, 0, 1);
    this.main.position.set(0, 0.004 * freed, -0.3 * p.away);
    if (this.tab.seams) this.tab.seams.visible = p.peel > 0.5;
    if (this.rear.seams) this.rear.seams.visible = p.spread > 0.001;
    this.heel.visible = p.peel > 0.5;
    this.tab.group.visible = p.peel < 0.999 || p.skin > 0.01;
    if (p.peel > 0) this.tab.group.position.set(0, -0.004 * freed, 0.3 * p.away);
    else this.tab.group.position.set(0, 0, 0);
    const s = p.spread;
    this.back.group.visible = s <= 0.001;
    if (this.belly.seams) this.belly.seams.visible = s > 0.001;
    this.belly.group.position.set(0.02 * s, 0, 0.05 * s);
    this.rear.group.position.set(-0.05 * s, 0, 0);
    this.portions.forEach((piece, i) => {
      piece.group.visible = s > 0.001;
      piece.group.position.set((0.045 - 0.025 * i) * s, 0, -0.02 * s);
    });

    this.poached.apply(p.cooked, 0);
    const k = easeInOut(clamp(p.flakes, 0, 1));
    this.flakes.forEach((flake, i) => {
      const from = i - (FLAKES - 1) / 2;
      const g = flake.group;
      // Around its own foot: a flake slides off the next one, turns a little and leans back.
      const foot = this.shape.x(0.31 + (i * THIN) / 38);
      const wild = Math.sin(i * 12.9 + 1.3);
      g.rotation.set(0, 0.24 * wild * k, 0.42 * k, "YXZ");
      const pivot = FOOT.set(foot, 0, -0.07).applyEuler(g.rotation);
      g.position.set(foot - 0.205 - from * 0.024 * k, 0.001, 0.005 + 0.016 * Math.sin(i * 7.7) * k).sub(pivot);
    });
    // The skin comes away first.
    this.loose.position.set(-0.205, 0.001, 0.075 - 0.14 * k);
  }
}

const FOOT = new Vector3();
