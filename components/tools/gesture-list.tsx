import Link from "next/link";
import type { Route } from "next";
import type { CutGesture } from "@/lib/cuts";
import { ArrowRight } from "../icons";
import { GestureArt } from "./tool-art";

/**
 * The gestures of a « Découpe » category: those on the plate as links, those
 * still to come as plain text. Shared by the tool's page and the category's.
 */
export function GestureList({
  gestures,
  upcoming,
}: {
  gestures: CutGesture[];
  upcoming: Array<{ gesture: string; detail: string }>;
}) {
  return (
    <ol className="border-t border-fg">
      {gestures.map((g, i) => (
        <li key={g.slug} className="border-b border-line-strong">
          <Link
            href={g.path as Route}
            transitionTypes={["nav-forward"]}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 py-6 md:grid-cols-[4rem_14rem_1fr_auto] md:gap-8 md:py-8"
          >
            <span className="hidden font-mono text-[0.8125rem] text-fg-3 tabular md:block">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="col-span-2 rounded-[14px] bg-fill px-5 py-4 text-fg md:col-span-1">
              <GestureArt
                of={g.art}
                cover="var(--fill)"
                className="h-auto w-full max-w-[22rem] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-x-1"
              />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.02] [font-weight:calc(420+var(--dw))] tracking-[-0.025em] transition-colors duration-300 group-hover:text-ink">
                {g.title}
              </span>
              <span className="mt-2 block serif-accent text-[1.1875rem] text-fg-2">{g.tagline}</span>
              <span className="mt-3 block font-mono text-[0.8125rem] text-fg-3">
                {g.steps} étapes · {g.minutes} min · {g.level.toLowerCase()}
              </span>
            </span>
            <span className="grid size-11 place-items-center rounded-full border-[1.5px] border-fg transition-[background-color,color,transform] duration-300 group-hover:translate-x-1 group-hover:bg-fg group-hover:text-bg">
              <ArrowRight size={18} />
            </span>
          </Link>
        </li>
      ))}
      {upcoming.map((g) => (
        <li
          key={g.gesture}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-5 text-fg-3"
        >
          <span>
            <span className="font-display text-[1.375rem] [font-weight:calc(420+var(--dw))]">{g.gesture}</span>
            <span className="ml-3 text-[1rem]">{g.detail}</span>
          </span>
          <span className="font-mono text-[0.8125rem]">en préparation</span>
        </li>
      ))}
    </ol>
  );
}
