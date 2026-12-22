"use client";

import clsx from "clsx";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { posterFile, videoSources, type FilmRecord } from "@/lib/film/record";
import { Expand, Play } from "../icons";
import { FilmControls, clockText, followChip } from "./controls";
import { useFilmVideo } from "./use-film-video";
import { FilmWords, useFilmWords, type FilmStep } from "./words";

export const FILM_EVENT = "epure:film";

const PHONE = "(max-width: 639px)";
const subscribe = (fn: () => void) => {
  const m = window.matchMedia(PHONE);
  m.addEventListener("change", fn);
  return () => m.removeEventListener("change", fn);
};

/**
 * « La recette en film »: the whole recipe in a minute and a half, without a
 * sound, with its chapters. Nothing is loaded but a poster until it is played.
 */
export function FilmSection({
  slug,
  title,
  film,
  steps,
}: {
  slug: string;
  title: string;
  film: FilmRecord;
  steps: FilmStep[];
}) {
  const phone = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
  const [started, setStarted] = useState(false);
  const shape = phone ? "tall" : "wide";
  const host = useRef<HTMLDivElement>(null);
  const { register, place, get } = useFilmWords(host, film.chapters);
  const { video, playing, chapter, play, draw } = useFilmVideo({ record: film, shape, place });

  // The file is asked for at the first « play », never before.
  const pending = useRef(0);
  const start = (t = 0) => {
    pending.current = t;
    if (started) play(t);
    else setStarted(true);
  };
  useEffect(() => {
    if (started) play(pending.current);
  }, [started, shape, play]);

  // « Voir le film », at the top of the page.
  useEffect(() => {
    const onEvent = () => {
      host.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      pending.current = 0;
      setStarted(true);
      play(0);
    };
    window.addEventListener(FILM_EVENT, onEvent);
    return () => window.removeEventListener(FILM_EVENT, onEvent);
  }, [play]);

  // A chapter asked for in the address (search results link to them): ?film=37
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("film");
    if (asked === null) return;
    pending.current = Math.min(film.duration - 1, Math.max(0, Number(asked) || 0));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the address bar, once
    setStarted(true);
  }, [film.duration]);

  useEffect(() => {
    if (started) followChip(get(`chip-${chapter}`));
  }, [chapter, started, get]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const onTime = () => {
      const clock = get("time");
      if (clock) clock.textContent = `${clockText(v.currentTime)} / ${clockText(film.duration)}`;
    };
    onTime();
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("seeked", onTime);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("seeked", onTime);
    };
  }, [video, get, film.duration, started]);

  return (
    <figure className="overflow-hidden rounded-[var(--radius-card)] bg-elevated shadow-[var(--shadow-card)] ring-1 ring-line">
      <div
        ref={host}
        data-film
        className="group/film relative aspect-[4/5] overflow-hidden bg-[#ecdcc2] [color:color-mix(in_srgb,#fbf3e4_calc(var(--night,0)*100%),#1b1712)] select-none sm:aspect-video"
      >
        <video
          ref={video}
          // The address changes with the shape: the player then starts from a clean state.
          key={shape}
          preload="none"
          muted
          playsInline
          disablePictureInPicture
          tabIndex={-1}
          aria-label={`Film de la recette : ${title}`}
          onClick={() => (playing ? video.current?.pause() : start(video.current?.currentTime ?? 0))}
          className="absolute inset-0 size-full cursor-pointer object-cover"
        >
          {started && videoSources(slug, film, shape).map((s) => <source key={s.src} {...s} />)}
        </video>
        {/* The words exist only once the film has started: before, the poster speaks for itself. */}
        {started && <FilmWords chapters={film.chapters} steps={steps} register={register} />}
        {!started && (
          <>
            <picture>
              <source media={PHONE} srcSet={posterFile(slug, film, "tall")} />
              <img
                src={posterFile(slug, film, "wide")}
                alt=""
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 size-full object-cover"
              />
            </picture>
            <button
              type="button"
              onClick={() => start(0)}
              aria-label={`Lire le film de la recette, ${clockText(film.duration)}, sans son`}
              className="absolute inset-0 grid place-items-center focus-visible:outline-offset-[-10px]"
            >
              <span className="inline-flex h-16 items-center gap-3 rounded-[18px] bg-charcoal pr-7 pl-6 text-[1.125rem] font-semibold text-paper shadow-[4px_4px_0_var(--accent)] transition-transform duration-300 group-hover/film:-translate-y-0.5">
                <Play size={22} /> Voir le film
                <span className="font-mono text-[0.875rem] font-normal text-paper/70">{clockText(film.duration)}</span>
              </span>
            </button>
          </>
        )}
      </div>
      <figcaption className={clsx(!started && "opacity-95")}>
        <FilmControls
          chapters={film.chapters}
          steps={steps}
          duration={film.duration}
          chapter={chapter}
          playing={playing}
          now={() => video.current?.currentTime ?? 0}
          register={register}
          onToggle={() => {
            const v = video.current;
            if (!v) return;
            if (playing) v.pause();
            else start(v.ended ? 0 : v.currentTime);
          }}
          onSeek={(t) => {
            const v = video.current;
            if (!v) return;
            if (!started) return start(t);
            v.pause();
            v.currentTime = t;
            draw(t);
          }}
          onChapter={(i) => start(film.chapters[i].start + 0.02)}
          extra={
            <button
              type="button"
              aria-label="Plein écran"
              onClick={() => {
                const el = host.current;
                if (document.fullscreenElement) void document.exitFullscreen();
                else if (el?.requestFullscreen) void el.requestFullscreen();
                // iPhone: only the video itself can fill the screen.
                else (video.current as unknown as { webkitEnterFullscreen?: () => void })?.webkitEnterFullscreen?.();
              }}
              className="grid size-11 shrink-0 place-items-center rounded-[12px] border-[1.5px] border-line-strong transition-colors hover:border-fg"
            >
              <Expand size={17} />
            </button>
          }
        />
      </figcaption>
    </figure>
  );
}

/** At the top of the recipe: goes to the film and starts it. */
export function FilmLink({ duration }: { duration: number }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(FILM_EVENT))}
      className="btn btn-ghost h-11 px-4 text-[0.9375rem]"
    >
      <Play size={15} /> Voir le film{" "}
      <span className="font-mono text-[0.8125rem] text-fg-3">{clockText(duration)}</span>
    </button>
  );
}
