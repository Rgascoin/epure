import Image from "next/image";
import { fr } from "@/lib/format";
import type { CardData } from "@/lib/wine/card";
import { activeTweaks, applyTweaks, match, matches, verdictLabel, type Verdict } from "@/lib/wine/engine";
import { family } from "@/lib/wine/families";
import type { FamilySlug } from "@/lib/wine/types";
import { Scribble } from "../scribble";
import { WineGlass } from "./glass";
import { Threads } from "./threads";
import { ZeroProof } from "./zero";

const HAND: Record<Verdict, string> = { porte: "ça marche", tient: "ça se tient", gene: "ça coince" };

/**
 * The plate, the glass, and what goes on between them. The whole answer of the
 * tool on one sheet of paper.
 */
export function PlateAndGlass({
  dish,
  glass,
  tweakIds,
  onGlass,
  headingId,
}: {
  dish: CardData;
  glass: FamilySlug;
  tweakIds: string[];
  /** Pour another family (the suggestion under a match that does not work). */
  onGlass?: (slug: FamilySlug) => void;
  headingId?: string;
}) {
  const tweaks = activeTweaks(dish, tweakIds);
  const profile = applyTweaks(dish.profile, tweaks);
  const f = family(glass);
  const m = match(profile, glass);
  const best = matches(profile)[0];
  const own = glass === dish.pick;
  const wines = own && dish.named.length ? dish.named : f.examples.slice(0, 3).map((e) => e.name.toLowerCase());
  const origin = dish.told.includes(glass)
    ? own
      ? "Le premier choix de la recette"
      : "La recette en parle aussi"
    : own
      ? "Si l’on tient au vin"
      : "D’après le calcul";
  // On the dish as written, the better glass is the one of the recipe; the calculation only takes over once the dish has changed.
  const goal = tweaks.length ? best : match(profile, dish.pick);
  const better =
    m.verdict !== "porte" && goal.family !== glass && goal.verdict === "porte" ? family(goal.family) : undefined;

  return (
    <div className="rounded-[calc(var(--radius-card)*1.2)] bg-elevated p-5 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-8">
      <div className="relative grid grid-cols-2 items-end gap-4 pt-12 sm:pt-8">
        <div className="relative mx-auto aspect-square w-full max-w-[14rem] self-center rounded-full border-[3px] border-fg p-[7%]">
          <div className="relative size-full overflow-hidden rounded-full bg-fill ring-1 ring-line-strong">
            <Image
              src={dish.hero}
              alt=""
              fill
              sizes="(max-width: 640px) 40vw, 220px"
              quality={75}
              className="object-cover"
              style={{ objectPosition: dish.focus }}
            />
          </div>
        </div>
        <WineGlass family={f} className="mx-auto h-[13.5rem] w-auto text-fg sm:h-[17rem]" />
        <p className="absolute top-0 left-1/2 -translate-x-1/2 -rotate-3 text-center hand text-[1.6rem] whitespace-nowrap text-ink sm:text-[2rem]">
          {HAND[m.verdict]}
          <Scribble variant="underline" animate={false} className="mt-0.5 h-2 w-full" />
        </p>
      </div>

      <p className="mt-7 text-eyebrow text-ink">{origin}</p>
      <h2
        id={headingId}
        aria-live="polite"
        className="mt-2 font-display text-[clamp(1.875rem,4vw,2.75rem)] leading-[1.03] [font-weight:calc(430+var(--dw))] tracking-[-0.02em] text-balance"
      >
        <span className="sr-only">{verdictLabel[m.verdict]} : </span>
        {dish.title} et {f.name.toLowerCase()}
      </h2>
      <p className="mt-2 serif-accent text-[1.1875rem] leading-snug text-fg-2">{fr(wines.join(", "))}</p>
      {tweaks.length > 0 && (
        <p className="mt-3 font-mono text-[0.8125rem] text-fg-3">{fr(tweaks.map((t) => t.label).join(" · "))}</p>
      )}
      {own && !tweaks.length && <p className="mt-4 text-body text-fg-2">{fr(dish.why)}</p>}
      {glass === dish.avoid.family && !tweaks.length && (
        <p className="mt-4 text-body text-fg-2">{fr(`À éviter ici : ${dish.avoid.why}.`)}</p>
      )}
      {better && (
        <p className="mt-4 text-body text-fg-2">
          {tweaks.length && own ? "Le plat a changé, le verre peut suivre : " : "Mieux ici : "}
          {onGlass ? (
            <button
              type="button"
              onClick={() => onGlass(better.slug)}
              className="font-semibold text-fg underline decoration-accent decoration-2 underline-offset-4"
            >
              {better.phrase}
            </button>
          ) : (
            <span className="font-semibold text-fg">{better.phrase}</span>
          )}
          .
        </p>
      )}

      <div className="mt-7">
        <Threads threads={m.threads} dish={profile} wine={f.profile} from={dish.from} />
      </div>
      {dish.region && f.examples.some((e) => e.region === dish.region) && dish.told.includes(glass) && (
        <p className="mt-4 text-[1rem] leading-relaxed text-fg-2">
          <span className="font-semibold text-fg">Même région.</span>{" "}
          {fr(
            `Le plat et le vin viennent de la même table (${dish.region}). C’est une habitude, pas une loi : elle marche ici parce que les fils tiennent.`,
          )}
        </p>
      )}
      <ZeroProof {...dish.zero} className="mt-6" />
    </div>
  );
}
