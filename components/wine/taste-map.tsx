import clsx from "clsx";
import type { CardData } from "@/lib/wine/card";
import { match } from "@/lib/wine/engine";
import { families } from "@/lib/wine/families";

/**
 * Direction C, kept for comparison: the families on a map, from light to
 * powerful and from soft to sharp, and the dish as the place to aim for.
 */
export function TasteMap({ dish }: { dish: CardData }) {
  // Nudges keep neighbours of equal levels apart; the order they give is not a claim.
  const nudge: Partial<Record<string, [number, number]>> = {
    "blanc-vif": [-3, 6],
    bulles: [18, 0],
    rose: [-3, 2],
    "rouge-leger": [18, 5],
    "blanc-ample": [-12, 2],
    "blanc-aromatique": [10, -8],
    "rouge-souple": [10, 9],
    moelleux: [6, 0],
  };
  const x = (n: number) => 14 + ((n - 2) / 2) * 68;
  const y = (n: number) => 88 - ((n - 1) / 3) * 72;
  const p = dish.profile;
  const target = { left: x(Math.max(2, p.force)), top: y(Math.max(1, p.gras, p.acide)) };
  return (
    <div className="rounded-[calc(var(--radius-card)*1.2)] bg-elevated p-4 ring-1 ring-line sm:p-7">
      <p className="text-center font-mono text-[0.75rem] text-fg-3">vif</p>
      <div className="relative mx-auto mt-1 aspect-[4/5] max-w-[30rem]">
        <span aria-hidden className="absolute inset-y-0 left-1/2 border-l-2 border-dotted border-line-strong" />
        <span aria-hidden className="absolute inset-x-0 top-1/2 border-t-2 border-dotted border-line-strong" />
        <span
          className="absolute grid aspect-square w-[36%] -translate-1/2 place-items-start rounded-full border-[3px] border-dashed border-accent"
          style={{ left: `${target.left}%`, top: `${target.top}%` }}
        >
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 -rotate-3 text-center hand text-[1.35rem] leading-[0.95] text-ink">
            {dish.phrase.replace(/^(une?|des) /, "")}
          </span>
        </span>
        {families.map((f) => {
          const [dx, dy] = nudge[f.slug] ?? [0, 0];
          const m = match(p, f.slug);
          return (
            <span
              key={f.slug}
              className={clsx(
                "absolute flex w-20 -translate-1/2 flex-col items-center gap-1 text-center",
                m.verdict === "gene" && "text-fg-3",
              )}
              style={{ left: `${x(f.profile.corps) + dx}%`, top: `${y(f.profile.acidite) + dy}%` }}
            >
              <span
                className={clsx(
                  "size-7 rounded-full border-[1.5px] border-fg/30",
                  m.verdict === "gene" && "opacity-40",
                )}
                style={{ background: f.colour }}
              />
              <span className="text-[0.75rem] leading-[1.05] font-medium">{f.name.replace(" et liquoreux", "")}</span>
            </span>
          );
        })}
      </div>
      <p className="mt-6 flex justify-between font-mono text-[0.75rem] text-fg-3">
        <span>léger</span>
        <span>rond</span>
        <span>puissant</span>
      </p>
    </div>
  );
}
