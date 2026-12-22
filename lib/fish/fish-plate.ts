import { CircleGeometry, Color, type MeshBasicMaterial } from "three";
import type { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { PlateStage, SIDES, v3, type BasePose, type Board, type Part, type StageOptions } from "../plate/plate-stage";
import { createBody, type Body, type Species, type Vec3 } from "./body";
import { caudalFin, medianFin, pairedFin, skeleton, skinCircle, skinLine, type Fin } from "./build";
import { createPalette, type Palette } from "./materials";

export interface FishStageOptions extends StageOptions {
  species: Species;
}

/** What the fish plates share: the body of the species, its colours, and how its head, fins and bones are drawn. */
export abstract class FishPlateStage<P extends BasePose> extends PlateStage<P> {
  protected readonly body: Body;
  protected declare readonly palette: Palette;
  protected declare readonly options: FishStageOptions;

  constructor(canvas: HTMLCanvasElement, host: HTMLElement, options: FishStageOptions, board: Board) {
    super(canvas, host, options, createPalette(options.palette, options.species.look), board);
    this.body = createBody(options.species);
  }

  /** The marks of the head: gill cover, mouth, eyes, and the barbel of the fish that have one. */
  protected drawHead(part: Part, fine: LineMaterial) {
    const { body, palette } = this;
    const sp = this.options.species;
    const fish = part.group;
    const skinInk = part.add(this.ink(1.5), 0.55);
    const head: Vec3[][] = [];
    const thin: Vec3[][] = [];
    for (const side of SIDES) {
      head.push(skinLine(body, sp.head.opercle, side), skinLine(body, sp.head.mouth, side, 12));
      head.push(skinCircle(body, sp.head.eye.u, sp.head.eye.y, sp.head.eye.r, side));
      thin.push(skinLine(body, sp.head.preopercle, side, 14));
      // The eye: a golden iris, the pupil and a glint, as small discs laid on the skin.
      const th = body.theta(side, body.sAt(sp.head.eye.u, sp.head.eye.y));
      const out = v3(body.normal(sp.head.eye.u, th));
      const disc = (radius: number, color: string, off: number, du = 0, dy = 0) => {
        const centre = v3(body.onSkin(sp.head.eye.u + du, sp.head.eye.y + dy, side, off));
        const m = this.mesh(new CircleGeometry(radius, 24), part.add(this.fill(color)), fish, 3);
        m.position.copy(centre);
        m.lookAt(centre.clone().add(out));
      };
      const r = sp.head.eye.r;
      disc(r, palette.iris, 0.002);
      disc(r * 0.55, palette.ink, 0.003, -0.002);
      disc(r * 0.17, "#ffffff", 0.004, -0.006, r * 0.3);
    }
    if (sp.head.barbel) head.push(sp.head.barbel.map(([u, y]): Vec3 => [body.x(u), y, 0]));
    this.strokes(head, skinInk, fish);
    this.strokes(thin, fine, fish);
  }

  /** The fins: the ones a cook trims (ébarber) in `trimmed`, the tail fin with the fish itself. */
  protected drawFins(part: Part, trimmed: Part) {
    const { body, palette } = this;
    const { fins } = this.options.species;
    const finRay = `#${new Color(palette.fin).lerp(new Color(palette.ink), 0.62).getHexString()}`;
    const addFin = (fin: Fin, to: Part, fillMaterial: MeshBasicMaterial, inkMaterial: LineMaterial) => {
      this.mesh(fin.geometry, fillMaterial, to.group, 1);
      this.strokes([fin.outline, ...fin.rays], inkMaterial, to.group);
    };
    const finFill = trimmed.add(this.fill(palette.fin, 0.9), 0.7, 0.9);
    const finInk = trimmed.add(this.ink(1, finRay), 0.45);
    for (const fin of [...fins.dorsal, ...fins.anal]) addFin(medianFin(body, fin), trimmed, finFill, finInk);
    for (const side of SIDES) {
      addFin(pairedFin(body, fins.pectoral, side), trimmed, finFill, finInk);
      addFin(pairedFin(body, fins.pelvic, side), trimmed, finFill, finInk);
    }
    part.group.add(trimmed.group);
    addFin(caudalFin(body), part, part.add(this.fill(palette.fin, 0.9), 0.7, 0.9), part.add(this.ink(1, finRay)));
  }

  protected drawBones(part: Part) {
    const bones = skeleton(this.body);
    const boneThick = part.add(this.ink(3.4));
    const boneThin = part.add(this.ink(1.5));
    this.boneInks.push(boneThick, boneThin);
    // Drawn on both sides of the median plane: the carcass is looked at from each flank in turn.
    for (const side of SIDES) {
      const flank = (lines: Vec3[][]) => lines.map((l) => l.map((q): Vec3 => [q[0], q[1], -side * q[2]]));
      this.strokes(flank(bones.spine), boneThick, part.group, 6);
      this.strokes(flank([...bones.bones, bones.cavity]), boneThin, part.group, 6);
    }
    return bones;
  }
}
