"use client";

import clsx from "clsx";
import { memo, useCallback, useRef } from "react";
import { clamp, smooth, span } from "@/lib/film/math";
import type { FilmChapter } from "@/lib/film/types";
import { fr } from "@/lib/format";

/**
 * The words of a film: title card, clock, handwritten notes, « c’est prêt ».
 * They are HTML over a picture, whether it is painted live or read from a
 * video. `place(t)` sets them for an instant, with no CSS transition: what is
 * on screen depends on `t` alone.
 */

/** From three hours on, the clock counts in hours: « 48 h » reads better than « 2880 min ». */
const LONG = 180;
const clockTotal = (minutes: number) => (minutes < LONG ? minutes : Math.round(minutes / 60));

export interface FilmStep {
  title: string;
  number: number;
  minutes?: number;
}

export type PlacedChapter = FilmChapter & { start: number; end: number };

export interface Spot {
  id: string;
  /** In pixels of the frame. */
  x: number;
  y: number;
}

/** How visible something is, between `from` and `to`, with a short fade at both ends. */
const shown = (t: number, from: number, to: number, fade = 0.35) =>
  smooth(span(t, from, from + fade)) * (1 - smooth(span(t, to - fade, to)));

type Part = HTMLElement | SVGElement;
type Register = (id: string) => (node: Part | null) => void;

export function useFilmWords(host: React.RefObject<HTMLElement | null>, chapters: PlacedChapter[]) {
  const parts = useRef(new Map<string, Part>());
  const register = useCallback<Register>(
    (id) => (node) => {
      if (node) parts.current.set(id, node);
      else parts.current.delete(id);
    },
    [],
  );
  const get = useCallback((id: string) => parts.current.get(id), []);

  const place = useCallback(
    (t: number, spots: Spot[], night: number) => {
      const el = host.current;
      if (!el) return;
      const get = (id: string) => parts.current.get(id);
      const show = (e: Part | undefined, on: number, transform?: string) => {
        if (!e) return;
        e.style.visibility = on > 0.002 ? "visible" : "hidden";
        e.style.opacity = String(on);
        if (transform !== undefined) e.style.transform = transform;
      };
      const [w, h] = [el.clientWidth, el.clientHeight];
      const m = Math.min(w, h);
      el.style.setProperty("--night", night.toFixed(3));
      const index = Math.max(
        0,
        chapters.findIndex((c, i) => t < c.end || i === chapters.length - 1),
      );
      chapters.forEach((c, i) => {
        const here = i === index;
        const u = t - c.start;
        const first = i === 0;
        // The ending keeps its words until the last picture.
        const card = !here
          ? 0
          : i === chapters.length - 1
            ? smooth(span(u, 0.25, 0.65))
            : shown(u, first ? 0.5 : 0.25, c.duration - (first ? 0.1 : 0.05), 0.4);
        const rise = (1 - smooth(span(u, first ? 0.5 : 0.25, first ? 1.2 : 0.9))) * 0.9;
        show(get(`card-${i}`), card, `translateY(${rise.toFixed(3)}em)`);
        const ring = get(`ring-${i}`);
        if (ring) ring.style.strokeDashoffset = String(1 - smooth(span(u, 0.4, 1.1)));

        if (c.clock) {
          const run = span(u, c.clock.from, c.clock.to);
          const on = here ? shown(u, c.clock.from - 0.4, Math.min(c.duration, c.clock.to + 1.2)) : 0;
          show(get(`clock-${i}`), on, `scale(${0.9 + 0.1 * on})`);
          const arc = get(`arc-${i}`);
          if (arc) arc.style.strokeDashoffset = String(1 - run);
          const count = get(`count-${i}`);
          if (count) count.textContent = String(Math.round(run * Number(count.dataset.total)));
        }
        if (c.sign) {
          const on = here ? shown(u, c.sign.at, c.duration - 0.05) : 0;
          show(get(`sign-${i}`), on, `translateY(${((1 - on) * 0.5).toFixed(3)}em) rotate(-1.6deg)`);
          const tick = get(`tick-${i}`);
          if (tick) tick.style.strokeDashoffset = String(1 - smooth(span(u, c.sign.at + 0.2, c.sign.at + 0.65)));
        }
        for (const n of c.notes ?? []) {
          const box = get(`note-${i}-${n.id}`);
          const path = get(`path-${i}-${n.id}`);
          const spot = here ? spots.find((p) => p.id === n.id) : undefined;
          const on = spot ? shown(u, n.from, n.to) : 0;
          show(box, on);
          show(path, on);
          if (!spot || !(box instanceof HTMLElement) || !path) continue;
          const [dx, dy] = (h >= w && n.tall) || [n.dx, n.dy];
          const [bw, bh] = [box.clientWidth, box.clientHeight];
          const left = clamp(spot.x + dx * m - bw / 2, m * 0.03, w - bw - m * 0.03);
          const top = clamp(spot.y + dy * m - bh / 2, m * 0.03, h - bh - m * 0.03);
          box.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
          const aside = Math.abs(dx) > Math.abs(dy) * 1.2;
          const ex = aside
            ? dx < 0
              ? left + bw + m * 0.01
              : left - m * 0.01
            : clamp(spot.x, left + bw * 0.2, left + bw * 0.8);
          const ey = aside ? top + bh / 2 : dy < 0 ? top + bh : top;
          const [cx, cy] = [(ex + spot.x) / 2 + (spot.y - ey) * 0.18, (ey + spot.y) / 2 - (spot.x - ex) * 0.18];
          // The arrow is drawn from the words to the thing.
          const tip = Math.atan2(spot.y - cy, spot.x - cx);
          const f = (n: number) => n.toFixed(1);
          const wing = (a: number) =>
            `${f(spot.x - Math.cos(tip + a) * m * 0.018)} ${f(spot.y - Math.sin(tip + a) * m * 0.018)}`;
          path.setAttribute(
            "d",
            `M${f(ex)} ${f(ey)} Q${f(cx)} ${f(cy)} ${f(spot.x)} ${f(spot.y)} M${wing(0.5)} L${f(spot.x)} ${f(spot.y)} L${wing(-0.5)}`,
          );
        }
        const bar = get(`bar-${i}`);
        if (bar) bar.style.transform = `scaleX(${span(t, c.start, c.end)})`;
      });
      return index;
    },
    [chapters, host],
  );
  return { register, place, get };
}

/** All the words of a film, hidden until `place` shows them. `cards`: with the title of each chapter. */
export const FilmWords = memo(function FilmWords({
  chapters,
  steps,
  register,
  cards = true,
  only,
}: {
  chapters: PlacedChapter[];
  steps: FilmStep[];
  register: Register;
  cards?: boolean;
  /** One chapter only (the clip of a step). */
  only?: number;
}) {
  const list = chapters.map((c, i) => ({ c, i })).filter(({ i }) => only === undefined || i === only);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <svg className="absolute inset-0 size-full">
        {list.flatMap(({ c, i }) =>
          (c.notes ?? []).map((n) => (
            <path
              key={`${i}-${n.id}`}
              ref={register(`path-${i}-${n.id}`)}
              style={{ visibility: "hidden", strokeWidth: "calc(var(--u) * 0.32)" }}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )),
        )}
      </svg>
      {list.map(({ c, i }) => (
        <ChapterWords
          key={i}
          c={c}
          i={i}
          step={c.step ? steps.find((s) => s.title === c.step) : undefined}
          register={register}
          card={cards}
        />
      ))}
    </div>
  );
});

function ChapterWords({
  c,
  i,
  step,
  register,
  card,
}: {
  c: PlacedChapter;
  i: number;
  step?: FilmStep;
  register: Register;
  card: boolean;
}) {
  const title = c.step ?? c.title ?? "";
  const cover = i === 0;
  return (
    <div>
      {card && (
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
              className={clsx(
                "mt-[0.4em] leading-[1.35] font-medium text-balance opacity-80",
                cover && "text-[1.08em]",
              )}
            >
              {fr(c.line)}
            </p>
          </div>
        </div>
      )}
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
            <span
              ref={register(`count-${i}`)}
              data-total={clockTotal(step.minutes)}
              className="font-display tabular-nums"
            >
              0
            </span>
            <span className="mt-[0.15em] block font-mono text-[0.36em] tracking-wide">
              {step.minutes < LONG ? "min" : "h"}
            </span>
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
          className="absolute top-0 left-0 w-max hand text-[length:calc(var(--u)*4.7)] leading-none [text-shadow:0_0_0.16em_#ecdcc3,0_0_0.16em_#ecdcc3,0_0_0.1em_#ecdcc3,0_0_0.1em_#ecdcc3]"
        >
          {fr(n.text)}
        </p>
      ))}
    </div>
  );
}
