"use client";

import Link from "next/link";
import type { Route } from "next";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import clsx from "clsx";
import { displayQty, formatDuration, fr, ingredientName, plural, scaleQty } from "@/lib/format";
import {
  blockedAdditions,
  defaultChoice,
  labHref,
  readLabParams,
  resolveLab,
  sanitizeChoice,
  type LabChoice,
  type LabSauce,
} from "@/lib/sauce-lab";
import { ArrowRight, Check, Copy, Minus, Plus, Reset, Warning } from "../icons";

/**
 * The « labo des sauces »: pick a sauce of the site, move its one dial, switch
 * additions on, and read what that makes: the name of the sauce, its
 * quantities for the number of guests, what changes in the method.
 *
 * Everything it shows is declared by the sauces themselves (`lab` in their
 * recipe file) and resolved by lib/sauce-lab.ts. The choice lives in the
 * address (?sauce=…&reglage=…&plus=…&pour=…), so a result can be shared.
 */
export function SauceLab({ sauces }: { sauces: LabSauce[] }) {
  const [slug, setSlug] = useState(sauces[0].slug);
  const [choices, setChoices] = useState<Record<string, LabChoice>>({});
  const [guests, setGuests] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const sauce = sauces.find((s) => s.slug === slug) ?? sauces[0];
  const { lab } = sauce;
  const choice = choices[sauce.slug] ?? defaultChoice(lab);
  const servings = guests[sauce.slug] ?? sauce.servings;
  const factor = servings / sauce.servings;
  const result = useMemo(() => resolveLab(sauce, choice), [sauce, choice]);
  const blocked = blockedAdditions(lab, choice.additions);
  const untouched = choice.dial === defaultChoice(lab).dial && !choice.additions.length && servings === sauce.servings;

  // One-time read of the address, after hydration: a shared link opens on its result.
  useEffect(() => {
    const wanted = readLabParams(new URLSearchParams(window.location.search));
    const target = sauces.find((s) => s.slug === wanted.slug);
    /* eslint-disable react-hooks/set-state-in-effect -- one-shot hydration from the address bar */
    if (target) {
      setSlug(target.slug);
      setChoices({ [target.slug]: sanitizeChoice(target.lab, wanted.choice) });
      if (wanted.servings) setGuests({ [target.slug]: wanted.servings });
    }
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [sauces]);

  // Keep the address shareable.
  useEffect(() => {
    if (!ready) return;
    const base = defaultChoice(lab);
    const href = labHref(
      sauce.slug,
      { dial: choice.dial === base.dial ? undefined : choice.dial, additions: choice.additions },
      servings === sauce.servings ? undefined : servings,
    );
    if (href !== window.location.pathname + window.location.search) window.history.replaceState(null, "", href);
  }, [ready, sauce, lab, choice, servings]);

  const setChoice = (next: LabChoice) => setChoices((all) => ({ ...all, [sauce.slug]: sanitizeChoice(lab, next) }));
  const toggle = (id: string) =>
    setChoice({
      ...choice,
      additions: choice.additions.includes(id) ? choice.additions.filter((x) => x !== id) : [...choice.additions, id],
    });
  const setServings = (n: number) => setGuests((all) => ({ ...all, [sauce.slug]: Math.min(24, Math.max(1, n)) }));
  const reset = () => {
    setChoices((all) => ({ ...all, [sauce.slug]: defaultChoice(lab) }));
    setGuests((all) => ({ ...all, [sauce.slug]: sauce.servings }));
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

  const t = sauce.theme;
  const legend = "flex items-baseline gap-3 text-eyebrow text-fg-3";
  const number = "font-mono text-[0.8125rem] text-ink";

  return (
    <div
      className="recipe-theme container-page"
      style={
        {
          "--accent": t.accent,
          "--on-accent": t.onAccent,
          "--ink-light": t.ink,
          "--tint-light": t.tint,
          "--deep": t.deep,
        } as CSSProperties
      }
    >
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        {/* ------------------------------------------------------------ */}
        {/* The bench: what you set                                       */}
        {/* ------------------------------------------------------------ */}
        <div className="space-y-12 lg:col-span-6">
          <fieldset>
            <legend className={legend}>
              <span className={number}>01</span> La base
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label="Sauce de base">
              {sauces.map((s) => {
                const on = s.slug === sauce.slug;
                return (
                  <button
                    key={s.slug}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setSlug(s.slug)}
                    className={clsx(
                      "flex min-h-[4.5rem] flex-col justify-between rounded-[14px] border-[1.5px] px-3.5 py-3 text-left transition-[background-color,border-color,color,box-shadow] duration-300",
                      on
                        ? "border-fg bg-fg text-bg shadow-[4px_4px_0_var(--accent)]"
                        : "border-line-strong text-fg hover:border-fg",
                    )}
                  >
                    <span className="font-display text-[1.0625rem] leading-[1.15] [font-weight:calc(460+var(--dw))]">
                      {s.title}
                    </span>
                    <span className={clsx("mt-2 font-mono text-[0.75rem]", on ? "text-bg/75" : "text-fg-3")}>
                      {formatDuration(s.totalMinutes)} · {s.difficulty.toLowerCase()}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[0.9375rem] text-fg-2">
              {fr(`La recette telle qu’elle est écrite donne ${lab.makes}.`)}
            </p>
          </fieldset>

          <fieldset>
            <legend className={legend}>
              <span className={number}>02</span> Le réglage · {lab.dial.label.toLowerCase()}
            </legend>
            <div
              className="mt-4 grid rounded-[14px] border-[1.5px] border-fg p-1"
              style={{ gridTemplateColumns: `repeat(${lab.dial.steps.length}, minmax(0, 1fr))` }}
              role="radiogroup"
              aria-label={lab.dial.label}
            >
              {lab.dial.steps.map((d) => {
                const on = d.id === choice.dial;
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setChoice({ ...choice, dial: d.id })}
                    className={clsx(
                      "min-h-11 rounded-[10px] px-2 py-2 text-[0.9375rem] font-medium transition-colors duration-300",
                      on ? "bg-fg text-bg" : "text-fg-2 hover:text-fg",
                    )}
                  >
                    {d.label}
                    {d.base && <span className="sr-only"> (la recette)</span>}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-body text-fg-2">{fr(result.step.effect)}</p>
            <p className="mt-2 text-[0.9375rem] text-fg-2">
              <span className="font-semibold text-fg">Pour&nbsp;:</span> {fr(result.step.use)}
            </p>
          </fieldset>

          <fieldset>
            <legend className={legend}>
              <span className={number}>03</span> Les ajouts
            </legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {lab.additions.map((a) => {
                const on = choice.additions.includes(a.id);
                const off = !on && blocked.has(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={on}
                    disabled={off}
                    onClick={() => toggle(a.id)}
                    title={off ? "Ne va pas avec un ajout déjà choisi" : undefined}
                    className={clsx(
                      "inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] py-2 pr-4 pl-3 text-[0.9375rem] font-medium transition-colors duration-300",
                      on ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:border-fg hover:text-fg",
                      off && "cursor-not-allowed opacity-40 hover:border-line-strong hover:text-fg-2",
                    )}
                  >
                    <span
                      aria-hidden
                      className={clsx(
                        "grid size-5 place-items-center rounded-full border-[1.5px] transition-colors",
                        on ? "border-bg bg-bg text-fg" : "border-current",
                      )}
                    >
                      {on ? <Check size={12} strokeWidth={3} /> : <Plus size={12} strokeWidth={2.6} />}
                    </span>
                    {a.label}
                  </button>
                );
              })}
            </div>
            {result.additions.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-l-2 border-accent pl-4">
                {result.additions.map((a) => (
                  <li key={a.id} className="text-[0.9375rem] leading-relaxed text-fg-2">
                    <span className="font-semibold text-fg first-letter:uppercase">{a.label}</span>&nbsp;:{" "}
                    {fr(a.effect)}
                  </li>
                ))}
              </ul>
            )}
          </fieldset>

          <fieldset>
            <legend className={legend}>
              <span className={number}>04</span> Pour combien
            </legend>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[1.0625rem]">
              <span className="inline-flex items-center rounded-[12px] border-[1.5px] border-fg">
                <button
                  type="button"
                  onClick={() => setServings(servings - 1)}
                  disabled={servings <= 1}
                  className="grid size-11 place-items-center transition-opacity active:scale-90 disabled:opacity-30"
                  aria-label="Retirer une portion"
                >
                  <Minus size={16} strokeWidth={2.2} />
                </button>
                <output
                  aria-live="polite"
                  className="min-w-[2.75rem] border-x-[1.5px] border-fg text-center font-display text-[1.5rem] leading-[2.75rem] font-[500] tabular"
                >
                  {servings}
                </output>
                <button
                  type="button"
                  onClick={() => setServings(servings + 1)}
                  disabled={servings >= 24}
                  className="grid size-11 place-items-center transition-opacity active:scale-90 disabled:opacity-30"
                  aria-label="Ajouter une portion"
                >
                  <Plus size={16} strokeWidth={2.2} />
                </button>
              </span>
              <span className="text-fg-2">{plural(servings, sauce.servingsLabel)}</span>
              {!untouched && (
                <button
                  type="button"
                  onClick={reset}
                  className="ml-auto inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline"
                >
                  <Reset size={16} /> Revenir à la recette
                </button>
              )}
            </div>
          </fieldset>
        </div>

        {/* ------------------------------------------------------------ */}
        {/* The sheet: what you get                                       */}
        {/* ------------------------------------------------------------ */}
        <section aria-labelledby="labo-resultat" className="lg:col-span-6">
          <div className="rounded-[calc(var(--radius-card)*1.2)] bg-elevated p-6 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <p className="text-eyebrow text-ink">Vous obtenez</p>
            <h2
              id="labo-resultat"
              aria-live="polite"
              className="mt-3 font-display text-[clamp(2rem,4.2vw,3rem)] leading-[1.02] [font-weight:calc(430+var(--dw))] tracking-[-0.02em] text-balance"
            >
              <span className="marker">{result.name}</span>
              {result.extras.length > 0 && (
                <span className="mt-2 block serif-accent text-[0.5em] leading-tight tracking-normal text-fg-2">
                  + {result.extras.join(", ")}
                </span>
              )}
            </h2>
            {!result.named && (
              <p className="mt-3 -rotate-1 hand text-[1.4rem] leading-tight text-ink">
                ce mélange n’a pas de nom&nbsp;: à vous de lui en trouver un
              </p>
            )}
            {result.text && <p className="mt-4 text-body text-fg-2">{fr(result.text)}</p>}
            <p className="mt-3 font-mono text-[0.8125rem] text-fg-3">
              {sauce.title} · {lab.dial.label.toLowerCase()} {result.step.label} · pour {servings}{" "}
              {plural(servings, sauce.servingsLabel)}
            </p>

            <div className="mt-7 space-y-5">
              {result.groups.map((g, gi) => (
                <div key={gi}>
                  {g.title && <h3 className="mb-1 text-eyebrow text-fg-3">{g.title}</h3>}
                  <ul>
                    {g.lines.map(({ ing, state }, i) => {
                      const q = scaleQty(ing, factor);
                      const shown = q === undefined ? undefined : displayQty(ing, q);
                      return (
                        <li key={`${ing.name}-${i}`} className="border-b border-line py-2.5 text-[1rem]">
                          <div className="flex items-baseline">
                            <span
                              className={clsx("first-letter:uppercase", state === "added" && "font-semibold text-ink")}
                            >
                              {state === "added" && <span aria-hidden>+ </span>}
                              {ingredientName(ing, q)}
                            </span>
                            <span className="leader" />
                            <span
                              className={clsx(
                                "shrink-0 font-display font-[500] whitespace-nowrap tabular",
                                state === "changed" && "marker",
                              )}
                            >
                              {shown ? `${shown.num}${shown.unit ? ` ${shown.unit}` : ""}` : "au goût"}
                            </span>
                          </div>
                          {(ing.note || state === "changed") && (
                            <p className="mt-0.5 text-[0.875rem] text-fg-3">
                              {state === "changed" && "quantité du réglage"}
                              {state === "changed" && ing.note && " · "}
                              {ing.note && fr(ing.note)}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
              {result.removed.length > 0 && (
                <p className="text-[0.9375rem] text-fg-2">
                  <span className="font-semibold text-fg">À la place de&nbsp;:</span> {result.removed.join(", ")}.
                </p>
              )}
            </div>

            <div className="mt-7">
              <h3 className="text-eyebrow text-fg-3">Ce qui change dans la recette</h3>
              {result.changes.length ? (
                <ol className="mt-3 space-y-3">
                  {result.changes.map((c, i) => (
                    <li key={c.label} className="grid grid-cols-[1.75rem_1fr] text-[1rem] leading-relaxed">
                      <span className="font-mono text-[0.8125rem] leading-[1.7rem] text-ink">{i + 1}.</span>
                      <span>
                        <span className="font-semibold first-letter:uppercase">{c.label}.</span>{" "}
                        <span className="text-fg-2">{fr(c.text)}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-[1rem] leading-relaxed text-fg-2">
                  Rien&nbsp;: c’est la recette du carnet, telle quelle. Bougez le réglage ou ajoutez quelque chose.
                </p>
              )}
            </div>

            {result.cautions.length > 0 && (
              <ul className="mt-6 space-y-2 rounded-[14px] border-[1.5px] border-dashed border-line-strong p-4">
                {result.cautions.map((c) => (
                  <li key={c} className="flex gap-3 text-[0.9375rem] leading-relaxed text-fg-2">
                    <Warning size={18} className="mt-0.5 shrink-0 text-ink" />
                    <span>{fr(c)}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={sauce.path as Route} className="btn btn-accent">
                La recette de base <ArrowRight size={18} />
              </Link>
              <button type="button" onClick={copy} className="btn btn-ghost">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span aria-live="polite">{copied ? "Lien copié" : "Copier le lien"}</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* -------------------------------------------------------------- */}
      {/* What it goes with                                               */}
      {/* -------------------------------------------------------------- */}
      {sauce.dishes.length > 0 && (
        <section
          aria-labelledby="labo-plats"
          className="mt-[clamp(4rem,10vh,7rem)] grid gap-8 border-t-2 border-fg pt-8 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Dans le carnet</p>
            <h2 id="labo-plats" className="mt-3 text-title">
              Avec quoi la servir.
            </h2>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 md:col-span-8">
            {sauce.dishes.map((d) => (
              <li key={d.href} className="border-b border-line">
                <Link href={d.href as Route} className="group block py-3.5">
                  <span className="font-semibold underline-offset-4 group-hover:underline">{d.title}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-fg-2">{fr(d.why)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
