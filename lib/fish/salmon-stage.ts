import {
  BoxGeometry,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Quaternion,
  type ShaderMaterial,
  Vector3,
} from "three";
import type { Line2 } from "three/addons/lines/Line2.js";
import type { LineMaterial } from "three/addons/lines/LineMaterial.js";
import type { Vec3 } from "./body";
import { filletLine } from "./fillet";
import { FilletStage, type FilletPart, type FilletPose } from "./fillet-stage";
import { filletMaterial } from "./materials";
import { Part, type StepScene, along, carry, clamp, easeInOut, phase, v3 } from "../plate/plate-stage";
import { type FishStageOptions } from "./fish-plate";

/**
 * « Préparer un filet de saumon »: the fillet is trimmed, boned, cut into
 * portions on its skin, then skinned, rid of its brown muscle and diced.
 */

interface SalmonPose extends FilletPose {
  /** Parer: the cut along the belly, then the edge leaving (1). */
  trimCut: number;
  trim: number;
  /** Cuts made across (one after the other), then the portions drawn apart. */
  cuts: number;
  spread: number;
  /** Lever la peau: how far the blade has gone, then the flesh set aside from its skin. */
  peel: number;
  away: number;
  /** Skin side up (1), and how much of the brown muscle is shaved off. */
  flip: number;
  shave: number;
  /** The block to dice: its presence, the slices (1), the sticks (2), the dice in a heap (3). */
  block: number;
  dice: number;
}

/** The belly edge that is trimmed off starts here, between back (0) and belly (1). */
const TRIM = 0.85;
/** Where the portions are cut: a head piece, four pavés, a tail piece. */
const CUTS = [0.335, 0.417, 0.499, 0.581, 0.663];
/** The bit of flesh left on the skin at the tail, to hold it by. */
const TAB = 0.955;
/** Height of a fillet turned over: its flesh side lies on the board. */
const TURNED = 0.06;
const DIE = 0.0066;

export class SalmonStage extends FilletStage<SalmonPose> {
  private readonly main = new Group();
  private readonly meat: FilletPart;
  private readonly tab: FilletPart;
  private readonly strip: FilletPart;
  private readonly portions: FilletPart[] = [];
  private readonly sheet: Group;
  private readonly portionSkins: Group[] = [];
  private readonly accent: LineMaterial;
  private readonly trimLine: Line2;
  private readonly cutLines: Line2[];
  private readonly shaving = new Part();
  private readonly cubes = new Part();
  private readonly dice: InstancedMesh;
  private readonly diceFlesh: ShaderMaterial;
  private readonly cells: Array<{ i: number; j: number; k: number; rest: Vector3; heap: Vector3; turn: Quaternion }>;
  private readonly grid: [number, number, number];

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: FishStageOptions) {
    super(canvas, host, options);
    const { shape } = this;
    const end = shape.tail;
    this.drawWhole();

    /* ------------------------------- fillet ------------------------------- */
    this.fillet.group.add(this.main);
    const body = { belly: () => TRIM, parent: this.main };
    this.meat = this.piece({ ...body, name: "chair", from: () => 0, to: () => TAB, nu: 80, seams: ["to"] });
    this.tab = this.piece({ ...body, from: () => TAB, to: () => end, nu: 3, seams: ["from"] });
    this.strip = this.piece({ name: "bordure", from: () => 0, to: () => end, back: () => TRIM, nu: 60, nb: 4 });
    this.drawPins(this.meat.group);
    const stops = [0, ...CUTS, end];
    for (let i = 0; i < stops.length - 1; i++) {
      const o = { from: () => stops[i], to: () => stops[i + 1] };
      const p = this.piece({ ...o, belly: () => TRIM, name: `pave-${i}`, nu: 14 });
      this.portions.push(p);
      this.portionSkins.push(this.skinSheet({ ...o, belly: TRIM, nu: 12 }));
    }
    this.sheet = this.skinSheet({ from: () => 0, to: () => end, belly: TRIM, name: "peau", nu: 60 });

    this.accent = this.ink(3.4, this.palette.accent);
    const trimPath = filletLine(shape, [end, TRIM], [shape.head(TRIM), TRIM], 1, 60);
    this.trimLine = this.cut(trimPath, this.accent, this.fillet.group);
    this.cutLines = CUTS.map((u) =>
      this.cut(filletLine(shape, [u, 0], [u, TRIM], 1, 24), this.accent, this.fillet.group),
    );

    /* ---------------- the brown muscle, once shaved off ------------------- */
    const ribbon: Vec3[] = [];
    const wide = (t: number) => 0.021 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.95)) + 0.003;
    for (let i = 0; i <= 40; i++)
      ribbon.push([0.33 - (0.64 * i) / 40, 0.004 + 0.003 * Math.sin(i * 0.9), -wide(i / 40)]);
    for (let i = 40; i >= 0; i--)
      ribbon.push([0.33 - (0.64 * i) / 40, 0.004 + 0.003 * Math.sin(i * 0.9), wide(i / 40)]);
    const flat = this.ribbon(ribbon);
    this.mesh(flat, this.shaving.add(this.fill(this.palette.darkFlesh)), this.shaving.group);
    this.strokes([[...ribbon, ribbon[0]]], this.shaving.add(this.ink(1.4)), this.shaving.group);
    this.pieces.set("parure", this.shaving.group);
    this.scene.add(this.shaving.group);

    /* -------------------------------- dice -------------------------------- */
    this.diceFlesh = this.cubes.add(
      this.keep(filletMaterial(this.palette, { leaves: options.species.vertebrae * 0.72, cavityTo: 0.64 })),
    );
    this.diceFlesh.defines = { DICE: "" };
    this.diceFlesh.uniforms.uTrimmed.value = 2;
    const [nx, nz, ny] = (this.grid = [10, 11, 7]);
    const [u0, b0] = [0.34, 0.14];
    this.cells = [];
    const rests: number[] = [];
    const uvs: number[] = [];
    const width = this.body.top(u0) - this.body.bottom(u0);
    // Pseudo-random, but the same heap every time.
    const rnd = (n: number) => {
      const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
      return v - Math.floor(v);
    };
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        for (let k = 0; k < ny; k++) {
          const u = u0 + (i + 0.5) * DIE;
          const b = b0 + ((j + 0.5) * DIE) / width;
          const at = shape.at(u, b, 0);
          rests.push(at[0], (k + 0.5) * DIE, at[2]);
          uvs.push(u, b);
          this.cells.push({
            i,
            j,
            k,
            rest: new Vector3(((nx - 1) / 2 - i) * DIE, (k + 0.5) * DIE, (j - (nz - 1) / 2) * DIE),
            heap: new Vector3(),
            turn: new Quaternion().setFromAxisAngle(
              new Vector3(rnd(rests.length) - 0.5, 1.2, rnd(rests.length + 1) - 0.5).normalize(),
              rnd(rests.length + 2) * Math.PI,
            ),
          });
        }
      }
    }
    // The heap: layers of cells on discs that shrink going up.
    const order = this.cells.map((_, n) => n).sort((a, b) => rnd(a * 3 + 1) - rnd(b * 3 + 1));
    const pitch = DIE * 1.34;
    let next = 0;
    for (let layer = 0; next < order.length; layer++) {
      const r = Math.max(1.5, 10.5 - layer * 1.9);
      for (let x = -11; x <= 11; x++) {
        for (let z = -11; z <= 11; z++) {
          if (x * x + z * z > r * r || next >= order.length) continue;
          const n = order[next++];
          const s = n * 7 + layer;
          this.cells[n].heap.set(
            (x + 0.45 * (rnd(s) - 0.5)) * pitch,
            DIE * (0.6 + layer * 1.05 + 0.25 * rnd(s + 1)),
            (z + 0.45 * (rnd(s + 2) - 0.5)) * pitch,
          );
        }
      }
    }
    const box = this.keep(new BoxGeometry(DIE * 0.985, DIE * 0.985, DIE * 0.985));
    box.setAttribute("rest", new InstancedBufferAttribute(new Float32Array(rests), 3));
    box.setAttribute("restUv", new InstancedBufferAttribute(new Float32Array(uvs), 2));
    this.dice = new InstancedMesh(box, this.diceFlesh, this.cells.length);
    this.dice.frustumCulled = false;
    this.keep(this.dice);
    this.cubes.group.add(this.dice);
    this.scene.add(this.cubes.group);

    this.steps = this.script(trimPath.map(v3));
    this.start();
  }

  private script(trimPath: Vector3[]): StepScene<SalmonPose>[] {
    const { shape, rest } = this;
    const base: SalmonPose = {
      ...this.basePose(),
      trimCut: 0,
      trim: 0,
      cuts: 0,
      spread: 0,
      peel: 0,
      away: 0,
      flip: 0,
      shave: 0,
      block: 0,
      dice: 0,
    };
    const trimmed: SalmonPose = { ...base, trimCut: 1, trim: 2 };
    const boned: SalmonPose = { ...trimmed, pins: 1 };
    const skinned: SalmonPose = { ...boned, peel: 1, skin: 0 };
    const tmp = new Vector3();
    const [tailX, headX] = [shape.x(TAB) - 0.012, shape.x(shape.head(0)) + 0.03];
    const last = CUTS.length - 1;

    return [
      // 1. Se repérer
      this.wholeScene(base),
      // 2. Parer
      {
        start: { ...base, ...this.alongGrip(trimPath[0].clone()) },
        gesture: {
          duration: 3400,
          linear: true,
          apply: (pose, t) => {
            pose.trimCut = phase(t, 0.04, 0.6);
            pose.trim = phase(t, 0.66, 1);
            along(trimPath, pose.trimCut, tmp);
            if (t <= 0.6) this.hold(pose, this.alongGrip(tmp));
            else carry(pose, this.alongGrip(tmp), rest, phase(t, 0.6, 0.84));
          },
        },
      },
      // 3. Désarêter
      this.pinScene({ ...trimmed, target: new Vector3(0.04, 0, 0.05), width: 0.98, height: 0.7 }, 330),
      // 4. Détailler en pavés
      {
        start: { ...boned, ...this.acrossGrip(CUTS[0], 0.12), azimuth: 0.12, width: 1.08, height: 0.74 },
        gesture: {
          duration: 5600,
          linear: true,
          apply: (pose, t) => {
            const f = clamp(t / 0.72, 0, 1) * CUTS.length;
            const i = Math.min(last, Math.floor(f));
            const local = f - i;
            // Down through the flesh and the skin, then up and over to the next cut.
            const down = phase(local, 0.05, 0.5);
            const up = phase(local, 0.55, 1);
            pose.cuts = i + down;
            const u = i < last ? CUTS[i] + (CUTS[i + 1] - CUTS[i]) * up : CUTS[i];
            const g = this.acrossGrip(u, 0.12 - 0.108 * down + (i < last ? 0.108 * up : 0));
            if (t <= 0.72) this.hold(pose, g);
            else carry(pose, this.acrossGrip(CUTS[last], 0.012), rest, phase(t, 0.72, 0.92), 0.12);
            pose.spread = phase(t, 0.76, 1);
          },
        },
      },
      // 5. Lever la peau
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
      // 6. Retirer la chair brune
      {
        start: {
          ...skinned,
          flip: 1,
          ...this.flatGrip(headX - 0.02, TURNED + 0.004, -1),
          target: new Vector3(0, 0, 0.06),
        },
        gesture: {
          duration: 4200,
          linear: true,
          apply: (pose, t) => {
            pose.shave = phase(t, 0.05, 1);
            const run = phase(t, 0.05, 0.68);
            const g = this.flatGrip(headX - 0.02 + (tailX - headX) * run, TURNED + 0.004, -1);
            if (t <= 0.68) this.hold(pose, g);
            else carry(pose, g, rest, phase(t, 0.68, 0.92));
          },
        },
      },
      // 7. Tailler en dés
      {
        start: {
          ...skinned,
          shave: 1,
          flip: 1,
          fillet: 0,
          block: 1,
          ...this.dicing(0),
          target: new Vector3(0.015, 0.01, 0.012),
          azimuth: 0.35,
          polar: 0.72,
          width: 0.42,
          height: 0.31,
        },
        gesture: {
          duration: 6400,
          linear: true,
          apply: (pose, t) => {
            pose.dice = 1.0 * clamp(t / 0.34, 0, 1) + clamp((t - 0.42) / 0.34, 0, 1) + phase(t, 0.8, 1);
            const g = this.dicing(Math.min(2, pose.dice));
            const away = { tip: new Vector3(-0.13, 0.014, 0.115), handle: rest.handle, edge: rest.edge };
            if (t < 0.34 || (t >= 0.42 && t < 0.76)) this.hold(pose, g);
            else if (t < 0.42) carry(pose, this.dicing(0.999), this.dicing(1), phase(t, 0.34, 0.42), 0.03);
            else carry(pose, this.dicing(2), away, phase(t, 0.76, 0.9), 0.05);
          },
        },
      },
    ];
  }

  /** The knife on the block: across for the slices, then along for the sticks. */
  private dicing(d: number) {
    const [nx, nz] = this.grid;
    const chop = (n: number, f: number) => 0.012 + 0.045 * Math.abs(Math.cos(Math.PI * f * n));
    if (d < 1) {
      const x = (nx / 2 - d * nx) * DIE * (1 + 0.4 * d);
      return {
        tip: new Vector3(x, chop(nx, d), -0.075),
        handle: new Vector3(0, 0.12, 1).normalize(),
        edge: new Vector3(0, -1, 0.12).normalize(),
      };
    }
    const f = d - 1;
    const z = (-nz / 2 + f * nz) * DIE * (1 + 0.3 * f);
    return {
      tip: new Vector3(-0.085, chop(nz, f), z),
      handle: new Vector3(1, 0.12, 0).normalize(),
      edge: new Vector3(0.12, -1, 0).normalize(),
    };
  }

  protected turnsOver(from: SalmonPose, to: SalmonPose) {
    return Math.abs(from.flip - to.flip) > 0.5;
  }

  protected arrange(p: SalmonPose, xray: number) {
    this.placeWhole(p, xray);
    const apart = p.spread > 0.001;
    this.main.visible = !apart;
    this.sheet.visible = !apart;
    this.portions.forEach((piece, i) => {
      const x = -(i - (this.portions.length - 1) / 2) * 0.026 * p.spread;
      for (const g of [piece.group, this.portionSkins[i]]) {
        g.visible = apart;
        g.position.x = x;
      }
    });

    this.strip.group.visible = p.trim < 1.9;
    this.strip.group.position.set(0, 0, 0.045 * Math.min(1, p.trim) + 0.5 * Math.max(0, p.trim - 1));
    this.drawn(this.trimLine, p.trimCut, p.trim);
    this.cutLines.forEach((line, i) => this.drawn(line, p.cuts - i, p.spread));
    this.accent.opacity = p.fillet * (1 - clamp(Math.max(p.trim, p.spread) / 0.25, 0, 1));
    if (p.trim >= 1.9) this.accent.opacity = p.fillet * (1 - clamp(p.spread / 0.25, 0, 1));

    // Once skinned, the flesh is set aside from its skin, then turned over.
    const freed = clamp(p.peel / 0.08, 0, 1);
    for (const part of [this.meat, this.tab]) if (part.seams) part.seams.visible = p.peel > 0.5;
    this.tab.group.visible = p.peel < 0.999 || p.skin > 0.01;
    const f = easeInOut(clamp(p.flip, 0, 1));
    this.meat.group.rotation.x = Math.PI * f;
    this.meat.group.position.set(0, 0.004 * freed + TURNED * f + 0.1 * Math.sin(Math.PI * f), -0.27 * p.away * (1 - f));
    this.meat.flesh.uniforms.uTrimmed.value = p.shave > 0 ? 0.17 + 0.83 * clamp(p.shave / 0.68, 0, 1) : 0;

    // The shaving comes off behind the blade, then lands on the cook's side.
    const off = clamp((p.shave - 0.62) / 0.38, 0, 1) * p.fillet;
    this.shaving.apply(off, 0);
    this.shaving.group.position.set(0, TURNED * (1 - off), 0.155 * off + 0.02);

    this.cubes.apply(p.block, 0);
    if (p.block > 0.01) this.moveDice(p.dice);
  }

  private moveDice(d: number) {
    const [nx, nz] = this.grid;
    const pile = easeInOut(clamp(d - 2, 0, 1));
    this.diceFlesh.uniforms.uGrid.value.set(clamp(d * 4, 0, 1), clamp(d * 2 - 3.6, 0, 1), clamp(d * 4 - 4, 0, 1));
    this.cells.forEach((c, n) => {
      // A gap opens behind the blade, slice after slice, then stick after stick.
      const slices = clamp(clamp(d, 0, 1) * nx - c.i, 0, 1);
      const sticks = clamp(clamp(d - 1, 0, 1) * nz - c.j, 0, 1);
      POS.copy(c.rest);
      POS.x -= 0.0028 * (c.i - (1 - slices) * 0.5) * clamp(d * nx - c.i, 0, 1);
      POS.z += 0.0022 * c.j * sticks;
      POS.lerp(c.heap, pile);
      POS.y += 0.03 * Math.sin(Math.PI * pile);
      TURN.identity().slerp(c.turn, pile);
      this.dice.setMatrixAt(n, MATRIX.compose(POS, TURN, ONE));
    });
    this.dice.instanceMatrix.needsUpdate = true;
  }
}

const POS = new Vector3();
const TURN = new Quaternion();
const ONE = new Vector3(1, 1, 1);
const MATRIX = new Matrix4();
