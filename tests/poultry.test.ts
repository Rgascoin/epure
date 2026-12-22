import { Box3, Vector3, type BufferGeometry } from "three";
import { describe, expect, it } from "vitest";
import { meshSolid, mirrored } from "@/lib/plate/solid";
import { BONES, CARCASS, JOINTS, PIECES, SLICES, WHOLE, carcass, skin } from "@/lib/poultry/bird";
import { poultryGuides } from "@/lib/poultry/guides";
import { poultryPlate } from "@/lib/poultry/plate";

/** The bird of the « Volaille » plates: its pieces fit together and its bones stay inside. */

const STEP = 0.016;

/** Volume enclosed by a mesh: wrong as soon as it has a hole or a face turned the wrong way. */
function volume(g: BufferGeometry) {
  const at = g.getAttribute("position");
  const index = g.getIndex()!;
  const [a, b, c] = [new Vector3(), new Vector3(), new Vector3()];
  let v = 0;
  for (let i = 0; i < index.count; i += 3) {
    a.fromBufferAttribute(at, index.getX(i));
    b.fromBufferAttribute(at, index.getX(i + 1));
    c.fromBufferAttribute(at, index.getX(i + 2));
    v += a.dot(b.cross(c)) / 6;
  }
  return v;
}

describe("le poulet en volume", () => {
  const whole = meshSolid(WHOLE.faces, WHOLE.box, STEP);
  const left = meshSolid(CARCASS.faces, CARCASS.box, STEP);
  const pieces = Object.entries(PIECES).map(([name, p]) => ({ name, solid: meshSolid(p.faces, p.box, STEP) }));

  it("donne des morceaux finis et fermés", () => {
    for (const { solid } of [...pieces, { solid: whole }, { solid: left }]) {
      const at = Array.from(solid.geometry.getAttribute("position").array);
      expect(at.every(Number.isFinite)).toBe(true);
      expect(Array.from(solid.geometry.getAttribute("normal").array).every(Number.isFinite)).toBe(true);
      expect(volume(solid.geometry)).toBeGreaterThan(0);
    }
  });

  it("retrouve la volaille entière en réunissant ses huit morceaux et la carcasse", () => {
    const sum = volume(left.geometry) + 2 * pieces.reduce((v, p) => v + volume(p.solid.geometry), 0);
    expect(sum / volume(whole.geometry)).toBeGreaterThan(0.94);
    expect(sum / volume(whole.geometry)).toBeLessThan(1.04);
  });

  it("a un côté gauche et un côté droit de même volume", () => {
    for (const { solid } of pieces) expect(volume(mirrored(solid).geometry)).toBeCloseTo(volume(solid.geometry), 6);
  });

  it("tient dans les boîtes où l’on cherche chaque morceau", () => {
    for (const { name, solid } of pieces) {
      solid.geometry.computeBoundingBox();
      const found = solid.geometry.boundingBox!;
      const [lo, hi] = PIECES[name as keyof typeof PIECES].box;
      const box = new Box3(new Vector3(...lo), new Vector3(...hi)).expandByScalar(STEP * 1.5);
      expect(box.containsBox(found), name).toBe(true);
    }
  });

  it("a ses articulations sous la peau, la hanche contre la carcasse", () => {
    for (const [name, p] of Object.entries(JOINTS)) expect(skin(...p), name).toBeLessThan(0);
    expect(Math.abs(carcass(...JOINTS.hip))).toBeLessThan(0.03);
  });

  it("garde ses os à l’intérieur, le bout du pilon mis à part", () => {
    for (const [name, parts] of Object.entries(BONES)) {
      for (const b of parts) {
        const at = meshSolid([{ field: b.field, kind: 0 }], b.box, 0.009).geometry.getAttribute("position");
        for (let i = 0; i < at.count; i++) {
          const p = [at.getX(i), at.getY(i), at.getZ(i)] as const;
          expect(skin(...p), `${name} ${p.join(" ")}`).toBeLessThan(0.004);
        }
      }
    }
  });

  it("a des tranches de blanc qui refont le blanc", () => {
    const sum = SLICES.reduce((v, s) => v + volume(meshSolid(s.faces, s.box, 0.012).geometry), 0);
    const breast = volume(meshSolid(PIECES.breast.faces, PIECES.breast.box, 0.012).geometry);
    expect(sum / breast).toBeGreaterThan(0.95);
    expect(sum / breast).toBeLessThan(1.04);
  });
});

describe("les guides de volaille", () => {
  it("rappellent la cuisson à cœur et ne font jamais rincer la volaille crue", () => {
    for (const g of poultryGuides) {
      const text = JSON.stringify(g);
      expect(text, g.slug).toContain("74 °C");
      expect(text, g.slug).toMatch(/[Ll]av(ez|é)/);
      for (const sentence of text.split(/[.?!]/).filter((s) => /\brinc/i.test(s)))
        expect(sentence, g.slug).toMatch(/sans |ne |pas|Faut-il/);
    }
  });

  it("ont un dessin fait de tracés valides", () => {
    for (const g of poultryGuides) {
      const { shapes, marks, cuts } = poultryPlate(g.plate);
      expect(cuts.length).toBeGreaterThan(0);
      for (const d of [...shapes, ...marks, ...cuts]) {
        expect(d.startsWith("M")).toBe(true);
        expect(d).not.toMatch(/NaN|undefined|Infinity/);
      }
    }
  });
});
