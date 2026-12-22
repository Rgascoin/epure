"use client";

import clsx from "clsx";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { loadFilm } from "@/lib/film/films";
import { clamp, smooth, span } from "@/lib/film/math";
import type { FilmStage } from "@/lib/film/stage";
import type { Timeline } from "@/lib/film/timeline";
import type { FilmChapter } from "@/lib/film/types";
import { fr } from "@/lib/format";
import { Pause, Play, Reset } from "../icons";

export interface FilmStep {
  title: string;
  number: number;
  minutes?: number;
}

interface Props {
  slug: string;
  /** The steps of the recipe: the film takes their numbers and their timers from here. */
  steps: FilmStep[];
  /** Export mode: the picture alone, driven from outside by `window.__film`. */
  studio?: boolean;
}

declare global {
  interface Window {
    __film?: {
      duration: number;
      seek: (t: number) => void;
      chapters: Array<{ id: string; start: number; end: number }>;
    };
  }
}

/** How visible something is, between `from` and `to`, with a short fade at both ends. */
const shown = (t: number, from: number, to: number, fade = 0.35) =>
  smooth(span(t, from, from + fade)) * (1 - smooth(span(t, to - fade, to)));

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Phones get a lighter picture; `?rendu=leger` asks for it anywhere. */
const isLight = (studio: boolean) =>
  new URLSearchParams(window.location.search).get("rendu") === "leger" ||
  (!studio && window.matchMedia("(pointer: coarse)").matches);

type Register = (id: string) => (node: HTMLElement | SVGElement | null) => void;

/** The words of a chapter. React writes them once; `paint` then moves and shows them. */
const Words = memo(function Words({
  c,
  i,
  step,
  register,
}: {
  c: FilmChapter;
  i: number;
  step?: FilmStep;
  register: Register;
}) {
  const title = c.step ?? c.title ?? "";
  const cover = i === 0;
  return (
    <div>
      <div
        ref={register(`card-${i}`)}
        style={{ visibility: "hidden" }}
        className={clsx(
          "absolute text-[length:calc(var(--u)*2.9)] will-change-transform",
          cover
            ? "inset-x-0 top-[5.5%] text-center tall:top-[9%]"
            : "bottom-[6%] left-[3.5%] flex max-w-[47%] items-center gap-[0.9em] rounded-[0.7em] bg-[#fffdf8] py-[0.85em] pr-[1.4em] pl-[0.9em] text-[#1b1712] shadow-[0_0.5em_1.6em_-0.6em_rgb(27_23_18/0.5)] tall:inset-x-[5%] tall:top-[8%] tall:bottom-auto tall:max-w-none",
        )}
      >
        {step && (
          <p className="relative shrink-0 serif-accent text-[2.7em] leading-none">
            <span className="inline-block w-[1.25em] text-center">{step.number}</span>
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              className="absolute top-1/2 left-1/2 size-[1.5em] -translate-1/2 text-[#c6462b]"
            >
              <path
                ref={register(`ring-${i}`)}
                d="M52 6 C 22 4, 6 26, 8 52 C 10 80, 34 96, 58 92 C 84 88, 96 66, 92 42 C 88 18, 66 6, 40 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
              />
            </svg>
          </p>
        )}
        <div>
          <p
            className={clsx(
              "font-display leading-[1.02] font-medium tracking-[-0.02em]",
              cover ? "text-[2.7em]" : "text-[1.6em]",
            )}
          >
            {fr(title)}
          </p>
          <p
            className={clsx("mt-[0.4em] leading-[1.35] font-medium text-balance opacity-80", cover && "text-[1.08em]")}
          >
            {fr(c.line)}
          </p>
        </div>
      </div>
      {c.clock && step?.minutes && (
        <div
          ref={register(`clock-${i}`)}
          style={{ visibility: "hidden" }}
          className="absolute top-[6%] right-[4%] grid size-[calc(var(--u)*17)] place-items-center rounded-full bg-[#fffdf8] text-[#1b1712] shadow-[0_0.5em_1.6em_-0.5em_rgb(27_23_18/0.45)] tall:top-auto tall:right-[7%] tall:bottom-[13%]"
        >
          <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90">
            <circle cx="50" cy="50" r="43" fill="none" stroke="#1b1712" strokeOpacity="0.12" strokeWidth="5" />
            <circle
              ref={register(`arc-${i}`)}
              cx="50"
              cy="50"
              r="43"
              fill="none"
              stroke="#c6462b"
              strokeWidth="5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
            />
          </svg>
          <p className="text-center text-[length:calc(var(--u)*6.4)] leading-[0.9] font-medium">
            <span ref={register(`count-${i}`)} data-minutes={step.minutes} className="font-display tabular-nums">
              0
            </span>
            <span className="mt-[0.15em] block font-mono text-[0.36em] tracking-wide">min</span>
          </p>
        </div>
      )}
      {c.sign && (
        <p
          ref={register(`sign-${i}`)}
          style={{ visibility: "hidden" }}
          className="absolute right-[4%] bottom-[8%] flex max-w-[44%] items-center gap-[0.45em] rounded-[0.35em] bg-[#fffdf8] px-[0.7em] py-[0.32em] hand text-[length:calc(var(--u)*4.7)] leading-[1.05] text-[#1b1712] shadow-[0_0.4em_1.2em_-0.5em_rgb(27_23_18/0.5)] tall:right-auto tall:bottom-[5%] tall:left-[7%] tall:max-w-[86%]"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-[0.95em] shrink-0 text-[#c6462b]">
            <path
              ref={register(`tick-${i}`)}
              d="M4 13 L10 19 L21 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
            />
          </svg>
          {fr(c.sign.text)}
        </p>
      )}
      {(c.notes ?? []).map((n) => (
        <p
          key={n.id}
          ref={register(`note-${i}-${n.id}`)}
          style={{ visibility: "hidden" }}
          className="absolute top-0 left-0 w-max hand text-[length:calc(var(--u)*4.7)] leading-none"
        >
          {fr(n.text)}
        </p>
      ))}
    </div>
  );
});

/**
 * The film of a recipe. The 3D stage paints the picture; the words stay HTML,
 * crisp and accessible. Both are drawn from the same instant `t`, with no CSS
 * transition: what is on screen depends on `t` alone, so a frame exported for a
 * video is the frame a visitor sees.
 */
export function RecipeFilm({ slug, steps, studio = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<FilmStage | null>(null);
  const now = useRef(0);
  const parts = useRef(new Map<string, HTMLElement | SVGElement>());
  const [line, setLine] = useState<Timeline | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "unsupported">("loading");
  const [playing, setPlaying] = useState(false);
  const [chapter, setChapter] = useState(0);
  const bySteps = useMemo(() => new Map(steps.map((s) => [s.title, s])), [steps]);

  const ref = useCallback<Register>(
    (id) => (node) => {
      if (node) parts.current.set(id, node);
      else parts.current.delete(id);
    },
    [],
  );

  const paint = useCallback((t: number) => {
    const s = stage.current;
    const el = host.current;
    if (!s || !el) return;
    now.current = t;
    const { chapters, duration } = s.timeline;
    const index = s.timeline.at(t).chapter;
    const current = chapters[index];
    const local = t - current.start;
    const notes = (current.notes ?? []).filter((n) => local > n.from && local < n.to);
    const { spots, night } = s.draw(
      t,
      notes.map((n) => n.id),
    );
    el.style.setProperty("--night", night.toFixed(3));

    chapters.forEach((c, i) => {
      const card = parts.current.get(`card-${i}`);
      if (!card) return;
      const u = t - c.start;
      const first = i === 0;
      const k = i === index ? shown(u, first ? 0.5 : 0.25, c.duration - (first ? 0.1 : 0.05), 0.4) : 0;
      // The ending keeps its words until the last picture.
      const stay = i === chapters.length - 1 && i === index ? smooth(span(u, 0.25, 0.65)) : k;
      card.style.visibility = stay > 0.002 ? "visible" : "hidden";
      card.style.opacity = String(stay);
      card.style.transform = `translateY(${((1 - smooth(span(u, first ? 0.5 : 0.25, first ? 1.2 : 0.9))) * 0.9).toFixed(3)}em)`;
      const ring = parts.current.get(`ring-${i}`);
      if (ring) ring.style.strokeDashoffset = String(1 - smooth(span(u, 0.4, 1.1)));

      if (c.clock) {
        const clock = parts.current.get(`clock-${i}`);
        const count = parts.current.get(`count-${i}`);
        const arc = parts.current.get(`arc-${i}`);
        const run = span(u, c.clock.from, c.clock.to);
        const on = i === index ? shown(u, c.clock.from - 0.4, Math.min(c.duration, c.clock.to + 1.2)) : 0;
        if (clock) {
          clock.style.visibility = on > 0.002 ? "visible" : "hidden";
          clock.style.opacity = String(on);
          clock.style.transform = `scale(${0.9 + 0.1 * on})`;
        }
        if (arc) arc.style.strokeDashoffset = String(1 - run);
        if (count) count.textContent = String(Math.round(run * Number(count.dataset.minutes)));
      }
      if (c.sign) {
        const sign = parts.current.get(`sign-${i}`);
        const on = i === index ? shown(u, c.sign.at, c.duration - 0.05) : 0;
        if (sign) {
          sign.style.visibility = on > 0.002 ? "visible" : "hidden";
          sign.style.opacity = String(on);
          sign.style.transform = `translateY(${((1 - on) * 0.5).toFixed(3)}em) rotate(-1.6deg)`;
        }
        const tick = parts.current.get(`tick-${i}`);
        if (tick) tick.style.strokeDashoffset = String(1 - smooth(span(u, c.sign.at + 0.2, c.sign.at + 0.65)));
      }
      for (const n of c.notes ?? []) {
        const box = parts.current.get(`note-${i}-${n.id}`);
        const path = parts.current.get(`path-${i}-${n.id}`);
        const spot = i === index ? spots.find((p) => p.id === n.id) : undefined;
        const on = spot ? shown(u, n.from, n.to) : 0;
        for (const e of [box, path]) if (e) e.style.visibility = on > 0.002 ? "visible" : "hidden";
        if (!spot || !box || !path) continue;
        const [w, h] = [el.clientWidth, el.clientHeight];
        const m = Math.min(w, h);
        const [dx, dy] = (h > w && n.tall) || [n.dx, n.dy];
        const [bw, bh] = [box.clientWidth, box.clientHeight];
        const left = clamp(spot.x + dx * m - bw / 2, m * 0.03, w - bw - m * 0.03);
        const top = clamp(spot.y + dy * m - bh / 2, m * 0.03, h - bh - m * 0.03);
        box.style.opacity = path.style.opacity = String(on);
        box.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
        const above = dy < 0;
        const aside = Math.abs(dx) > Math.abs(dy) * 1.2;
        const ex = aside
          ? dx < 0
            ? left + bw + m * 0.01
            : left - m * 0.01
          : clamp(spot.x, left + bw * 0.2, left + bw * 0.8);
        const ey = aside ? top + bh / 2 : above ? top + bh : top;
        const [cx, cy] = [(ex + spot.x) / 2 + (spot.y - ey) * 0.18, (ey + spot.y) / 2 - (spot.x - ex) * 0.18];
        // The arrow is drawn from the words to the thing.
        const tip = Math.atan2(spot.y - cy, spot.x - cx);
        const wing = (a: number) =>
          `${(spot.x - Math.cos(tip + a) * m * 0.018).toFixed(1)} ${(spot.y - Math.sin(tip + a) * m * 0.018).toFixed(1)}`;
        path.setAttribute(
          "d",
          `M${ex.toFixed(1)} ${ey.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${spot.x.toFixed(1)} ${spot.y.toFixed(1)} M${wing(0.5)} L${spot.x.toFixed(1)} ${spot.y.toFixed(1)} L${wing(-0.5)}`,
        );
      }
      const bar = parts.current.get(`bar-${i}`);
      if (bar) bar.style.transform = `scaleX(${span(t, c.start, c.end)})`;
    });
    const clock = parts.current.get("time");
    if (clock) clock.textContent = `${time(t)} / ${time(duration)}`;
    setChapter(index);
  }, []);

  /* three.js and the film are fetched here, in the browser only. */
  useEffect(() => {
    let cancelled = false;
    let made: FilmStage | null = null;
    Promise.all([loadFilm(slug), import("@/lib/film/stage"), document.fonts.ready])
      .then(([film, { FilmStage: Stage }]) => {
        if (cancelled || !canvas.current) return;
        made = new Stage(canvas.current, film, isLight(studio) ? "light" : "full");
        stage.current = made;
        setLine(made.timeline);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("unsupported");
      });
    return () => {
      cancelled = true;
      made?.dispose();
      stage.current = null;
    };
  }, [slug, studio]);

  /* Runs once the words are in the page: only then can they be placed. */
  useEffect(() => {
    const el = host.current;
    if (!line || !el) return;
    const ratio = studio ? window.devicePixelRatio : Math.min(window.devicePixelRatio, isLight(studio) ? 1.5 : 2);
    const from = Number(new URLSearchParams(window.location.search).get("t"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    now.current = from > 0 ? Math.min(from, line.duration) : still && !studio ? 4 : 0;
    const fit = () => {
      stage.current?.resize(el.clientWidth, el.clientHeight, ratio);
      el.style.setProperty("--u", `${Math.min(el.clientWidth, el.clientHeight) / 100}px`);
      paint(now.current);
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    let start = 0;
    if (studio) window.__film = { duration: line.duration, chapters: line.chapters, seek: paint };
    else if (now.current === 0) start = requestAnimationFrame(() => setPlaying(true));
    return () => {
      cancelAnimationFrame(start);
      watch.disconnect();
      delete window.__film;
    };
  }, [line, studio, paint]);

  /* The chapter being shown stays in view in the list, without moving the page. */
  useEffect(() => {
    const chip = parts.current.get(`chip-${chapter}`);
    const list = chip?.parentElement;
    if (chip instanceof HTMLElement && list)
      list.scrollTo({ left: chip.offsetLeft - list.clientWidth / 2 + chip.offsetWidth / 2 });
  }, [chapter, line]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (at: number) => {
      const s = stage.current;
      if (!s) return;
      // A slow frame slows the film down instead of making it jump.
      const t = now.current + Math.min(0.1, (at - last) / 1000);
      last = at;
      s.orbit.azimuth *= 0.9;
      s.orbit.elevation *= 0.9;
      paint(Math.min(t, s.timeline.duration));
      const next = s.timeline.at(t).scene + 1;
      if (next < s.timeline.scenes.length && s.timeline.scenes[next].start - t < 2.5) s.prepare(next);
      if (t >= s.timeline.duration) setPlaying(false);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, paint]);

  const seek = (t: number) => paint(clamp(t, 0, line?.duration ?? 0));
  const toggle = () => {
    if (!playing && line && now.current >= line.duration - 0.05) seek(0);
    setPlaying((v) => !v);
  };
  const keys = (e: KeyboardEvent) => {
    if (!line) return;
    const step = (n: number) => seek(line.chapters[clamp(chapter + n, 0, line.chapters.length - 1)].start + 0.001);
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(now.current - line.chapters[chapter].start > 1.2 ? 0 : -1);
    else if (e.key === " " && e.target === e.currentTarget) toggle();
    else return;
    e.preventDefault();
  };
  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    if (!line || (e.type === "pointermove" && !e.buttons)) return;
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    const box = e.currentTarget.getBoundingClientRect();
    setPlaying(false);
    seek(((e.clientX - box.left) / box.width) * line.duration);
  };
  const orbit = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = stage.current;
    if (!s || studio || playing || !e.buttons) return;
    s.orbit.azimuth = clamp(s.orbit.azimuth - e.movementX * 0.006, -1.2, 1.2);
    s.orbit.elevation = clamp(s.orbit.elevation + e.movementY * 0.004, -0.5, 0.6);
    paint(now.current);
  };

  const active = line?.chapters[chapter];
  const button =
    "grid size-11 shrink-0 place-items-center rounded-[12px] border-[1.5px] border-line-strong transition-colors hover:border-fg";

  return (
    <figure
      className={clsx(
        studio
          ? "fixed inset-0 z-[999]"
          : "overflow-hidden rounded-[var(--radius-card)] bg-elevated shadow-[var(--shadow-card)] ring-1 ring-line",
      )}
    >
      <div
        ref={host}
        data-film
        className={clsx(
          "relative overflow-hidden [color:color-mix(in_srgb,#fbf3e4_calc(var(--night,0)*100%),#1b1712)] select-none",
          studio ? "size-full" : "aspect-[4/5] sm:aspect-video",
        )}
      >
        <canvas
          ref={canvas}
          role="img"
          aria-label={
            active
              ? `Film en trois dimensions : ${active.step ?? active.title}. ${active.line}`
              : "Film en trois dimensions"
          }
          onPointerMove={orbit}
          className={clsx("absolute inset-0 size-full touch-pan-y", !studio && !playing && "cursor-grab")}
        />
        {line && (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <svg className="absolute inset-0 size-full">
              {line.chapters.flatMap((c, i) =>
                (c.notes ?? []).map((n) => (
                  <path
                    key={`${i}-${n.id}`}
                    ref={ref(`path-${i}-${n.id}`)}
                    style={{ visibility: "hidden", strokeWidth: "calc(var(--u) * 0.32)" }}
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )),
              )}
            </svg>
            {line.chapters.map((c, i) => (
              <Words key={c.id} c={c} i={i} step={c.step ? bySteps.get(c.step) : undefined} register={ref} />
            ))}
          </div>
        )}
        {status !== "ready" && (
          <p className="absolute inset-0 grid place-items-center bg-[#ecdcc2] px-8 text-center hand text-[1.6rem] text-[#1b1712]">
            {status === "unsupported" ? "Le film en 3D ne peut pas s’afficher sur cet appareil." : "on met la table…"}
          </p>
        )}
      </div>

      {!studio && line && (
        <figcaption className="px-3 py-3 sm:px-4" onKeyDown={keys}>
          <div
            ref={ref("slider")}
            role="slider"
            tabIndex={0}
            aria-label="Avancement du film"
            aria-valuemin={0}
            aria-valuenow={Math.round(active?.start ?? 0)}
            aria-valuemax={Math.round(line.duration)}
            aria-valuetext={active?.step ?? active?.title}
            onPointerDown={scrub}
            onPointerMove={scrub}
            className="flex h-8 cursor-pointer touch-none items-center gap-[3px]"
          >
            {line.chapters.map((c, i) => (
              <span
                key={c.id}
                style={{ flexGrow: c.duration }}
                className="h-1.5 basis-0 overflow-hidden rounded-full bg-fill-strong"
              >
                <span
                  ref={ref(`bar-${i}`)}
                  style={{ transform: "scaleX(0)" }}
                  className="block h-full origin-left rounded-full bg-accent"
                />
              </span>
            ))}
          </div>
          <div className="mt-1 flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Mettre en pause" : "Lire le film"}
              className={button}
            >
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button type="button" onClick={() => seek(0)} aria-label="Revenir au début" className={button}>
              <Reset size={17} />
            </button>
            <p className="min-w-0 flex-1 truncate text-[0.9375rem] font-semibold">{active?.step ?? active?.title}</p>
            <p ref={ref("time")} className="shrink-0 font-mono text-[0.75rem] text-fg-3 tabular-nums" />
          </div>
        </figcaption>
      )}
      {!studio && line && (
        <ol className="relative flex gap-2 overflow-x-auto border-t border-line px-3 py-3 sm:px-4">
          {line.chapters.map((c, i) => (
            <li key={c.id} ref={ref(`chip-${i}`)} className="shrink-0">
              <button
                type="button"
                aria-current={i === chapter ? "step" : undefined}
                onClick={() => {
                  seek(c.start + 0.001);
                  setPlaying(true);
                }}
                className={clsx(
                  "h-10 rounded-[11px] border-[1.5px] px-3 text-[0.875rem] font-medium whitespace-nowrap transition-colors",
                  i === chapter ? "border-fg bg-fg text-bg" : "border-line-strong hover:border-fg",
                )}
              >
                {c.step ? `${bySteps.get(c.step)?.number}. ${c.step}` : c.id === "ouverture" ? "Ouverture" : c.title}
              </button>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}
