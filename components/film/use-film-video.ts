"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NIGHT_RATE, SHAPES, trackAt, type FilmRecord, type Shape } from "@/lib/film/record";
import type { Spot } from "./words";

/** Only one film plays at a time on a page. */
let current: HTMLVideoElement | null = null;

/** Size of the letters: a hundredth of the small side, but never too small to read. */
export const unitOf = (w: number, h: number) => Math.max(Math.min(w, h) / 100, 4.15);

/**
 * Lays the words of a film over its video. The video says what time it is;
 * the record (film.json) says where the notes point at that time. The frame can
 * crop the video (`object-fit: cover`): the notes follow.
 */
export function useFilmVideo({
  record,
  shape,
  place,
  loop,
}: {
  record: FilmRecord;
  shape: Shape;
  place: (t: number, spots: Spot[], night: number) => number | undefined;
  /** Plays this part only, again and again. */
  loop?: { from: number; to: number };
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [chapter, setChapter] = useState(0);
  const from = loop?.from;
  const to = loop?.to;

  const draw = useCallback(
    (t: number) => {
      const el = video.current?.parentElement;
      if (!el) return;
      const [w, h] = [el.clientWidth, el.clientHeight];
      el.style.setProperty("--u", `${unitOf(w, h)}px`);
      const { width, height } = SHAPES[shape];
      const k = Math.max(w / width, h / height);
      const [left, top] = [(w - width * k) / 2, (h - height * k) / 2];
      const i = record.chapters.findIndex((c, n) => t < c.end || n === record.chapters.length - 1);
      const c = record.chapters[i];
      const spots = c.notes.flatMap((n) => {
        const track = record.tracks[shape][`${i}-${n.id}`];
        if (!track?.length) return [];
        const [x, y] = trackAt(track, t - c.start - n.from);
        return [{ id: n.id, x: left + x * width * k, y: top + y * height * k }];
      });
      const f = t * NIGHT_RATE;
      const a = record.night[Math.min(record.night.length - 1, Math.floor(f))] ?? 0;
      const b = record.night[Math.min(record.night.length - 1, Math.ceil(f))] ?? a;
      const index = place(t, spots, (a + (b - a) * (f % 1)) / 100);
      if (index !== undefined) setChapter(index);
    },
    [record, shape, place],
  );

  /* While it plays, the words follow the picture; paused, they stay where they are. */
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      if (to !== undefined && from !== undefined && v.currentTime >= to - 0.06) v.currentTime = from;
      draw(v.currentTime);
      raf = requestAnimationFrame(tick);
    };
    const onPlay = () => {
      if (current && current !== v) current.pause();
      current = v;
      setPlaying(true);
      cancelAnimationFrame(raf);
      tick();
    };
    const onPause = () => {
      setPlaying(false);
      cancelAnimationFrame(raf);
      draw(v.currentTime);
    };
    const onSeeked = () => draw(v.currentTime);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("ended", onPause);
    v.addEventListener("seeked", onSeeked);
    const watch = new ResizeObserver(() => draw(v.currentTime));
    watch.observe(v);
    if (!v.paused) onPlay();
    // Out of sight, it stops.
    const seen = new IntersectionObserver(([e]) => !e.isIntersecting && !document.fullscreenElement && v.pause());
    seen.observe(v);
    return () => {
      cancelAnimationFrame(raf);
      watch.disconnect();
      seen.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", onPause);
      v.removeEventListener("seeked", onSeeked);
      if (current === v) current = null;
    };
  }, [draw, from, to]);

  const play = useCallback((t?: number) => {
    const v = video.current;
    if (!v) return;
    if (t !== undefined) v.currentTime = t;
    v.play().catch(() => {
      /* the browser wants a tap first */
    });
  }, []);

  return { video, playing, chapter, play, draw };
}
