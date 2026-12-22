"use client";

import * as m from "motion/react-m";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import clsx from "clsx";
import type { AnyGuide } from "@/lib/gestures";
import type { Note } from "@/lib/gestures/guide";
import { loadPlate } from "@/lib/gestures/load";
import type { NotePoint, Stage } from "@/lib/plate/plate-stage";
import { fr } from "@/lib/format";
import { getCutCategory } from "@/lib/tools";
import { ArrowLeft, ArrowRight, Play, Reset } from "../icons";

type Status = "loading" | "ready" | "unsupported";

interface NoteElements {
  box?: HTMLElement | null;
  path?: SVGPathElement | null;
  /** The same leader, wider and in the colour of the plate: it lifts the note off what it crosses. */
  halo?: SVGPathElement | null;
  dot?: SVGCircleElement | null;
}

/** A note about the result of a gesture waits until the gesture is over. */
const AFTER = "transition-opacity duration-500 group-data-playing/plate:opacity-0 group-data-playing/plate:duration-0";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * A « geste » told on a 3D plate: the fish or the bird, the knife and the cut of each
 * step, with the handwritten notes pinned on them. The steps stay plain text
 * beside it; three.js and the model are fetched after the page is shown.
 * The step and the bones view are shareable: ?etape=3&aretes=1 (`os` for a bird).
 */
export function GestureGuidePlate({ guide, number }: { guide: AnyGuide; number: number }) {
  const bonesView = getCutCategory(guide.category).bones;
  const total = guide.steps.length;
  const [step, setStep] = useState(0);
  const [bones, setBones] = useState(false);
  const [status, setStatus] = useState<Status>("loading");
  const [scheme, setScheme] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const bring = useRef<(index: number, behavior?: ScrollBehavior) => void>(() => {});
  /** The step asked for in the address bar, until it is the one shown. */
  const arrival = useRef<number | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const elements = useRef(new Map<string, NoteElements>());
  const current = useRef({ step, bones, notes: guide.steps[0].notes });

  const register = (id: string, part: keyof NoteElements) => (node: HTMLElement | SVGElement | null) => {
    const entry = elements.current.get(id) ?? {};
    (entry[part] as unknown) = node;
    elements.current.set(id, entry);
  };

  // The stage says where each anchor is on screen; the notes are laid out here, in HTML.
  const place = useCallback((points: NotePoint[], playing: boolean) => {
    const el = host.current;
    if (!el) return;
    el.toggleAttribute("data-playing", playing);
    const w = el.clientWidth;
    const h = el.clientHeight;
    const k = clamp(w / 720, 0.5, 1.1);
    const defs = new Map<string, Note>(current.current.notes.map((n) => [n.id, n]));
    const range = document.createRange();

    const boxes = [];
    for (const p of points) {
      const def = defs.get(p.id);
      const parts = elements.current.get(p.id);
      if (!def || !parts?.box || !parts.path || !parts.dot) continue;
      // A wrapped note is as wide as its longest line, not as its box.
      range.selectNodeContents(parts.box);
      const bw = Math.min(
        parts.box.offsetWidth,
        Math.ceil(range.getBoundingClientRect().width) || parts.box.offsetWidth,
      );
      const bh = parts.box.offsetHeight;
      const wanted = def.dx < 0 ? p.x + def.dx * k - bw : p.x + def.dx * k;
      const left = clamp(wanted, 8, Math.max(8, w - bw - 8));
      let top = p.y + def.dy * k - bh / 2;
      // No room on the side (a phone): the note goes above or below its anchor instead of over it.
      if (Math.abs(left - wanted) > 12 && Math.abs(def.dy * k) < bh / 2 + 30) {
        top = def.dy <= 0 ? p.y - 30 - bh : p.y + 30;
      }
      boxes.push({ p, parts, bw, bh, left, top: clamp(top, 8, Math.max(8, h - bh - 8)), above: def.dy < 0 });
    }

    // Notes never sit on one another. The overlapping pair moves apart vertically, away from
    // the fish when it can: a note written above its anchor goes up, one written below goes down.
    const room = (box: { bh: number }, top: number) => clamp(top, 8, Math.max(8, h - box.bh - 8));
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i];
          const b = boxes[j];
          if (a.left + a.bw + 8 < b.left || b.left + b.bw + 8 < a.left) continue;
          const [high, low] = a.top + a.bh / 2 <= b.top + b.bh / 2 ? [a, b] : [b, a];
          const overlap = high.top + high.bh + 2 - low.top;
          if (overlap <= 0) continue;
          const share = high.above ? 1 : low.above ? 0.5 : 0;
          const before = high.top;
          high.top = room(high, high.top - overlap * share);
          low.top = room(low, low.top + overlap - (before - high.top));
        }
      }
    }

    for (const { p, parts, bw, bh, left, top } of boxes) {
      if (!parts.box || !parts.path || !parts.dot) continue;
      parts.box.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
      // The leader ends on the side of the note that faces its anchor.
      const gapX = Math.max(left - p.x, p.x - (left + bw), 0);
      const gapY = Math.max(top - p.y, p.y - (top + bh), 0);
      const sideways = gapX > gapY;
      const ex = sideways ? (p.x > left + bw ? left + bw + 5 : left - 5) : clamp(p.x, left + 12, left + bw - 12);
      const ey = sideways ? top + bh / 2 : p.y > top + bh ? top + bh + 2 : top - 2;
      const bend = 0.16 * (ex < p.x ? -1 : 1);
      const cx = (p.x + ex) / 2 - (ey - p.y) * bend;
      const cy = (p.y + ey) / 2 + (ex - p.x) * bend;
      const d = `M${p.x.toFixed(1)} ${p.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      parts.path.setAttribute("d", d);
      parts.halo?.setAttribute("d", d);
      parts.dot.setAttribute("cx", p.x.toFixed(1));
      parts.dot.setAttribute("cy", p.y.toFixed(1));
    }
  }, []);

  // Shared state from the address bar, read once after hydration.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const wanted = Number(query.get("etape"));
    if (query.get(bonesView.param) === "1" && !guide.boneless) setBones(true);
    if (!Number.isInteger(wanted) || wanted < 2 || wanted > total) return;
    arrival.current = wanted - 1;
    setStep(wanted - 1);
    // Arriving on a step (from a recipe, say): its text comes under the plate too.
    // The browser first scrolls to the anchor, smoothly: wait until the page has
    // stood still for a moment, and leave it alone if the visitor moves it.
    let last = window.scrollY;
    let still = 0;
    let tries = 0;
    const stop = () => {
      window.clearInterval(id);
      for (const type of ["wheel", "touchstart", "keydown"]) window.removeEventListener(type, stop);
    };
    const id = window.setInterval(() => {
      still = window.scrollY === last ? still + 1 : 0;
      last = window.scrollY;
      if (still < 3 && ++tries < 40) return;
      stop();
      if (still >= 3) bring.current(wanted - 1, "instant");
    }, 100);
    for (const type of ["wheel", "touchstart", "keydown"]) window.addEventListener(type, stop, { passive: true });
    return stop;
  }, [total, guide.boneless, bonesView.param]);

  // The stage: three.js and the model are loaded here, never on the server.
  useEffect(() => {
    let cancelled = false;
    let instance: Stage | null = null;
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => setScheme((n) => n + 1);
    dark.addEventListener("change", onScheme);
    loadPlate(guide)
      .then((createStage) => {
        if (cancelled || !host.current || !canvas.current) return;
        const css = getComputedStyle(host.current);
        instance = createStage(canvas.current, host.current, {
          palette: {
            paper: css.getPropertyValue("--plate").trim() || "#fffdf8",
            accent: css.getPropertyValue("--accent").trim() || "#c6462b",
            dark: dark.matches,
          },
          notes: guide.steps.map((s) => s.notes),
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onNotes: place,
        });
        stage.current = instance;
        instance.setStep(current.current.step, true);
        instance.setXray(current.current.bones);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("unsupported");
      });
    return () => {
      cancelled = true;
      dark.removeEventListener("change", onScheme);
      instance?.dispose();
      stage.current = null;
    };
  }, [guide, place, scheme]);

  // Two effects, so that showing the bones does not play the step again.
  useEffect(() => {
    current.current = { ...current.current, step, notes: guide.steps[step].notes };
    stage.current?.setStep(step);
  }, [step, guide]);

  useEffect(() => {
    current.current = { ...current.current, bones };
    stage.current?.setXray(bones);
  }, [bones]);

  useEffect(() => {
    // Not before the step asked for in the address has been shown: the address would lose it.
    if (arrival.current !== null && arrival.current !== step) return;
    arrival.current = null;
    const url = new URL(window.location.href);
    if (step > 0) url.searchParams.set("etape", String(step + 1));
    else url.searchParams.delete("etape");
    if (bones) url.searchParams.set(bonesView.param, "1");
    else url.searchParams.delete(bonesView.param);
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }, [step, bones, bonesView.param]);

  // The notes are rendered by React: once they exist, ask the stage where they go.
  useEffect(() => {
    stage.current?.refresh();
  }, [status, step]);

  const go = (index: number) => setStep(clamp(index, 0, total - 1));

  // Stepping from the plate brings the text of that step beside it (below it on a phone),
  // without ever pushing the plate itself out of view.
  const reveal = (i: number, behavior?: ScrollBehavior) => {
    const item = document.getElementById(`etape-${i + 1}`);
    const sticky = plate.current;
    if (!item || !sticky || !section.current) return;
    const beside = window.matchMedia("(min-width: 1024px)").matches;
    const y = window.scrollY;
    const at = y + item.getBoundingClientRect().top;
    let top = parseFloat(getComputedStyle(sticky).top) || 0;
    let wanted = at - top;
    if (!beside) {
      // On a phone the plate sits under the site header, which hides when the page
      // goes down and comes back when it goes up: aim for where the plate will be.
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 60;
      const under = (t: number) => at - (t + sticky.offsetHeight + 4);
      top = 8;
      wanted = under(top);
      if (wanted < y || wanted < 360) {
        top = header + 4;
        wanted = under(top);
      }
    }
    const last = y + section.current.getBoundingClientRect().bottom - sticky.offsetHeight - top;
    window.scrollTo({
      top: Math.max(0, Math.min(wanted, last)),
      behavior: behavior ?? (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"),
    });
  };
  // The effect that reads the address bar runs once: it calls the latest `reveal`.
  useEffect(() => {
    bring.current = reveal;
  });
  const turn = (index: number) => {
    const i = clamp(index, 0, total - 1);
    go(i);
    reveal(i);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") turn(step + 1);
    if (e.key === "ArrowLeft") turn(step - 1);
  };

  const active = guide.steps[step];
  const tool =
    "grid size-10 place-items-center rounded-[11px] border-[1.5px] border-line-strong text-fg transition-colors hover:border-fg disabled:opacity-30";

  return (
    <section
      ref={section}
      aria-labelledby="geste-title"
      onKeyDown={onKeyDown}
      className="container-page gap-x-16 lg:grid lg:grid-cols-12 lg:items-start"
    >
      {/* ------------------------------------------------------------------ */}
      {/* The plate: it stays in view while the steps scroll                  */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={plate}
        className="sticky top-[calc(var(--header-h)+0.25rem)] z-10 transition-[top] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:top-[calc(var(--header-h)+1.25rem)] lg:col-span-7 max-lg:[[data-header-hidden]_&]:top-2"
        data-print="hide"
      >
        {/* Paper in the light theme, an elevated dark surface in the dark one. */}
        <figure className="overflow-hidden rounded-[var(--radius-card)] bg-(--plate) text-fg shadow-[var(--shadow-card)] ring-1 ring-line [--plate:var(--paper-card)] dark:[--plate:var(--bg-elevated)]">
          <figcaption className="flex items-center justify-between gap-3 px-4 pt-3 pb-2">
            <p className="min-w-0 truncate text-eyebrow text-fg-3">
              <span className="max-sm:hidden">Planche n°&nbsp;{number} · </span>
              {guide.species.name}{" "}
              <span className="serif-accent text-[1.05em] tracking-normal normal-case max-xs:hidden">
                {guide.species.latin}
              </span>
            </p>
            <div className="flex shrink-0 items-center gap-1.5">
              {!guide.boneless && (
                <button
                  type="button"
                  aria-pressed={bones}
                  onClick={() => setBones((v) => !v)}
                  className={clsx(
                    "h-10 rounded-[11px] border-[1.5px] px-3 text-[0.875rem] font-semibold transition-colors",
                    bones ? "border-fg bg-fg text-bg" : "border-line-strong text-fg hover:border-fg",
                  )}
                >
                  {bonesView.label}
                </button>
              )}
              <button
                type="button"
                onClick={() => stage.current?.replay()}
                aria-label="Rejouer le geste"
                className={tool}
              >
                <Play size={16} />
              </button>
              <button
                type="button"
                onClick={() => stage.current?.recenter()}
                aria-label="Recentrer la planche"
                className={tool}
              >
                <Reset size={16} />
              </button>
            </div>
          </figcaption>

          <div ref={host} className="group/plate relative aspect-[5/4] select-none sm:aspect-[4/3]">
            <canvas
              ref={canvas}
              role="img"
              aria-label={`Planche en trois dimensions, étape ${step + 1} : ${active.title}`}
              className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing"
            />
            {status === "ready" && (
              <>
                <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible text-ink">
                  {active.notes.map((n) => (
                    <g key={`${step}-${n.id}`} className={clsx(n.after && AFTER)}>
                      <g className="intro-fade" style={{ "--d": "700ms" } as CSSProperties}>
                        <path
                          ref={register(n.id, "halo")}
                          fill="none"
                          stroke="var(--plate)"
                          strokeOpacity="0.75"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                        <path
                          ref={register(n.id, "path")}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                        <circle
                          ref={register(n.id, "dot")}
                          r="3.6"
                          fill="currentColor"
                          stroke="var(--plate)"
                          strokeWidth="1.6"
                          paintOrder="stroke"
                        />
                      </g>
                    </g>
                  ))}
                </svg>
                {active.notes.map((n) => (
                  <div
                    key={`${step}-${n.id}`}
                    ref={register(n.id, "box")}
                    aria-hidden
                    className={clsx(
                      "pointer-events-none absolute top-0 left-0 w-max max-w-[46%] will-change-transform",
                      n.after && AFTER,
                    )}
                  >
                    <p
                      className="intro-fade hand text-[clamp(1.05rem,2.6vw,1.45rem)] text-ink [text-shadow:0_0_4px_var(--plate),0_0_4px_var(--plate),0_0_2px_var(--plate)]"
                      style={{ "--d": "700ms" } as CSSProperties}
                    >
                      {fr(n.text)}
                    </p>
                  </div>
                ))}
              </>
            )}
            {status !== "ready" && (
              <p className="absolute inset-0 grid place-items-center px-8 text-center hand text-[1.6rem] text-fg-3">
                {status === "loading"
                  ? "on affûte le couteau…"
                  : "La planche en 3D ne peut pas s’afficher sur cet appareil. Les étapes, elles, sont complètes."}
              </p>
            )}
            <p className="pointer-events-none absolute bottom-2 left-4 hidden font-mono text-[0.6875rem] text-fg-3 [text-shadow:0_0_3px_var(--plate),0_0_3px_var(--plate),0_0_2px_var(--plate)] sm:block">
              glissez pour tourner · pincez pour zoomer
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-line px-3 py-3">
            <button
              type="button"
              onClick={() => turn(step - 1)}
              disabled={step === 0}
              aria-label="Étape précédente"
              className={clsx(tool, "size-11")}
            >
              <ArrowLeft size={18} />
            </button>
            <p aria-live="polite" className="min-w-0 text-center">
              <span className="block font-mono text-[0.75rem] tracking-wider text-fg-3 uppercase">
                Étape {step + 1} sur {total}
              </span>
              <span className="block truncate text-[1rem] font-semibold">{active.title}</span>
            </p>
            <button
              type="button"
              onClick={() => turn(step + 1)}
              disabled={step === total - 1}
              className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-fg px-4 text-[0.9375rem] font-semibold text-bg shadow-[3px_3px_0_var(--accent)] transition-[transform,opacity] active:translate-x-[2px] active:translate-y-[2px] disabled:opacity-30"
            >
              <span className="sr-only sm:not-sr-only">Suivant</span> <ArrowRight size={18} />
            </button>
          </div>
        </figure>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* The steps, complete without the plate                               */}
      {/* ------------------------------------------------------------------ */}
      <div className="mt-10 lg:col-span-5 lg:mt-0">
        <div className="flex items-end justify-between gap-4">
          <h2 id="geste-title" className="text-headline">
            Le geste
          </h2>
          <p className="font-mono text-[0.8125rem] text-fg-3">{total} étapes</p>
        </div>
        <ol className="mt-4">
          {guide.steps.map((s, i) => {
            const on = i === step;
            return (
              <li
                key={s.title}
                id={`etape-${i + 1}`}
                aria-current={on ? "step" : undefined}
                className="grid scroll-mt-[calc(var(--header-h)+1rem)] grid-cols-[3.25rem_1fr] gap-3 border-b border-line py-8 md:grid-cols-[4.5rem_1fr] md:gap-5"
              >
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Montrer l’étape ${i + 1} sur la planche`}
                  className={clsx(
                    "relative w-fit self-start justify-self-start serif-accent text-[clamp(2.5rem,4.5vw,3.5rem)] leading-[0.85] transition-colors duration-300",
                    on ? "text-ink" : "text-fg-3",
                  )}
                >
                  {i + 1}.{/* The circle is as wide as the number is tall, and centred on it. */}
                  <svg
                    aria-hidden
                    viewBox="0 0 100 100"
                    className="pointer-events-none absolute top-1/2 left-1/2 size-[1.5em] -translate-x-1/2 -translate-y-1/2 text-accent"
                  >
                    <m.path
                      d="M52 6 C 22 4, 6 26, 8 52 C 10 80, 34 96, 58 92 C 84 88, 96 66, 92 42 C 88 18, 66 6, 40 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={false}
                      animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </button>
                <div className={clsx("min-w-0 transition-opacity duration-500", !on && "opacity-60")}>
                  <h3 className="text-[1.25rem] leading-tight font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-2 text-body text-fg-2">{fr(s.text)}</p>
                  {s.tip && (
                    <p className="mt-4 border-l-2 border-accent pl-4 text-[1rem] leading-relaxed text-fg-2">
                      <span className="mr-1.5 hand text-[1.35rem] text-ink">psst.</span>
                      {fr(s.tip)}
                    </p>
                  )}
                  {!on && (
                    <button
                      type="button"
                      onClick={() => go(i)}
                      data-print="hide"
                      className="mt-4 h-10 text-[0.9375rem] font-semibold underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                    >
                      Voir ce geste sur la planche
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
