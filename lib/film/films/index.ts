import type { Film } from "../types";

/** The recipes that have a film. Each film is fetched in the browser, with three.js, when it is asked for. */
const films: Record<string, () => Promise<Film>> = {
  tartiflette: () => import("./tartiflette").then((m) => m.tartiflette),
};

export const filmSlugs = Object.keys(films);
export const hasFilm = (slug: string) => slug in films;
export const loadFilm = (slug: string) => films[slug]();
