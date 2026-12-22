import type { FilmChapter } from "./types";

/**
 * What an export leaves beside the script (content/recipes/<slug>/film.json):
 * enough for the page to show the videos, with the words laid over them in
 * HTML. Light on purpose: it travels with the recipe page.
 */
export interface FilmRecord {
  /** Changes with each export: part of the address of the files. */
  version: string;
  exported: string;
  /** Its files are in Cloudflare R2 (`pnpm film:publish`); otherwise in public/films. */
  hosted?: true;
  duration: number;
  chapters: Array<
    Omit<FilmChapter, "notes"> & {
      start: number;
      end: number;
      /** Moment of the still picture, from the start of the film. */
      still: number;
      notes: Array<NonNullable<FilmChapter["notes"]>[number]>;
    }
  >;
  /** Where each note points, for each shape of picture: x then y, in thousandths, TRACK_RATE times a second. */
  tracks: Record<Shape, Record<string, number[]>>;
  /** How dark the picture is, NIGHT_RATE times a second, in hundredths. */
  night: number[];
}

/** Two shapes: across the page, and upright for phones and for the steps. */
export type Shape = "wide" | "tall";
export const SHAPES: Record<Shape, { width: number; height: number }> = {
  wide: { width: 1600, height: 900 },
  tall: { width: 864, height: 1080 },
};
export const TRACK_RATE = 6;
export const NIGHT_RATE = 2;

/** Where the films published in Cloudflare R2 are read. */
export const FILMS_URL = "https://films.epure-cuisine.fr";
/**
 * Address of a file of a film. In R2 the version is a folder: a new export never
 * replaces the files that the site online is still showing.
 */
export const filmFile = (slug: string, r: Pick<FilmRecord, "version" | "hosted">, file: string) =>
  r.hosted ? `${FILMS_URL}/${slug}/${r.version}/${file}` : `/films/${slug}/${file}?v=${r.version}`;
export const videoFile = (slug: string, r: Pick<FilmRecord, "version" | "hosted">, shape: Shape) =>
  filmFile(slug, r, `${shape}.mp4`);
/**
 * The same video in the order the browser should try it: AV1, about a third lighter,
 * then H.264, which every device reads (an iPhone before the 15 Pro has no AV1).
 * Profile Main, level 4.0, 10 bits: what scripts/film-export.mjs makes.
 */
export const videoSources = (slug: string, r: Pick<FilmRecord, "version" | "hosted">, shape: Shape) => [
  { src: filmFile(slug, r, `${shape}.av1.mp4`), type: 'video/mp4; codecs="av01.0.08M.10"' },
  { src: videoFile(slug, r, shape), type: "video/mp4" },
];
export const stillFile = (slug: string, r: Pick<FilmRecord, "version" | "hosted">, chapter: number) =>
  filmFile(slug, r, `etape-${chapter}.webp`);
export const posterFile = (slug: string, r: Pick<FilmRecord, "version" | "hosted">, shape: Shape) =>
  filmFile(slug, r, `${shape}.webp`);

/** Reads a track at an instant, between two of its points. */
export function trackAt(track: number[], seconds: number): [number, number] {
  const last = track.length / 2 - 1;
  const f = Math.min(last, Math.max(0, seconds * TRACK_RATE));
  const i = Math.min(Math.floor(f), Math.max(0, last - 1));
  const k = last ? f - i : 0;
  const at = (j: number) => track[Math.min(last, j) * 2];
  const bt = (j: number) => track[Math.min(last, j) * 2 + 1];
  return [(at(i) + (at(i + 1) - at(i)) * k) / 1000, (bt(i) + (bt(i + 1) - bt(i)) * k) / 1000];
}
