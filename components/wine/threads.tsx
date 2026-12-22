import clsx from "clsx";
import { fr } from "@/lib/format";
import { dishTraits, wineTraits, type Thread, type Verdict } from "@/lib/wine/engine";
import type { DishProfile, DishTrait, WineProfile } from "@/lib/wine/types";

const LINES: Record<Verdict, { word: string; paths: string[]; dash?: string }> = {
  porte: { word: "s’accordent", paths: ["M6 21 C 26 9, 44 33, 64 21 S 98 12, 114 20"] },
  tient: { word: "se tolèrent", paths: ["M6 20 C 30 12, 60 28, 114 20"], dash: "1 9" },
  gene: {
    word: "se gênent",
    paths: ["M6 20 C 18 15, 30 24, 44 18 L 48 25 L 52 12", "M66 29 L 70 15 L 75 24 C 90 26, 100 15, 114 20"],
  },
};

export function Level({ value, label, end }: { value: number; label: string; end?: boolean }) {
  return (
    <span className={clsx("flex gap-1", end && "justify-end")} role="img" aria-label={`${label} : ${value} sur 4`}>
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={clsx(
            "size-2 rounded-full border-[1.5px] border-current",
            n <= value ? "bg-current" : "opacity-40",
          )}
        />
      ))}
    </span>
  );
}

/**
 * The reasoning, drawn: a trait of the plate on the left, a trait of the glass
 * on the right, and the thread between them, whole, loose or broken.
 */
export function Threads({
  threads,
  dish,
  wine,
  from,
  labels = true,
}: {
  threads: Thread[];
  dish: DishProfile;
  wine: WineProfile;
  from: Partial<Record<DishTrait, string>>;
  labels?: boolean;
}) {
  return (
    <div>
      {labels && (
        <div
          aria-hidden
          className="grid grid-cols-[1fr_4.5rem_1fr] pb-2 text-eyebrow text-fg-3 sm:grid-cols-[1fr_7rem_1fr]"
        >
          <span>L’assiette</span>
          <span />
          <span className="text-right">Le verre</span>
        </div>
      )}
      <ul className="border-t-2 border-fg">
        {threads.map((t) => {
          const line = LINES[t.verdict];
          return (
            <li key={t.id} className="border-b border-line-strong py-4">
              <div className="grid grid-cols-[1fr_4.5rem_1fr] items-center sm:grid-cols-[1fr_7rem_1fr]">
                <div>
                  <p className="font-display text-[1.25rem] leading-tight [font-weight:calc(470+var(--dw))]">
                    {dishTraits[t.dish]}
                  </p>
                  <div className="mt-1.5">
                    <Level value={dish[t.dish]} label={dishTraits[t.dish]} />
                  </div>
                </div>
                <svg
                  viewBox="0 0 120 40"
                  className={clsx(
                    "h-auto w-full",
                    t.verdict === "tient" ? "text-fg-3" : t.verdict === "gene" ? "text-fg" : "text-ink",
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={t.verdict === "porte" ? 4.5 : 3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label={line.word}
                >
                  {line.paths.map((d) => (
                    <path key={d} d={d} strokeDasharray={line.dash} />
                  ))}
                  <circle cx="6" cy="20" r="3.5" fill="currentColor" stroke="none" />
                  <circle cx="114" cy="20" r="3.5" fill="currentColor" stroke="none" />
                </svg>
                <div className="text-right">
                  <p className="font-display text-[1.25rem] leading-tight [font-weight:calc(470+var(--dw))]">
                    {wineTraits[t.wine]}
                  </p>
                  <div className="mt-1.5">
                    <Level value={wine[t.wine]} label={wineTraits[t.wine]} end />
                  </div>
                </div>
              </div>
              {from[t.dish] && dish[t.dish] > 0 && (
                <p className="mt-2 font-mono text-[0.75rem] text-fg-3">{fr(from[t.dish]!)}</p>
              )}
              <p className="mt-1.5 text-[1rem] leading-relaxed text-fg-2">{fr(t.text)}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
