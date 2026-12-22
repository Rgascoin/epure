import { board } from "./sets/board";
import { fillTin } from "./sets/cake";
import { assemble, bake, serve } from "./sets/dish";
import { table } from "./sets/table";
import { vessel } from "./sets/vessel";
import { type FilmScript, type SceneScript, chaptersOf } from "./script";
import type { Film, SceneBuilder } from "./types";

/** The set that plays each kind of scene. */
function builder(s: SceneScript): SceneBuilder {
  switch (s.set) {
    case "table":
      return table(s);
    case "planche":
      return board(s);
    case "plat":
      return assemble(s);
    case "moule":
      return fillTin(s);
    case "four":
      return bake(s);
    case "service":
      return serve(s);
    default:
      return vessel(s);
  }
}

/** From the script (data) to the film the studio plays. */
export const buildFilm = (recipe: string, script: FilmScript): Film => ({
  recipe,
  scenes: script.scenes.map((s, i) => ({ id: `${s.set}-${i}`, build: builder(s), chapters: chaptersOf(s, i) })),
});
