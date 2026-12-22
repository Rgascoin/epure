import type { Group, Vector3 } from "three";
import type { Kit } from "./kit";

/** A note written by hand over the picture, tied to a point of the scene. */
export interface FilmNote {
  id: string;
  text: string;
  /** Seconds, from the start of the chapter. */
  from: number;
  to: number;
  /** Offset of the note from its point, as a share of the smaller side of the picture. */
  dx: number;
  dy: number;
  /** The same offset on a tall picture, when the usual one does not suit it. */
  tall?: [number, number];
}

/** A moment of the film: most of the time, one step of the recipe. */
export interface FilmChapter {
  id: string;
  duration: number;
  /** Title of the recipe step it shows: its title and its timer are read from the recipe. */
  step?: string;
  /** Title, when the chapter shows no step (opening, ending). */
  title?: string;
  /** What to do, in a few words (90 characters at most). */
  line: string;
  /** What the clock counts, in seconds of the chapter; its minutes are those of the step. */
  clock?: { from: number; to: number };
  /** The one sensory sign that says « c’est prêt », shown at the end. */
  sign?: { text: string; at: number };
  notes?: FilmNote[];
}

/** What the camera frames: the box that must fit in the picture, whatever its shape. */
export interface Shot {
  target: [number, number, number];
  azimuth: number;
  elevation: number;
  width: number;
  height: number;
}

export interface Mood {
  /** Two tones of the studio backdrop. */
  backdrop: string;
  floor: string;
  /** Strength of the soft light, of the main light, and of the scene's own lamp. */
  soft: number;
  key: number;
  /** Where the main light comes from: behind, on the left, unless a scene says otherwise. */
  from?: [number, number, number];
  lamp?: { at: [number, number, number]; colour: string; power: number };
}

/** One set of the film, that can last several chapters. Everything in it is a function of `t`. */
export interface Scene {
  group: Group;
  /** `t` in seconds from the start of the scene. */
  update: (t: number) => void;
  camera: (t: number) => Shot;
  mood: (t: number) => Mood;
  /** Where a note points to. */
  locate?: (note: string, out: Vector3) => void;
}

/** Starts of the chapters of a scene, then its end, in seconds from its own start. */
export type SceneBuilder = (kit: Kit, marks: number[]) => Scene;

export interface FilmScene {
  id: string;
  build: SceneBuilder;
  chapters: FilmChapter[];
}

export interface Film {
  recipe: string;
  scenes: FilmScene[];
}
