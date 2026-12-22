import type { GestureDrawing } from "@/lib/cuts";
import type { PlateName, SpeciesSlug } from "@/lib/fish/guide";
import { fishPlate, type FishPlate, type PlateCuts } from "@/lib/fish/plate";
import { bar } from "@/lib/fish/species/bar";
import { cabillaud } from "@/lib/fish/species/cabillaud";
import { saumon } from "@/lib/fish/species/saumon";
import type { PoultryPlateName } from "@/lib/poultry/guide";
import { poultryPlate } from "@/lib/poultry/plate";
import type { Tool } from "@/lib/tools";

/*
 * The drawings of the « Outils » section: ink line, one touch of the accent.
 * Plain SVG with explicit colours, so the same drawings serve the pages
 * (colours from CSS variables) and the Open Graph images (fixed colours).
 */

interface ArtProps {
  className?: string;
  ink?: string;
  accent?: string;
  /** Fill of the shapes, to hide what is behind them. */
  paper?: string;
  width?: number;
  height?: number;
}

const species = { bar, saumon, cabillaud };
const marked: Record<PlateName, PlateCuts> = {
  filets: "fillet",
  "filet-de-saumon": "portions",
  gravlax: "slices",
  "filet-de-cabillaud": "portions",
};
const drawn = new Map<string, FishPlate>();
function plateOf(slug: SpeciesSlug, name: PlateName): FishPlate {
  const key = `${slug}:${name}`;
  const plate = drawn.get(key) ?? fishPlate(species[slug], marked[name]);
  drawn.set(key, plate);
  return plate;
}

/** The fish of a guide in profile (a bar by default), with the cuts of its gesture in the accent colour. */
export function FishArt({
  className,
  ink = "currentColor",
  accent = "var(--accent)",
  paper = "none",
  width,
  height,
  of,
}: ArtProps & { of?: { species: SpeciesSlug; plate: PlateName } }) {
  const plate = plateOf(of?.species ?? "bar", of?.plate ?? "filets");
  return (
    <svg
      viewBox={plate.viewBox}
      className={className}
      width={width}
      height={height}
      fill="none"
      stroke={ink}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {plate.fins.map((d) => (
        <path key={d} d={d} fill={paper} strokeWidth="5" />
      ))}
      <path d={plate.body} fill={paper} />
      {plate.marks.map((d) => (
        <path key={d} d={d} strokeWidth="4" opacity="0.7" />
      ))}
      <circle {...plate.eye} strokeWidth="5" />
      <circle cx={plate.eye.cx} cy={plate.eye.cy} r={plate.eye.r * 0.4} fill={ink} stroke="none" />
      {plate.cuts.map((d) => (
        <path key={d} d={d} stroke={accent} strokeWidth="9" strokeDasharray="22 18" />
      ))}
    </svg>
  );
}

const poultryPlates: PoultryPlateName[] = ["poulet-cru", "volaille-rotie", "magret"];

/**
 * The bird of a guide on its back, seen from the side, or a magret from above.
 * `cover` is the colour behind the drawing: the leg and the wing hide the body with it.
 */
export function BirdArt({
  className,
  ink = "currentColor",
  accent = "var(--accent)",
  paper = "none",
  width,
  height,
  plate = "poulet-cru",
  cover = paper === "none" ? "var(--bg)" : paper,
}: ArtProps & { plate?: PoultryPlateName; cover?: string }) {
  const { viewBox, shapes, marks, cuts } = poultryPlate(plate);
  return (
    <svg
      viewBox={viewBox}
      className={className}
      width={width}
      height={height}
      fill="none"
      stroke={ink}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {shapes.map((d, i) => (
        <path key={d} d={d} fill={i ? cover : paper} strokeWidth={i ? 5.5 : 7} />
      ))}
      {marks.map((d) => (
        <path key={d} d={d} strokeWidth="4" opacity="0.6" />
      ))}
      {cuts.map((d) => (
        <path key={d} d={d} stroke={accent} strokeWidth="9" strokeDasharray="22 18" />
      ))}
    </svg>
  );
}

/** The drawing of a gesture, whatever its category. */
export function GestureArt({ of, cover, ...props }: ArtProps & { of: GestureDrawing; cover?: string }) {
  const plate = poultryPlates.find((p) => p === of.plate);
  return plate ? (
    <BirdArt {...props} cover={cover} plate={plate} />
  ) : (
    <FishArt {...props} of={{ species: of.species as SpeciesSlug, plate: of.plate as PlateName }} />
  );
}

/** A kitchen timer: a dial, its minute marks, and the time left in the accent colour. */
export function TimerArt({
  className,
  ink = "currentColor",
  accent = "var(--accent)",
  paper = "none",
  width,
  height,
}: ArtProps) {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const r0 = i % 3 === 0 ? 62 : 68;
    return {
      x1: 100 + Math.sin(a) * r0,
      y1: 112 - Math.cos(a) * r0,
      x2: 100 + Math.sin(a) * 76,
      y2: 112 - Math.cos(a) * 76,
    };
  });
  // The time left: a third of the dial, from 12 o'clock.
  const end = (Math.PI * 2) / 3;
  const arc = `M100 22 A90 90 0 0 1 ${(100 + Math.sin(end) * 90).toFixed(1)} ${(112 - Math.cos(end) * 90).toFixed(1)}`;
  return (
    <svg
      viewBox="0 0 200 210"
      className={className}
      width={width}
      height={height}
      fill="none"
      stroke={ink}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M88 8h24M100 8v14" />
      <circle cx="100" cy="112" r="90" fill={paper} />
      {ticks.map((t, i) => (
        <line key={i} {...t} strokeWidth={i % 3 === 0 ? 3.5 : 2} />
      ))}
      <path d={arc} stroke={accent} strokeWidth="9" />
      <path d="M100 112 L139 135" strokeWidth="5" />
      <circle cx="100" cy="112" r="6" fill={ink} stroke="none" />
    </svg>
  );
}

/** A saucepan, its whisk, and the sauce in the accent colour. */
export function SauceArt({
  className,
  ink = "currentColor",
  accent = "var(--accent)",
  paper = "none",
  width,
  height,
}: ArtProps) {
  return (
    <svg
      viewBox="0 0 270 210"
      className={className}
      width={width}
      height={height}
      fill="none"
      stroke={ink}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* steam */}
      <path d="M62 64q-9-12 0-24t0-24M88 60q-8-10 0-20" strokeWidth="2.5" />
      {/* pan */}
      <path d="M40 96h146v58a24 24 0 0 1-24 24H64a24 24 0 0 1-24-24z" fill={paper} />
      <path d="M30 96h166" />
      <path d="M190 110h64" strokeWidth="9" />
      {/* the sauce */}
      <path d="M52 124q15-10 30 0t30 0t30 0t30 0" stroke={accent} strokeWidth="9" />
      {/* whisk */}
      <path d="M170 14 134 96" strokeWidth="5" />
      <path d="M134 96c-26 12-40 42-22 62M134 96c8 26-2 52-22 62M134 96c-12 20-18 42-22 62" strokeWidth="2.5" />
    </svg>
  );
}

/** A plate and a glass, side by side: what the pairing tool compares. */
export function WineArt({
  className,
  ink = "currentColor",
  accent = "var(--accent)",
  paper = "none",
  width,
  height,
}: ArtProps) {
  return (
    <svg
      viewBox="0 0 270 210"
      className={className}
      width={width}
      height={height}
      fill="none"
      stroke={ink}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* plate */}
      <circle cx="86" cy="118" r="66" fill={paper} />
      <circle cx="86" cy="118" r="45" strokeWidth="2.5" />
      <path d="M62 126c4-22 42-28 50-6 4 14-46 24-50 6z" />
      <path d="M74 112q12-8 24-4" strokeWidth="2.5" />
      {/* the thread between them */}
      <path d="M154 104q12-14 22 0t22-2" stroke={accent} strokeWidth="6" />
      {/* glass */}
      <path d="M200 40c-9 34-8 70 24 76 32-6 33-42 24-76" fill={paper} />
      <path d="M200 40h48" />
      <path d="M197 76c4 24 12 32 27 36 15-4 23-12 27-36z" fill={accent} stroke="none" />
      <path d="M200 40c-9 34-8 70 24 76 32-6 33-42 24-76" />
      <path d="M224 116v60M202 180q22-8 44 0" />
    </svg>
  );
}

export function ToolArt({ tool, ...props }: ArtProps & { tool: Tool["slug"] }) {
  if (tool === "minuteur") return <TimerArt {...props} />;
  if (tool === "sauces") return <SauceArt {...props} />;
  if (tool === "vins") return <WineArt {...props} />;
  return <FishArt {...props} />;
}
