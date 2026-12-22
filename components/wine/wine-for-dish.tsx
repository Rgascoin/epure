import Link from "next/link";
import type { Route } from "next";
import { capitalize, fr } from "@/lib/format";
import { cardOf, winesFor } from "@/lib/wine";
import { dishPathOf } from "@/lib/wine/card";
import { match, wineHref } from "@/lib/wine/engine";
import { family } from "@/lib/wine/families";
import { ArrowRight } from "../icons";
import { TeaCup, WineGlass } from "./glass";

/**
 * On a recipe: what its « À boire avec » says, with the reason and a door to
 * the tool. A recipe the tool does not know shows nothing, and keeps its box.
 */
export function WineForDish({ slug }: { slug: string }) {
  const d = winesFor(slug);
  if (!d) return null;
  const c = cardOf(d);
  const f = family(c.pick);
  const why = match(c.profile, c.pick)
    .threads.filter((t) => t.verdict === "porte")
    .sort((a, b) => b.points - a.points)[0];
  return (
    <aside aria-labelledby={`vin-${slug}`} data-print="hide">
      <div className="grid items-center gap-x-10 gap-y-6 rounded-[calc(var(--radius-card)*1.4)] border-2 border-fg p-5 md:grid-cols-[10rem_1fr] md:p-8">
        <div className="flex items-end gap-5 md:block">
          {c.fromRecipe ? (
            <>
              {" "}
              <WineGlass family={f} className="h-36 w-auto shrink-0 text-fg md:mx-auto md:h-52" />
              <p className="-rotate-2 pb-4 hand text-[1.5rem] leading-none text-ink md:mt-3 md:pb-0 md:text-center">
                {f.aromas.slice(0, 2).join(", ")}
              </p>
            </>
          ) : (
            <TeaCup className="h-28 w-auto shrink-0 text-fg md:mx-auto md:h-36" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-eyebrow text-fg-3">À boire avec</p>
          <h2
            id={`vin-${slug}`}
            className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.05] [font-weight:calc(430+var(--dw))] tracking-[-0.02em]"
          >
            {c.fromRecipe ? capitalize(f.phrase) : capitalize(c.zero.name)}.
          </h2>
          <p className="mt-3 text-body text-fg-2">{fr(c.text)}</p>
          {why && c.fromRecipe && (
            <p className="mt-3 text-body text-fg-2">
              <span className="font-semibold text-fg">Pourquoi.</span> {fr(why.text)}
            </p>
          )}
          <p className="mt-3 text-body text-fg-2">
            <span className="font-semibold text-fg">{c.fromRecipe ? "Sans alcool." : "Et du vin ?"}</span>{" "}
            {fr(
              c.fromRecipe
                ? `${c.zero.name} : ${c.zero.why}.`
                : `Si l’on y tient, ${f.phrase} : il lui faut du parfum et un reste de douceur face au plat.`,
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
            <Link href={wineHref({ dish: slug }) as Route} className="link-arrow">
              Essayer un autre verre <ArrowRight size={18} />
            </Link>
            <Link href={dishPathOf(slug)} className="link-arrow">
              {fr(`Quel vin avec ${c.phrase} ?`)} <ArrowRight size={18} />
            </Link>
          </div>
          <p className="mt-5 text-[0.875rem] text-fg-3">
            L’abus d’alcool est dangereux pour la santé, à consommer avec modération.
          </p>
        </div>
      </div>
    </aside>
  );
}
