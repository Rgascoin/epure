"use client";

import clsx from "clsx";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { filmScripts } from "@/content/recipes/films";
import type { FilmStage } from "@/lib/film/stage";
import { FilmControls, clockText, followChip } from "./controls";
import { FilmWords, useFilmWords, type FilmStep, type PlacedChapter, type Spot } from "./words";

interface Capture {
  image: string;
  spots: Spot[];
  night: number;
}

declare global {
  interface Window {
    /** Used by scripts/film-*.mjs. */
    __film?: {
      duration: number;
      chapters: PlacedChapter[];
      seek: (t: number) => void;
      /** The picture alone, without its words, and where they go. */
      capture: (t: number) => Capture;
    };
  }
}

/** Phones get a lighter picture; `?rendu=leger` asks for it anywhere. */
const isLight = (studio: boolean) =>
  new URLSearchParams(window.location.search).get("rendu") === "leger" ||
  (!studio && window.matchMedia("(pointer: coarse)").matches);

/**
 * The film played live by three.js: the workbench where films are made, and
 * what the exporter photographs. The site itself shows videos (film-video.tsx).
 */
export function RecipeFilm({ slug, steps, studio = false }: { slug: string; steps: FilmStep[]; studio?: boolean }) {
  const [stage, setStage] = useState<FilmStage | null>(null);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  /* three.js and the script are fetched here, in the browser only. */
  useEffect(() => {
    let cancelled = false;
    let made: FilmStage | null = null;
    Promise.all([filmScripts[slug](), import("@/lib/film/build"), import("@/lib/film/stage"), document.fonts.ready])
      .then(([script, { buildFilm }, { FilmStage: Stage }]) => {
        if (cancelled || !canvas.current) return;
        const s = new Stage(canvas.current, buildFilm(slug, script), isLight(studio) ? "light" : "full");
        made = s;
        setStage(s);
      })
      .catch((e: unknown) => {
        console.error(e);
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      made?.dispose();
      setStage(null);
    };
  }, [slug, studio]);

  return (
    <figure
      className={clsx(
        studio
          ? "fixed inset-0 z-[999]"
          : "overflow-hidden rounded-[var(--radius-card)] bg-elevated shadow-[var(--shadow-card)] ring-1 ring-line",
      )}
    >
      <Screen canvas={canvas} stage={stage} steps={steps} studio={studio} failed={failed} />
    </figure>
  );
}

const NONE: PlacedChapter[] = [];

function Screen({
  canvas,
  stage,
  steps,
  studio,
  failed,
}: {
  canvas: React.RefObject<HTMLCanvasElement | null>;
  stage: FilmStage | null;
  steps: FilmStep[];
  studio: boolean;
  failed: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const now = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [chapter, setChapter] = useState(0);
  const line = stage?.timeline;
  const chapters = line?.chapters ?? NONE;
  const { register, place, get } = useFilmWords(host, chapters);

  const paint = useCallback(
    (t: number) => {
      const s = stage;
      if (!s) return;
      now.current = t;
      const c = s.timeline.chapters[s.timeline.at(t).chapter];
      const u = t - c.start;
      const { spots, night } = s.draw(
        t,
        (c.notes ?? []).filter((n) => u > n.from && u < n.to).map((n) => n.id),
      );
      setChapter(place(t, spots, night) ?? 0);
      const clock = get("time");
      if (clock) clock.textContent = `${clockText(t)} / ${clockText(s.timeline.duration)}`;
    },
    [stage, place, get],
  );

  /* Runs once the words are in the page: only then can they be placed. */
  useEffect(() => {
    const el = host.current;
    if (!line || !el) return;
    const ratio = studio ? window.devicePixelRatio : Math.min(window.devicePixelRatio, isLight(studio) ? 1.5 : 2);
    const from = Number(new URLSearchParams(window.location.search).get("t"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    now.current = from > 0 ? Math.min(from, line.duration) : still && !studio ? 4 : 0;
    const fit = () => {
      stage?.resize(el.clientWidth, el.clientHeight, ratio);
      el.style.setProperty("--u", `${Math.min(el.clientWidth, el.clientHeight) / 100}px`);
      paint(now.current);
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    let start = 0;
    if (studio)
      window.__film = {
        duration: line.duration,
        chapters: line.chapters,
        seek: paint,
        capture(t) {
          const s = stage!;
          s.setGrain(0);
          const c = line.chapters[line.at(t).chapter];
          const { spots, night } = s.draw(
            t,
            (c.notes ?? []).map((n) => n.id),
          );
          return { image: canvas.current!.toDataURL("image/jpeg", 0.95), spots, night };
        },
      };
    else if (now.current === 0) start = requestAnimationFrame(() => setPlaying(true));
    return () => {
      cancelAnimationFrame(start);
      watch.disconnect();
      delete window.__film;
    };
  }, [line, studio, paint, stage, canvas]);

  useEffect(() => followChip(get(`chip-${chapter}`)), [chapter, line, get]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (at: number) => {
      const s = stage;
      if (!s) return;
      // A slow frame slows the film down instead of making it jump.
      const t = now.current + Math.min(0.1, (at - last) / 1000);
      last = at;
      s.settle();
      paint(Math.min(t, s.timeline.duration));
      const next = s.timeline.at(t).scene + 1;
      if (next < s.timeline.scenes.length && s.timeline.scenes[next].start - t < 2.5) s.prepare(next);
      if (t >= s.timeline.duration) setPlaying(false);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, paint, stage]);

  const orbit = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = stage;
    if (!s || studio || playing || !e.buttons) return;
    s.turn(-e.movementX * 0.006, e.movementY * 0.004);
    paint(now.current);
  };

  return (
    <>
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
          aria-label="Film en trois dimensions"
          onPointerMove={orbit}
          className={clsx("absolute inset-0 size-full touch-pan-y", !studio && !playing && "cursor-grab")}
        />
        {line && <FilmWords chapters={chapters} steps={steps} register={register} />}
        {!line && (
          <p className="absolute inset-0 grid place-items-center bg-[#ecdcc2] px-8 text-center hand text-[1.6rem] text-[#1b1712]">
            {failed ? "Le film en 3D ne peut pas s’afficher sur cet appareil." : "on met la table…"}
          </p>
        )}
      </div>
      {!studio && line && (
        <FilmControls
          chapters={chapters}
          steps={steps}
          duration={line.duration}
          chapter={chapter}
          playing={playing}
          now={() => now.current}
          register={register}
          onToggle={() => {
            if (!playing && now.current >= line.duration - 0.05) paint(0);
            setPlaying((v) => !v);
          }}
          onSeek={(t) => {
            setPlaying(false);
            paint(t);
          }}
          onChapter={(i) => {
            paint(chapters[i].start + 0.001);
            setPlaying(true);
          }}
        />
      )}
    </>
  );
}
