import clsx from "clsx";
import { useId, type CSSProperties } from "react";
import type { WineFamily } from "@/lib/wine/types";

/* The four glasses, in the ink line of the other tools (components/tools/tool-art.tsx). */
const SHAPES = {
  tulipe: { bowl: "M58 22 C42 74 40 142 100 154 C160 142 158 74 142 22", rim: [100, 22, 42], level: 84, stem: 154 },
  ballon: { bowl: "M56 26 C14 84 30 158 100 164 C170 158 186 84 144 26", rim: [100, 26, 44], level: 92, stem: 164 },
  flute: { bowl: "M74 12 C66 86 72 164 100 182 C128 164 134 86 126 12", rim: [100, 12, 26], level: 52, stem: 182 },
  petit: { bowl: "M64 62 C52 112 58 156 100 164 C142 156 148 112 136 62", rim: [100, 62, 36], level: 104, stem: 164 },
} as const;
const HALF: Record<keyof typeof SHAPES, number> = { tulipe: 51, ballon: 73, flute: 28.5, petit: 41.5 };

/** A glass holding the colour of a family of wines. Decorative: name the wine next to it. */
export function WineGlass({
  family,
  className,
}: {
  family: Pick<WineFamily, "glass" | "colour" | "profile">;
  className?: string;
}) {
  const id = useId();
  const s = SHAPES[family.glass];
  const [cx, cy, rx] = s.rim;
  const half = HALF[family.glass];
  return (
    <svg
      viewBox="0 0 200 292"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <clipPath id={id}>
        <path d={`${s.bowl} Z`} />
      </clipPath>
      <g clipPath={`url(#${id})`} stroke="none">
        <g key={family.colour} className="wine-pour">
          <rect x="0" y={s.level} width="200" height="200" fill={family.colour} />
          <ellipse cx={cx} cy={s.level} rx={half} ry={half * 0.13} fill={family.colour} />
          <ellipse cx={cx} cy={s.level} rx={half} ry={half * 0.13} fill="#fff" opacity="0.28" />
          {family.profile.bubbles &&
            [
              [94, 150, 2.4],
              [106, 128, 2],
              [96, 108, 2.6],
              [108, 90, 2],
              [98, 74, 2.8],
              [90, 90, 1.6],
              [110, 66, 2.2],
            ].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.85" />)}
        </g>
      </g>
      <path d={s.bowl} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.12} strokeWidth="2.5" />
      <path d={`M100 ${s.stem} C99 ${s.stem + 34} 101 232 100 268`} />
      <path d="M58 276 C70 264 130 264 142 276 C128 284 72 284 58 276 Z" />
    </svg>
  );
}

/** A cup, for the dishes whose recipe suggests tea rather than wine. */
export function TeaCup({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M78 56q-9-12 0-24t0-20M104 56q-9-12 0-24t0-20" strokeWidth="2.5" />
      <path d="M36 82 C38 132 54 160 92 160 C130 160 146 132 148 82" />
      <ellipse cx="92" cy="82" rx="56" ry="11" fill="#b9ad5c" />
      <path d="M147 94 C182 84 186 132 138 134" />
      <path d="M30 172 C60 184 124 184 154 172" />
    </svg>
  );
}

/** The glass and its aromas, written by hand around it. */
export function AromaGlass({ family, className }: { family: WineFamily; className?: string }) {
  const spots = [
    "left-0 top-[18%] w-[27%] text-right -rotate-3",
    "right-0 top-[12%] w-[31%] text-left rotate-2",
    "left-0 top-[43%] w-[26%] text-right rotate-2",
    "right-0 top-[37%] w-[28%] text-left -rotate-2",
    "right-0 top-[63%] w-[36%] text-left rotate-1",
  ];
  return (
    <div className={clsx("relative mx-auto aspect-[5/4] w-full max-w-[30rem]", className)}>
      <WineGlass family={family} className="absolute inset-y-0 left-1/2 h-full w-auto -translate-x-1/2 text-fg" />
      <ul aria-label="Arômes" className="hand text-[clamp(1.4rem,5.4vw,1.95rem)] leading-[0.95] text-ink">
        {family.aromas.slice(0, 5).map((a, i) => (
          <li key={a} className={clsx("absolute", spots[i])}>
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The colour of a family, as a drop of paint. */
export function Swatch({ colour, className, style }: { colour: string; className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "block shrink-0 rounded-full shadow-[inset_0_-6px_12px_rgb(0_0_0/0.16),inset_0_0_0_1.5px_rgb(27_23_18/0.22)]",
        className,
      )}
      style={{ backgroundColor: colour, ...style }}
    />
  );
}
