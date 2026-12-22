"use client";

import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, type PanInfo } from "motion/react";
import * as m from "motion/react-m";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import clsx from "clsx";
import type { IngredientGroup, Step } from "@/lib/types";
import { displayQty, fr, ingredientName, scaleQty } from "@/lib/format";
import { scaleDoses } from "@/lib/doses";
import { stillFile } from "@/lib/film/record";
import { spoken } from "@/lib/speech";
import { dosesByStep } from "@/lib/step-doses";
import { ArrowLeft, ArrowRight, Close, List, Play, Speaker } from "../icons";
import { TimerButton, TimerSaid, TimerSlots } from "../timers/timers";
import { GestureChip, type StepGesture } from "../tools/gesture-chip";
import { StepClip, partOf, type RecipeFilmData } from "../film/step-clip";

export interface FlatStep extends Step {
  n: number;
  section: string;
  /** A 3D guide that shows the gesture of this step. */
  gesture?: StepGesture;
}

const never = () => () => {};
const canSpeak = () => "speechSynthesis" in window;
const WIDE = "(min-width: 64rem)";
const onWide = (listener: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

/** Sizes of the step, in rem: the largest one that needs no scrolling is used. */
const SIZES = [3.4, 3, 2.6, 2.25, 2, 1.75, 1.55, 1.4, 1.25, 1.125];

/**
 * Full-screen, one-step-at-a-time cooking mode.
 * - Native <dialog>: focus trap, Esc to close, background made inert.
 * - Screen Wake Lock keeps the display on while you cook.
 * - Swipe, arrow keys, buttons or a touch on the right half of the screen
 *   (an elbow will do) to move between steps.
 * - The text takes the largest size that fits: nothing to scroll with greasy
 *   fingers, and the timer sits in the bar at the bottom.
 */
export function CookingMode({
  open,
  onClose,
  title,
  steps,
  ingredients,
  factor,
  servingsText,
  hero,
  heroAlt,
  slug,
  film,
  startAt = 0,
  onStep,
  onPass,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  steps: FlatStep[];
  ingredients: IngredientGroup[];
  factor: number;
  servingsText: string;
  hero: StaticImageData;
  heroAlt: string;
  slug: string;
  film?: RecipeFilmData;
  startAt?: number;
  /** The step on screen, to come back to it later. `null` once the recipe is finished. */
  onStep: (index: number | null) => void;
  /** The cook leaves this step for the next one: it is done. */
  onPass: (index: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(startAt);
  const [direction, setDirection] = useState(1);
  const [showIngredients, setShowIngredients] = useState(false);
  const [clipOpen, setClipOpen] = useState(false);
  const [aloud, setAloud] = useState(false);
  const speaks = useSyncExternalStore(never, canSpeak, () => false);
  const wide = useSyncExternalStore(
    onWide,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  const doses = useMemo(() => dosesByStep(steps, ingredients), [steps, ingredients]);
  const stage = useRef<HTMLElement>(null);
  const dragged = useRef(false);
  const total = steps.length;
  const finished = index >= total;

  // Open / close the native dialog.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setIndex(startAt);
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, startAt]);

  // Keep the screen awake while cooking.
  useEffect(() => {
    if (!open || !("wakeLock" in navigator)) return;
    let sentinel: WakeLockSentinel | null = null;
    const request = async () => {
      try {
        sentinel = await navigator.wakeLock.request("screen");
      } catch {
        /* denied (low battery, etc.) — not critical */
      }
    };
    const onVisible = () => document.visibilityState === "visible" && void request();
    void request();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      void sentinel?.release();
    };
  }, [open]);

  const show = useCallback(
    (to: number) => {
      const next = Math.min(total, Math.max(0, to));
      setDirection(next >= index ? 1 : -1);
      setIndex(next);
      setClipOpen(false);
      onStep(next < total ? next : null);
    },
    [index, total, onStep],
  );
  const go = useCallback(
    (delta: number) => {
      if (delta > 0 && index < total) onPass(index);
      show(index + delta);
    },
    [index, total, onPass, show],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") go(1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  // The text of the step, as large as the screen allows.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!open || finished || !el) return;
    const fit = () => {
      for (const size of SIZES) {
        // Phones start lower: a sentence there is a dozen lines at most.
        if (size > (el.clientWidth < 640 ? 1.75 : 3.4)) continue;
        el.style.setProperty("--step", `${size}rem`);
        if (el.scrollHeight <= el.clientHeight + 1) break;
      }
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    return () => watch.disconnect();
  }, [open, index, finished, clipOpen, factor]);

  // Read aloud, on demand: hands in the dough, eyes on the pan.
  const said = finished
    ? "C’est fini. Bon appétit."
    : `Étape ${steps[index].n}. ${steps[index].title}. ${scaleDoses(steps[index].textDoses ?? steps[index].text, factor)}`;
  useEffect(() => {
    if (!open || !aloud) return;
    const voice = new SpeechSynthesisUtterance(spoken(said));
    voice.lang = "fr-FR";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(voice);
    return () => window.speechSynthesis.cancel();
  }, [open, aloud, said]);

  // A touch on the right moves on, on the left goes back. Not on a control, not after a swipe or a selection.
  const onTouch = (e: MouseEvent<HTMLElement>) => {
    if (dragged.current || (e.target as HTMLElement).closest("button, a, video")) return;
    if (window.getSelection()?.toString()) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    if (x > 0.6) go(1);
    else if (x < 0.2 && index > 0) go(-1);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    window.setTimeout(() => (dragged.current = false), 50);
    if (info.offset.x < -70 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 70 || info.velocity.x > 400) go(-1);
  };

  const step = steps[Math.min(index, total - 1)];
  const part = partOf(film, step.title);
  const timerId = `${slug}-step-${step.n}`;

  return (
    <dialog
      ref={ref}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      aria-label={`Mode cuisine : ${title}`}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#15120f] p-0 text-[#f2ede4] backdrop:bg-[#15120f]"
    >
      {open && (
        <div className="grain relative flex h-full flex-col">
          {/* Top bar */}
          <div className="relative flex items-center justify-between gap-4 px-5 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-10 md:pt-8">
            <div className="min-w-0">
              <p className="truncate font-mono text-[0.75rem] tracking-wider text-[#f2ede4]/65 uppercase">{title}</p>
              <p className="mt-0.5 text-[0.9375rem] font-semibold tabular" aria-live="polite">
                {finished ? "Terminé" : `Étape ${step.n} sur ${total}`}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {speaks && (
                <button
                  type="button"
                  onClick={() => setAloud((v) => !v)}
                  aria-pressed={aloud}
                  aria-label="Lire les étapes à voix haute"
                  title="Lire à voix haute"
                  className="grid size-11 place-items-center rounded-[12px] border-[1.5px] border-[#f2ede4]/30 transition-colors hover:border-[#f2ede4] aria-pressed:border-[#f2ede4] aria-pressed:bg-[#f2ede4] aria-pressed:text-[#15120f]"
                >
                  <Speaker size={19} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowIngredients((v) => !v)}
                aria-expanded={showIngredients}
                aria-controls="cm-ingredients"
                aria-label="Ingrédients"
                className={clsx(
                  "inline-flex h-11 items-center gap-2 rounded-[12px] border-[1.5px] px-4 text-[0.9375rem] font-medium transition-colors",
                  showIngredients
                    ? "border-[#f2ede4] bg-[#f2ede4] text-[#15120f]"
                    : "border-[#f2ede4]/30 hover:border-[#f2ede4]",
                )}
              >
                <List size={17} /> <span className="hidden sm:inline">Ingrédients</span>
              </button>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="grid size-11 place-items-center rounded-[12px] border-[1.5px] border-[#f2ede4]/30 transition-colors hover:border-[#f2ede4]"
                aria-label="Quitter le mode cuisine"
              >
                <Close size={18} />
              </button>
            </div>
          </div>

          {/* Progress: a line in as many parts as there are steps, each one a way to jump. */}
          <ol className="relative flex px-[1.125rem] md:px-[2.375rem]" aria-label="Étapes">
            {steps.map((s, i) => (
              <li key={s.n} className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => show(i)}
                  aria-label={`Aller à l’étape ${s.n} : ${s.title}`}
                  aria-current={i === index ? "step" : undefined}
                  className="group/seg grid h-7 w-full items-center px-0.5"
                >
                  <span
                    className={clsx(
                      "h-1 rounded-full transition-colors duration-300 group-hover/seg:bg-[#f2ede4]",
                      i === index ? "bg-accent-bright" : i < index ? "bg-[#f2ede4]/70" : "bg-[#f2ede4]/20",
                    )}
                  />
                </button>
              </li>
            ))}
          </ol>

          {/* Step stage */}
          <div className="relative flex min-h-0 flex-1 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              {finished ? (
                <m.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full flex-col items-center justify-center px-6 text-center"
                >
                  <div className="relative aspect-[4/5] w-[min(52vw,260px)] overflow-hidden rounded-[999px_999px_16px_16px] shadow-[6px_6px_0_var(--accent)]">
                    <Image src={hero} alt={heroAlt} fill sizes="260px" className="object-cover" />
                  </div>
                  <p className="mt-10 font-display text-[clamp(3rem,8vw,6rem)] leading-none [font-weight:calc(380+var(--dw))] [font-variation-settings:'SOFT'_100]">
                    Bon <span className="serif-accent text-accent-bright">appétit</span>.
                  </p>
                  <p className="mt-4 hand text-[1.6rem] text-[#f2ede4]/70">
                    {servingsText.toLowerCase()}. S’il en reste, la conservation est expliquée sur la page.
                  </p>
                  <button type="button" onClick={() => ref.current?.close()} className="btn btn-accent mt-8">
                    Fermer le mode cuisine
                  </button>
                </m.div>
              ) : (
                <m.article
                  ref={stage}
                  key={`${slug}-${index}`}
                  custom={direction}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: d * 90, rotate: d * 1.5 }),
                    center: { opacity: 1, x: 0, rotate: 0 },
                    exit: (d: number) => ({ opacity: 0, x: d * -90, rotate: d * -1.5 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragStart={() => (dragged.current = true)}
                  onClick={onTouch}
                  onDragEnd={onDragEnd}
                  className="no-scrollbar flex w-full cursor-grab touch-pan-y flex-col overflow-y-auto px-5 py-3 active:cursor-grabbing md:px-[8vw] md:py-6"
                >
                  <div
                    className={clsx(
                      "my-auto",
                      part &&
                        wide &&
                        "grid grid-cols-[minmax(0,1fr)_minmax(0,min(30vw,54vh))] items-center gap-x-[5vw]",
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-start gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="text-eyebrow text-[#f2ede4]/65">{step.section}</p>
                          <h2 className="mt-1.5 text-[clamp(1.25rem,2.4vw,1.75rem)] leading-tight font-semibold text-accent-bright">
                            {step.title}
                          </h2>
                          {doses[index].length > 0 && (
                            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Doses de l’étape">
                              {doses[index].map((ing) => {
                                const q = scaleQty(ing, factor)!;
                                const { num, unit } = displayQty(ing, q);
                                return (
                                  <li
                                    key={ing.name}
                                    className="rounded-[8px] bg-white/10 px-2 py-1 text-[0.875rem] leading-tight md:text-[1rem]"
                                  >
                                    <span className="font-semibold tabular">
                                      {num}
                                      {unit && ` ${unit}`}
                                    </span>{" "}
                                    {ingredientName(ing, q)}
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                        {/* On a phone, the gesture is a thumbnail: the text comes first. */}
                        {part && film && !wide && !clipOpen && (
                          <button
                            type="button"
                            onClick={() => setClipOpen(true)}
                            aria-label={`Voir le geste : ${step.title}`}
                            className="relative size-20 shrink-0 overflow-hidden rounded-[14px] sm:size-28"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element -- already sized, and served as is */}
                            <img
                              src={stillFile(film.slug, film.record, part.still)}
                              alt=""
                              className="absolute inset-0 size-full object-cover"
                            />
                            <span className="absolute right-1.5 bottom-1.5 grid size-7 place-items-center rounded-full bg-charcoal/90 text-paper">
                              <Play size={12} />
                            </span>
                          </button>
                        )}
                      </div>
                      {part && film && !wide && clipOpen ? (
                        <div className="relative mx-auto mt-4 w-[min(100%,46vh)]">
                          <StepClip film={film} step={step.title} auto className="ring-0" />
                          <button
                            type="button"
                            onClick={() => setClipOpen(false)}
                            aria-label="Réduire le geste et revenir au texte"
                            className="absolute top-2 right-2 grid size-11 place-items-center rounded-full bg-charcoal/90 text-paper"
                          >
                            <Close size={18} />
                          </button>
                        </div>
                      ) : (
                        <>
                          <p className="mt-4 max-w-[38ch] font-display text-[length:var(--step,1.5rem)] leading-[1.2] [font-weight:calc(380+var(--dw))] text-pretty [font-variation-settings:'SOFT'_80] md:mt-6">
                            {fr(scaleDoses(step.textDoses ?? step.text, factor))}
                          </p>
                          {step.tip && (
                            <p className="mt-4 max-w-[56ch] border-l-2 border-accent pl-3 text-[clamp(0.9375rem,1.5vw,1.1875rem)] leading-snug text-[#f2ede4]/75 md:mt-7 md:pl-4">
                              <span className="mr-2 hand text-[1.3em] text-accent-bright">psst.</span>
                              {fr(scaleDoses(step.tipDoses ?? step.tip, factor))}
                            </p>
                          )}
                          {step.gesture && (
                            <div className="mt-4 md:mt-7">
                              <GestureChip gesture={step.gesture} tone="dark" />
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    {/* With room to spare, the gesture plays by itself beside the text. */}
                    {part && film && wide && <StepClip film={film} step={step.title} auto className="w-full ring-0" />}
                  </div>
                </m.article>
              )}
            </AnimatePresence>

            {/* Ingredients drawer */}
            <AnimatePresence>
              {showIngredients && (
                <m.aside
                  id="cm-ingredients"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 320, damping: 36 }}
                  className="absolute inset-y-0 right-0 z-10 w-full overflow-y-auto bg-[#f2ede4] px-6 py-6 text-[#1b1712] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] sm:w-[400px]"
                  aria-label="Ingrédients"
                >
                  <p className="font-display text-[1.75rem] [font-weight:calc(450+var(--dw))]">Ingrédients</p>
                  <p className="hand text-[1.35rem] text-[#b23d24]">{servingsText.toLowerCase()}</p>
                  {ingredients.map((g, gi) => (
                    <div key={gi} className="mt-5">
                      {g.title && <p className="mb-1 text-eyebrow text-[#6b6155]">{g.title}</p>}
                      <ul>
                        {g.items.map((ing, i) => {
                          const q = scaleQty(ing, factor);
                          return (
                            <li key={i} className="py-2 text-[1rem]">
                              <div className="flex items-baseline">
                                <span className="first-letter:uppercase">{ingredientName(ing, q)}</span>
                                <span className="leader" />
                                <span className="shrink-0 font-display font-[500] whitespace-nowrap tabular">
                                  {q !== undefined
                                    ? `${displayQty(ing, q).num}${ing.unit ? ` ${displayQty(ing, q).unit}` : ""}`
                                    : "au goût"}
                                </span>
                              </div>
                              {/* The note carries what matters at the shop: fat rate, variety, cut. */}
                              {ing.note && (
                                <p className="mt-0.5 text-[0.875rem] text-[#6b6155]">
                                  {fr(scaleDoses(ing.noteDoses ?? ing.note, factor))}
                                </p>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </m.aside>
              )}
            </AnimatePresence>
          </div>

          {/* Timers of the other steps: the one of this step is in the bar. */}
          <TimerSaid />
          <TimerSlots except={finished ? undefined : timerId} className="relative shrink-0 px-5 pt-2 md:px-10" />

          {/* Bottom controls */}
          <div className="relative flex items-center justify-between gap-2 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:gap-3 md:px-10 md:pb-8">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              className="inline-flex h-14 shrink-0 items-center gap-2 rounded-[14px] border-[1.5px] border-[#f2ede4]/30 px-5 text-[1rem] font-medium transition-[border-color,opacity] hover:border-[#f2ede4] disabled:opacity-30"
            >
              <ArrowLeft size={20} /> <span className="sr-only lg:not-sr-only">Étape précédente</span>
            </button>
            {!finished && step.timer ? (
              <TimerButton
                key={timerId}
                id={timerId}
                label={step.timer.label}
                minutes={step.timer.minutes}
                tone="dark"
                size="lg"
                className="min-w-0 flex-1 justify-center rounded-[14px] px-2 whitespace-nowrap sm:max-w-sm"
              />
            ) : (
              <p className="hidden font-mono text-[0.75rem] text-[#f2ede4]/65 lg:block">
                flèches ← → pour tourner les pages · Échap pour sortir
              </p>
            )}
            {!finished && (
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex h-14 shrink-0 items-center gap-2 rounded-[14px] bg-[#f2ede4] px-4 text-[1rem] font-semibold text-[#15120f] shadow-[3px_3px_0_var(--accent)] transition-transform active:translate-x-[2px] active:translate-y-[2px] sm:px-6"
              >
                {index === total - 1 ? (
                  "J’ai fini"
                ) : (
                  <span>
                    <span className={clsx(step.timer && "max-sm:sr-only")}>Étape </span>
                    <span className={clsx(step.timer && "max-sm:capitalize")}>suivante</span>
                  </span>
                )}{" "}
                <ArrowRight size={20} />
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
