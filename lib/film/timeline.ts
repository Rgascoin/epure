import type { Film, FilmChapter } from "./types";

export interface PlacedChapter extends FilmChapter {
  scene: number;
  /** In seconds, from the start of the film. */
  start: number;
  end: number;
}

export interface Timeline {
  duration: number;
  chapters: PlacedChapter[];
  /** `marks`: starts of the chapters of the scene, then its end, from its own start. */
  scenes: Array<{ start: number; end: number; marks: number[] }>;
  at: (time: number) => { scene: number; chapter: number };
}

/** Lays the chapters of a film one after the other. Pure: the page and the tests use it without three.js. */
export function timeline(film: Pick<Film, "scenes">): Timeline {
  const chapters: PlacedChapter[] = [];
  const scenes: Timeline["scenes"] = [];
  let time = 0;
  film.scenes.forEach((scene, i) => {
    const start = time;
    const marks = [0];
    for (const c of scene.chapters) {
      chapters.push({ ...c, scene: i, start: time, end: time + c.duration });
      time += c.duration;
      marks.push(time - start);
    }
    scenes.push({ start, end: time, marks });
  });
  return {
    duration: time,
    chapters,
    scenes,
    at(t) {
      const found = chapters.findIndex((c) => t < c.end);
      const chapter = found < 0 ? chapters.length - 1 : found;
      return { chapter, scene: chapters[chapter].scene };
    },
  };
}
