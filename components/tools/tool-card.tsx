import Link from "next/link";
import type { Tool } from "@/lib/tools";
import { fr } from "@/lib/format";
import { ArrowRight } from "../icons";
import { ToolArt } from "./tool-art";

/**
 * A tool as a sheet of paper, like a recipe card: its drawing on a plate,
 * its name, what it does. The whole card is the link.
 */
export function ToolCard({ tool, number, headingLevel = 2 }: { tool: Tool; number: number; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative h-full">
      <Link
        href={tool.path}
        transitionTypes={["nav-forward"]}
        className="flex h-full flex-col rounded-[var(--radius-card)] bg-elevated p-2.5 shadow-[var(--shadow-card)] ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-[var(--ease-out)] hover:-translate-y-1 hover:-rotate-[0.4deg] hover:shadow-[6px_6px_0_var(--accent)] sm:p-3"
      >
        <div className="grid aspect-[16/9] place-items-center overflow-hidden rounded-[14px] bg-fill text-fg">
          <ToolArt
            tool={tool.slug}
            className={
              tool.slug === "minuteur"
                ? "h-[78%] w-auto transition-transform duration-700 ease-[var(--ease-out)] group-hover:rotate-[8deg]"
                : tool.slug === "sauces" || tool.slug === "vins"
                  ? "h-[74%] w-auto transition-transform duration-700 ease-[var(--ease-out)] group-hover:-rotate-[4deg]"
                  : "h-auto w-[86%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-x-1"
            }
          />
        </div>
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3 sm:px-4 sm:pt-6 sm:pb-4">
          <p className="text-eyebrow text-fg-3">Outil n°&nbsp;{String(number).padStart(2, "0")}</p>
          <Heading className="mt-3 font-display text-[1.875rem] leading-[1.02] [font-weight:calc(430+var(--dw))] tracking-[-0.02em] text-balance [font-variation-settings:'SOFT'_60] sm:text-[2.25rem]">
            {tool.name}
          </Heading>
          <p className="mt-2 serif-accent text-[1.1875rem] leading-snug text-fg-2">{tool.hook}</p>
          <p className="mt-4 text-body text-fg-2">{fr(tool.pitch)}</p>
          <p className="mt-auto pt-6">
            <span className="link-arrow">
              {tool.cta} <ArrowRight size={18} />
            </span>
          </p>
        </div>
      </Link>
    </article>
  );
}
