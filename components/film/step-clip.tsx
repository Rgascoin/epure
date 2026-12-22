"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { stillFile, videoSources, type FilmRecord } from "@/lib/film/record";
import { Pause, Play } from "../icons";
import { useFilmVideo } from "./use-film-video";
import { FilmWords, useFilmWords, type FilmStep } from "./words";

export interface RecipeFilmData {
  slug: string;
  record: FilmRecord;
  steps: FilmStep[];
}

/** The part of the film that shows a step: one chapter, or several in a row. */
export function partOf(film: RecipeFilmData | undefined, step: string) {
  if (!film) return undefined;
  const list = film.record.chapters.map((c, i) => ({ c, i })).filter(({ c }) => c.step === step);
  if (!list.length) return undefined;
  // The picture is that of the last chapter: where the step leads.
  return {
    from: list[0].c.start,
    to: list[list.length - 1].c.end,
    still: list[list.length - 1].i,
    all: list.map((l) => l.i),
  };
}

/**
 * The gesture of a step, beside its text: a picture that comes alive where it
 * is, silent and in a loop. `auto`: plays by itself (cooking mode, where hands
 * are busy), unless the visitor prefers stillness.
 */
export function StepClip({
  film,
  step,
  auto = false,
  className,
}: {
  film: RecipeFilmData;
  step: string;
  auto?: boolean;
  className?: string;
}) {
  const part = partOf(film, step)!;
  const [on, setOn] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const { register, place } = useFilmWords(host, film.record.chapters);
  const { video, playing, play } = useFilmVideo({ record: film.record, shape: "tall", place, loop: part });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads a preference of the device, once
    if (auto && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setOn(true);
  }, [auto]);

  const from = part.from + 0.02;
  useEffect(() => {
    if (on) play(from);
  }, [on, from, play]);

  const toggle = () => {
    if (!on) setOn(true);
    else if (playing) video.current?.pause();
    else play();
  };

  return (
    <div
      ref={host}
      data-film
      data-print="hide"
      className={clsx(
        "group/clip relative aspect-square overflow-hidden rounded-[16px] bg-[#ecdcc2] [color:color-mix(in_srgb,#fbf3e4_calc(var(--night,0)*100%),#1b1712)] ring-1 ring-line select-none",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized, and served as is */}
      <img
        src={stillFile(film.slug, film.record, part.still)}
        alt={`${step}, vu en 3D`}
        width={640}
        height={800}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <video
        ref={video}
        preload="none"
        muted
        playsInline
        disablePictureInPicture
        tabIndex={-1}
        aria-hidden
        className={clsx("absolute inset-0 size-full object-cover", !on && "invisible")}
      >
        {on && videoSources(film.slug, film.record, "tall").map((s) => <source key={s.src} {...s} />)}
      </video>
      {on && <FilmWords chapters={film.record.chapters} steps={film.steps} register={register} cards={false} />}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Mettre en pause : ${step}` : `Voir le geste : ${step}`}
        className="absolute inset-0 focus-visible:outline-offset-[-6px]"
      >
        <span
          className={clsx(
            "absolute bottom-2.5 left-2.5 inline-flex h-9 items-center gap-2 rounded-[10px] bg-charcoal/90 px-3 text-[0.8125rem] font-semibold text-paper transition-opacity duration-300",
            playing &&
              "opacity-0 group-has-focus-visible/clip:opacity-100 [@media(hover:hover)]:group-hover/clip:opacity-100",
          )}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? "Pause" : "Voir le geste"}
        </span>
      </button>
    </div>
  );
}
