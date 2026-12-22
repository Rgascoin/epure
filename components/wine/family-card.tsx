import Link from "next/link";
import { familyPathOf } from "@/lib/wine/card";
import type { WineFamily } from "@/lib/wine/types";

/** A family as a paint chip: its colour, its name, its aromas. */
export function FamilyCard({ family: f }: { family: WineFamily }) {
  return (
    <Link
      href={familyPathOf(f.slug)}
      transitionTypes={["nav-forward"]}
      className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-paper-card text-[#1b1712] shadow-[var(--shadow-card)] ring-1 ring-line transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:-rotate-1"
    >
      <span className="flex aspect-[4/3] items-end p-3.5" style={{ backgroundColor: f.colour, color: f.onColour }}>
        <span className="font-mono text-[0.75rem] leading-snug">{f.serve.split(" selon")[0]}</span>
      </span>
      <span className="flex flex-1 flex-col px-3.5 pt-3.5 pb-4">
        <span className="font-display text-[1.3125rem] leading-[1.08] [font-weight:470] underline-offset-4 group-hover:underline">
          {f.name}
        </span>
        <span className="mt-1.5 text-[0.875rem] leading-snug text-[#4f473e]">
          {f.examples
            .slice(0, 3)
            .map((e) => e.name)
            .join(", ")}
        </span>
        <span className="mt-auto pt-3 hand text-[1.25rem] leading-[1.05] text-[#a63a22]">
          {f.aromas.slice(0, 3).join(", ")}
        </span>
      </span>
    </Link>
  );
}
