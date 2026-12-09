import { fishPlate } from "@/lib/fish/plate";
import { bar } from "@/lib/fish/species/bar";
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

const plate = fishPlate(bar);

/** A bar in profile, with the two cuts of a fillet marked in the accent colour. */
export function FishArt({
  className,
  ink = "currentColor",
  accent = "var(--accent)",
  paper = "none",
  width,
  height,
}: ArtProps) {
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

export function ToolArt({ tool, ...props }: ArtProps & { tool: Tool["slug"] }) {
  return tool === "minuteur" ? <TimerArt {...props} /> : <FishArt {...props} />;
}
