import Link from "next/link";
import type { ReactNode } from "react";
import { capitalize, fr } from "@/lib/format";
import { familyPathOf, type CardData } from "@/lib/wine/card";
import { family } from "@/lib/wine/families";
import { Swatch } from "./glass";

function Line({
  name,
  meta,
  colour,
  href,
  strong,
}: {
  name: ReactNode;
  meta: string;
  colour?: string;
  href?: string;
  strong?: boolean;
}) {
  const label = (
    <span
      className={
        strong
          ? "font-display text-[1.5rem] leading-tight [font-weight:480] sm:text-[1.75rem]"
          : "font-display text-[1.25rem] leading-tight [font-weight:450]"
      }
    >
      {name}
    </span>
  );
  return (
    <span className="flex items-baseline">
      {colour && <Swatch colour={colour} className="mr-3 size-4 translate-y-0.5" />}
      {href ? (
        <Link
          href={href as never}
          className="underline decoration-[#1b1712]/25 decoration-[1.5px] underline-offset-4 hover:decoration-current"
        >
          {label}
        </Link>
      ) : (
        label
      )}
      <span className="mx-2 min-w-6 flex-1 -translate-y-1 border-b-2 border-dotted border-[#1b1712]/30" />
      <span className="shrink-0 font-mono text-[0.75rem] text-[#5b5146]">{meta}</span>
    </span>
  );
}

/**
 * The answer as a restaurant menu: what the recipe says, what else goes, what
 * to leave in the cellar, and what to pour without alcohol. No price column.
 */
export function MenuCard({ data, title, links = true }: { data: CardData; title?: string; links?: boolean }) {
  const pick = family(data.pick);
  const href = (slug: CardData["pick"]) => (links ? familyPathOf(slug) : undefined);
  const heading = "text-center font-mono text-[0.75rem] font-medium tracking-[0.08em] text-[#a63a22] uppercase";
  return (
    <div className="bg-paper-sheet p-2.5 text-[#1b1712] shadow-[var(--shadow-card)] sm:p-3.5">
      <div className="border-[1.5px] border-[#1b1712] p-1">
        <div className="border border-[#1b1712]/50 px-5 py-8 sm:px-10 sm:py-11">
          <p className="text-center serif-accent text-[1.25rem] text-[#5b5146]">Avec</p>
          <p className="mx-auto mt-1 max-w-[16ch] text-center font-display text-[clamp(1.9rem,5vw,2.75rem)] leading-[1.02] [font-weight:430] tracking-[-0.02em] text-balance">
            {title ?? data.phrase}
          </p>
          <span aria-hidden className="mx-auto mt-6 block h-px w-16 bg-[#1b1712]" />

          <div className="mt-7">
            <p className={heading}>{data.fromRecipe ? "Ce que dit la recette" : "Si l’on tient au vin"}</p>
            <p className="mt-4">
              <Line
                name={pick.name}
                meta={pick.serve.split(" selon")[0]}
                colour={pick.colour}
                href={href(pick.slug)}
                strong
              />
            </p>
            {data.named.length > 0 && (
              <p className="mt-1.5 serif-accent text-[1.125rem] text-[#4f473e]">{fr(data.named.join(", "))}</p>
            )}
            <p className="mt-3 text-[1rem] leading-relaxed text-[#4f473e]">{fr(data.why)}</p>
          </div>

          {data.others.length > 0 && (
            <div className="mt-8">
              <p className={heading}>Vont aussi</p>
              <ul className="mt-4 space-y-4">
                {data.others.map((o) => {
                  const f = family(o.family);
                  return (
                    <li key={o.family}>
                      <Line name={f.name} meta={f.serve.split(" selon")[0]} colour={f.colour} href={href(f.slug)} />
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-[#4f473e]">{fr(o.text)}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <p className={heading}>À laisser à la cave</p>
            <p className="mt-3 text-center text-[1rem] leading-relaxed text-[#4f473e]">
              <span className="line-through decoration-[#a63a22] decoration-2">{family(data.avoid.family).name}</span>
              &nbsp;: {fr(data.avoid.why)}.
            </p>
          </div>

          <div className="mt-8 border-t border-[#1b1712]/40 pt-6">
            <p className={heading}>Sans alcool</p>
            <p className="mt-3 text-center font-display text-[1.25rem] leading-tight [font-weight:450]">
              {fr(data.zero.name)}
            </p>
            <p className="mt-1.5 text-center text-[0.9375rem] leading-relaxed text-[#4f473e]">
              {fr(capitalize(data.zero.why))}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
