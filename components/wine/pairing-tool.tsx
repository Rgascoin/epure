"use client";

import Link from "next/link";
import type { Route } from "next";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { fr } from "@/lib/format";
import { dishPathOf, familyPathOf, type CardData } from "@/lib/wine/card";
import {
  activeTweaks,
  applyTweaks,
  matches,
  readWineParams,
  verdictLabel,
  wineHref,
  wineTraits,
} from "@/lib/wine/engine";
import { families, family, familyBySlug } from "@/lib/wine/families";
import { wineNames } from "@/lib/wine/names";
import type { FamilySlug, WineTrait } from "@/lib/wine/types";
import { ArrowRight, Check, Copy, Plus, Reset, Search } from "../icons";
import { DishStrip } from "./dish-strip";
import { AromaGlass, Swatch } from "./glass";
import { PlateAndGlass } from "./plate-and-glass";
import { Level } from "./threads";
import { ZeroProof } from "./zero";

export interface ToolMention {
  slug: string;
  title: string;
  wines: string[];
  families: FamilySlug[];
  said: string;
}

const legend = "flex items-baseline gap-3 text-eyebrow text-fg-3";
const number = "font-mono text-[0.8125rem] text-ink";
const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-’']/g, " ");

/**
 * « L’accordeur de vins »: from a dish to a glass, or from a wine to a dish.
 * What the recipe says comes first; lib/wine/engine.ts explains it and answers
 * the « et si ». The choice lives in the address, so it can be shared.
 */
export function PairingTool({ dishes, mentions }: { dishes: CardData[]; mentions: ToolMention[] }) {
  const [mode, setMode] = useState<"plat" | "bouteille">("plat");
  const [slug, setSlug] = useState(dishes[0].slug);
  const [glass, setGlass] = useState<FamilySlug>(dishes[0].pick);
  const [tweaks, setTweaks] = useState<string[]>([]);
  const [bottle, setBottle] = useState("chablis");
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const dish = dishes.find((d) => d.slug === slug) ?? dishes[0];

  // One-time read of the address, after hydration: a shared link opens on its result.
  useEffect(() => {
    const q = readWineParams(new URLSearchParams(window.location.search));
    const wanted = dishes.find((d) => d.slug === q.dish);
    if (q.bottle && (familyBySlug(q.bottle) || wineNames.some((n) => n.name === q.bottle))) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot hydration from the address bar
      setMode("bouteille");
      setBottle(q.bottle);
    } else if (wanted) {
      setSlug(wanted.slug);
      setGlass(familyBySlug(q.glass ?? "")?.slug ?? wanted.pick);
      setTweaks(activeTweaks(wanted, q.tweaks).map((t) => t.id));
    }
    setReady(true);
  }, [dishes]);

  // Keep the address shareable.
  useEffect(() => {
    if (!ready) return;
    const pristine = slug === dishes[0].slug && glass === dish.pick && !tweaks.length;
    const href =
      mode === "bouteille"
        ? wineHref({ bottle })
        : pristine
          ? wineHref({})
          : wineHref({ dish: slug, glass: glass === dish.pick ? undefined : glass, tweaks });
    if (href !== window.location.pathname + window.location.search) window.history.replaceState(null, "", href);
  }, [ready, dishes, dish, mode, slug, glass, tweaks, bottle]);

  const chooseDish = (next: string) => {
    setSlug(next);
    setGlass(dishes.find((d) => d.slug === next)!.pick);
    setTweaks([]);
    // One touch, one answer: on a phone it would come below the screen.
    if (window.matchMedia("(max-width: 63.99rem)").matches) strip.current?.scrollIntoView({ block: "start" });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable: the address bar already holds the link */
    }
  };

  const calculated = matches(applyTweaks(dish.profile, activeTweaks(dish, tweaks)));
  // On the dish as written, what the recipe names comes first, in its own order.
  const ranked = tweaks.length
    ? calculated
    : [
        ...dish.told.map((slug) => calculated.find((m) => m.family === slug)!),
        ...calculated.filter((m) => !dish.told.includes(m.family)),
      ];

  return (
    <div className="container-page">
      <div
        role="radiogroup"
        aria-label="Par où commencer"
        className="grid max-w-md grid-cols-2 rounded-[14px] border-[1.5px] border-fg p-1"
      >
        {(
          [
            ["plat", "J’ai un plat"],
            ["bouteille", "J’ai un vin"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={mode === id}
            onClick={() => setMode(id)}
            className={clsx(
              "min-h-12 rounded-[10px] px-2 text-[1.0625rem] font-medium transition-colors duration-300",
              mode === id ? "bg-fg text-bg" : "text-fg-2 hover:text-fg",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "plat" ? (
        <>
          <div ref={strip} className="mt-8 scroll-mt-[calc(var(--header-h)+0.5rem)]">
            <DishStrip dishes={dishes} mentions={mentions} value={slug} onChange={chooseDish} />
          </div>
          <div className="mt-6 grid gap-x-14 gap-y-7 lg:mt-8 lg:grid-cols-12">
            {/* On a phone the answer comes right under the dishes, then the glasses and the « et si ». */}
            <div className="contents self-start lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-5 lg:block lg:min-w-0 lg:space-y-10">
              <fieldset className="order-2 min-w-0">
                <legend className={legend}>
                  <span className={number}>01</span> Dans le verre
                </legend>
                <div
                  role="radiogroup"
                  aria-label="Famille de vin"
                  className="-mx-[var(--gutter)] mt-4 no-scrollbar flex gap-1 overflow-x-auto px-[var(--gutter)] pt-1 pb-1 lg:mx-0 lg:block lg:overflow-visible lg:border-t-2 lg:border-fg lg:p-0"
                >
                  {ranked.map((m) => {
                    const f = family(m.family);
                    const on = f.slug === glass;
                    return (
                      <button
                        key={f.slug}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setGlass(f.slug)}
                        className="group flex w-[5.75rem] shrink-0 flex-col items-center gap-2 rounded-[10px] p-1.5 text-center lg:w-full lg:flex-row lg:gap-4 lg:rounded-none lg:border-b lg:border-line-strong lg:px-1 lg:py-2.5 lg:text-left"
                      >
                        <Swatch
                          colour={f.colour}
                          className={clsx(
                            "size-12 ring-offset-2 ring-offset-bg transition-shadow lg:size-8",
                            on ? "ring-[3px] ring-accent" : "group-hover:ring-2 group-hover:ring-line-strong",
                          )}
                        />
                        <span
                          className={clsx(
                            "text-[0.875rem] leading-tight lg:flex-1 lg:text-[1.0625rem]",
                            on ? "font-semibold text-fg" : "text-fg-2 group-hover:text-fg",
                            m.verdict === "gene" && "decoration-line-strong lg:line-through",
                          )}
                        >
                          {f.name}
                        </span>
                        <span
                          className={clsx(
                            "font-mono text-[0.75rem] leading-tight",
                            m.verdict === "porte" || (dish.told.includes(f.slug) && !tweaks.length)
                              ? "text-ink"
                              : "text-fg-3",
                          )}
                        >
                          {dish.told.includes(f.slug) && !tweaks.length
                            ? "la recette"
                            : verdictLabel[m.verdict].toLowerCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="order-3 min-w-0">
                <legend className={legend}>
                  <span className={number}>02</span> Et si on changeait l’assiette
                </legend>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {dish.tweaks.map((t) => {
                    const on = tweaks.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setTweaks(on ? tweaks.filter((x) => x !== t.id) : [...tweaks, t.id])}
                        className={clsx(
                          "inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] py-2 pr-4 pl-3 text-left text-[0.9375rem] leading-tight font-medium transition-colors duration-300",
                          on ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:border-fg hover:text-fg",
                        )}
                      >
                        <span
                          aria-hidden
                          className={clsx(
                            "grid size-5 shrink-0 place-items-center rounded-full border-[1.5px]",
                            on ? "border-bg bg-bg text-fg" : "border-current",
                          )}
                        >
                          {on ? <Check size={12} strokeWidth={3} /> : <Plus size={12} strokeWidth={2.6} />}
                        </span>
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="hidden lg:block">{actions()}</div>
            </div>

            <section aria-label="L’accord" className="order-1 min-w-0 lg:col-span-7">
              <PlateAndGlass dish={dish} glass={glass} tweakIds={tweaks} onGlass={setGlass} />
              <div className="mt-6 lg:hidden">{actions()}</div>
            </section>
          </div>
        </>
      ) : (
        <Bottle value={bottle} onChange={setBottle} dishes={dishes} mentions={mentions} />
      )}
    </div>
  );

  function actions() {
    return (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href={dishPathOf(dish.slug)} className="link-arrow">
          Toute la réponse, à imprimer <ArrowRight size={18} />
        </Link>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span aria-live="polite">{copied ? "Lien copié" : "Copier le lien"}</span>
        </button>
        {(tweaks.length > 0 || glass !== dish.pick) && (
          <button
            type="button"
            onClick={() => chooseDish(slug)}
            className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline"
          >
            <Reset size={16} /> Revenir à la recette
          </button>
        )}
      </div>
    );
  }
}

function Bottle({
  value,
  onChange,
  dishes,
  mentions,
}: {
  value: string;
  onChange: (v: string) => void;
  dishes: CardData[];
  mentions: ToolMention[];
}) {
  const [query, setQuery] = useState("");
  const wine = wineNames.find((n) => n.name === value);
  const f = family(wine?.family ?? (familyBySlug(value)?.slug || "blanc-vif"));
  const words = plain(query.trim());
  const shown = words
    ? wineNames.filter((n) => [n.name, n.region, ...(n.also ?? [])].some((x) => plain(x).includes(words)))
    : wineNames.filter((n) => n.family === f.slug);

  const cited = wine ? mentions.filter((m) => m.wines.includes(wine.name)) : [];
  const near = mentions.filter((m) => m.families.includes(f.slug) && !cited.includes(m));
  const clash = dishes.filter((d) => d.avoid.family === f.slug);
  const label = wine ? wine.name : f.name;

  return (
    <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-12">
      <div className="min-w-0 space-y-8 lg:col-span-5">
        <label className="flex h-12 items-center gap-3 rounded-[12px] border-[1.5px] border-line-strong px-4 focus-within:border-fg">
          <Search size={18} className="shrink-0 text-fg-3" />
          <span className="sr-only">Chercher une appellation ou une région</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Une appellation, une région"
            className="w-full bg-transparent text-[1rem] outline-none placeholder:text-fg-3"
          />
        </label>
        <fieldset className="min-w-0">
          <legend className={legend}>
            <span className={number}>01</span> La famille
          </legend>
          <div role="radiogroup" aria-label="Famille de vin" className="mt-4 grid grid-cols-5 gap-x-1 gap-y-3">
            {families.map((x) => {
              const on = x.slug === f.slug;
              return (
                <button
                  key={x.slug}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setQuery("");
                    onChange(x.slug);
                  }}
                  className="group flex flex-col items-center gap-2 rounded-[10px] py-1.5 text-center"
                >
                  <Swatch
                    colour={x.colour}
                    className={clsx(
                      "size-11 ring-offset-2 ring-offset-bg transition-shadow",
                      on ? "ring-[3px] ring-accent" : "group-hover:ring-2 group-hover:ring-line-strong",
                    )}
                  />
                  <span className={clsx("text-[0.8125rem] leading-tight", on ? "font-semibold text-fg" : "text-fg-2")}>
                    {x.name.replace(" et liquoreux", "").replace("Vin doux naturel", "Doux naturel")}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className={legend}>
            <span className={number}>02</span> {words ? "Trouvés" : "Le nom sur l’étiquette"}
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {shown.slice(0, 24).map((n) => (
              <button
                key={n.name}
                type="button"
                aria-pressed={n.name === value}
                onClick={() => onChange(n.name)}
                className={clsx(
                  "min-h-11 rounded-full border-[1.5px] px-4 text-[0.9375rem] font-medium transition-colors",
                  n.name === value
                    ? "border-fg bg-fg text-bg"
                    : "border-line-strong text-fg-2 hover:border-fg hover:text-fg",
                )}
              >
                {n.name}
              </button>
            ))}
            {!shown.length && (
              <p className="text-[1rem] leading-relaxed text-fg-2">
                Ce nom n’est dans aucune recette du carnet. Choisissez la famille qui lui ressemble.
              </p>
            )}
          </div>
        </fieldset>
      </div>

      <section aria-label="Le vin" className="lg:col-span-7">
        <div className="rounded-[calc(var(--radius-card)*1.2)] bg-elevated p-5 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-8">
          <AromaGlass family={f} />
          <p className="mt-6 text-eyebrow text-ink">{wine ? `${f.name} · ${wine.region}` : "Famille"}</p>
          <h2
            aria-live="polite"
            className="mt-2 font-display text-[clamp(1.875rem,4vw,2.75rem)] leading-[1.03] [font-weight:calc(430+var(--dw))] tracking-[-0.02em] first-letter:uppercase"
          >
            {label}
          </h2>
          <p className="mt-2 serif-accent text-[1.1875rem] text-fg-2">{f.hook}</p>
          <p className="mt-4 text-body text-fg-2">{fr(f.text)}</p>
          <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 border-y border-line-strong py-5 sm:grid-cols-4">
            {(Object.keys(wineTraits) as WineTrait[]).map((t) => (
              <div key={t}>
                <dt className="font-semibold">{wineTraits[t]}</dt>
                <dd className="mt-1.5">
                  <Level value={f.profile[t]} label={wineTraits[t]} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[1rem] text-fg-2">
            <span className="font-semibold text-fg">À servir&nbsp;:</span> {fr(f.serve)}
          </p>

          {cited.length > 0 && <Recipes title={`Les recettes qui citent ${wine!.name}`} list={cited} />}
          {near.length > 0 && (
            <Recipes
              title={
                cited.length
                  ? "Celles qui citent un vin de la même famille"
                  : "Les recettes qui citent un vin de cette famille"
              }
              list={near}
            />
          )}
          {clash.length > 0 && (
            <p className="mt-7 text-[1rem] leading-relaxed text-fg-2">
              <span className="font-semibold text-fg">Pas avec&nbsp;:</span> {clash.map((d) => d.phrase).join(", ")}.
            </p>
          )}
          <ZeroProof {...f.zero} className="mt-7" />
          <Link href={familyPathOf(f.slug)} className="link-arrow mt-7">
            Tout sur cette famille <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

function Recipes({ title, list }: { title: string; list: ToolMention[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? list : list.slice(0, 8);
  return (
    <div className="mt-7">
      <h3 className="text-eyebrow text-fg-3">{title}</h3>
      <ul className="mt-3 grid gap-x-8 border-t border-line-strong sm:grid-cols-2">
        {shown.map((m) => (
          <li key={m.slug} className="border-b border-line">
            <Link
              href={`/recettes/${m.slug}` as Route}
              className="block py-3 font-semibold underline-offset-4 hover:underline"
            >
              {m.title}
            </Link>
          </li>
        ))}
      </ul>
      {list.length > 8 && !all && (
        <button type="button" onClick={() => setAll(true)} className="link-arrow mt-3 min-h-11">
          Voir les {list.length}
        </button>
      )}
    </div>
  );
}
