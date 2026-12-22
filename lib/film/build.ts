import { bird } from "./sets/bird";
import { blinis } from "./sets/blinis";
import { board } from "./sets/board";
import { fillTin } from "./sets/cake";
import { assemble, bake, serve } from "./sets/dish";
import { croque } from "./sets/croque";
import { fridge } from "./sets/fridge";
import { filledJar } from "./sets/jar";
import { salmon } from "./sets/salmon";
import { table } from "./sets/table";
import { batchSet } from "./sets/batch";
import { dough } from "./sets/dough";
import { tartSet } from "./sets/tart";
import { tray } from "./sets/tray";
import { vessel } from "./sets/vessel";
import { type FilmScript, type SceneScript, type VesselScene, chaptersOf } from "./script";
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
    case "tarte":
      return tartSet(s);
    case "fournée":
      return batchSet(s);
    case "pâte":
      return dough(s);
    case "plaque":
      return tray(s);
    case "frigo":
      return fridge(s);
    case "volaille":
      return bird(s);
    case "saumon":
      return salmon(s);
    case "blinis":
      return blinis(s);
    case "croque":
      return croque(s);
    case "bocal":
      return filledJar(s);
    default:
      return vessel(s as VesselScene);
  }
}

/** From the script (data) to the film the studio plays. */
export const buildFilm = (recipe: string, script: FilmScript): Film => ({
  recipe,
  scenes: script.scenes.map((s, i) => ({ id: `${s.set}-${i}`, build: builder(s), chapters: chaptersOf(s, i) })),
});
