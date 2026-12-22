import { leverLesFiletsDuBar } from "./bar";
import { preparerUnFiletDeCabillaud } from "./cabillaud";
import { trancherUnGravlax } from "./gravlax";
import { preparerUnFiletDeSaumon } from "./saumon";
import type { FishGestureGuide } from "../guide";

/** Every gesture of the « Découpe du poisson » tool, in the order they are listed. */
export const fishGuides: FishGestureGuide[] = [
  leverLesFiletsDuBar,
  preparerUnFiletDeSaumon,
  trancherUnGravlax,
  preparerUnFiletDeCabillaud,
];

/** What is not drawn yet: shown as text, never as a link. */
export const upcomingFishGuides = [
  { gesture: "Habiller un bar", detail: "écailler, ébarber, vider" },
  { gesture: "Lever les filets d’une daurade", detail: "un poisson rond, plus haut et plus court" },
  { gesture: "Lever les filets d’une sole", detail: "un poisson plat et ses quatre filets" },
];
