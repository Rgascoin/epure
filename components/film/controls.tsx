"use client";

import clsx from "clsx";
import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { clamp } from "@/lib/film/math";
import { Pause, Play, Reset } from "../icons";
import type { FilmStep, PlacedChapter } from "./words";

export const clockText = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Under the picture: the chapters as a bar and as a list, play, back to the start. */
export function FilmControls({
  chapters,
  steps,
  duration,
  chapter,
  playing,
  now,
  register,
  onToggle,
  onSeek,
  onChapter,
  extra,
}: {
  chapters: PlacedChapter[];
  steps: FilmStep[];
  duration: number;
  chapter: number;
  playing: boolean;
  now: () => number;
  register: (id: string) => (node: HTMLElement | null) => void;
  onToggle: () => void;
  /** Goes to an instant, without playing. */
  onSeek: (t: number) => void;
  /** Goes to a chapter and plays it. */
  onChapter: (i: number) => void;
  extra?: ReactNode;
}) {
  const active = chapters[chapter];
  const keys = (e: KeyboardEvent) => {
    const step = (n: number) => onSeek(chapters[clamp(chapter + n, 0, chapters.length - 1)].start + 0.001);
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(now() - active.start > 1.2 ? 0 : -1);
    else return;
    e.preventDefault();
  };
  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointermove" && !e.buttons) return;
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    const box = e.currentTarget.getBoundingClientRect();
    onSeek(clamp((e.clientX - box.left) / box.width) * duration);
  };
  const name = (c: PlacedChapter) => c.step ?? c.title ?? "";
  const button =
    "grid size-11 shrink-0 place-items-center rounded-[12px] border-[1.5px] border-line-strong transition-colors hover:border-fg";

  return (
    <>
      <div className="px-3 py-3 sm:px-4" onKeyDown={keys}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Avancement du film"
          aria-valuemin={0}
          aria-valuenow={Math.round(active.start)}
          aria-valuemax={Math.round(duration)}
          aria-valuetext={name(active)}
          onPointerDown={scrub}
          onPointerMove={scrub}
          className="flex h-8 cursor-pointer touch-none items-center gap-[3px]"
        >
          {chapters.map((c, i) => (
            <span
              key={i}
              style={{ flexGrow: c.duration }}
              className="h-1.5 basis-0 overflow-hidden rounded-full bg-fill-strong"
            >
              <span
                ref={register(`bar-${i}`)}
                style={{ transform: "scaleX(0)" }}
                className="block h-full origin-left rounded-full bg-accent"
              />
            </span>
          ))}
        </div>
        <div className="mt-1 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggle}
            aria-label={playing ? "Mettre en pause" : "Lire le film"}
            className={button}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button type="button" onClick={() => onSeek(0)} aria-label="Revenir au début" className={button}>
            <Reset size={17} />
          </button>
          <p className="min-w-0 flex-1 truncate text-[0.9375rem] font-semibold">{name(active)}</p>
          <p
            ref={register("time")}
            className="shrink-0 font-mono text-[0.75rem] text-fg-3 tabular-nums max-xs:hidden"
          />
          {extra}
        </div>
      </div>
      <ol className="relative no-scrollbar flex gap-2 overflow-x-auto border-t border-line px-3 py-3 sm:px-4">
        {chapters.map((c, i) => (
          <li key={i} ref={register(`chip-${i}`)} className="shrink-0">
            <button
              type="button"
              aria-current={i === chapter ? "step" : undefined}
              onClick={() => onChapter(i)}
              className={clsx(
                "h-10 rounded-[11px] border-[1.5px] px-3 text-[0.875rem] font-medium whitespace-nowrap transition-colors",
                i === chapter ? "border-fg bg-fg text-bg" : "border-line-strong hover:border-fg",
              )}
            >
              {c.step ? `${steps.find((s) => s.title === c.step)?.number}. ${c.step}` : i === 0 ? "Ouverture" : c.title}
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Keeps the chip of the chapter being shown in view, without moving the page. */
export function followChip(chip: Element | undefined) {
  const list = chip?.parentElement;
  if (chip instanceof HTMLElement && list)
    list.scrollTo({ left: chip.offsetLeft - list.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
}
