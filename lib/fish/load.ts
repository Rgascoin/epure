import type { PlateName, SpeciesSlug } from "./guide";
import type { Stage, StageOptions } from "./plate-stage";
import type { Species } from "./body";

type StageClass = new (canvas: HTMLCanvasElement, host: HTMLElement, options: StageOptions) => Stage;

/** Each plate is fetched in the browser, on the page that plays it, with three.js. */
const plates: Record<PlateName, () => Promise<StageClass>> = {
  filets: () => import("./stage").then((m) => m.FishStage),
  "filet-de-saumon": () => import("./salmon-stage").then((m) => m.SalmonStage),
  gravlax: () => import("./gravlax-stage").then((m) => m.GravlaxStage),
  "filet-de-cabillaud": () => import("./cod-stage").then((m) => m.CodStage),
};

const species: Record<SpeciesSlug, () => Promise<Species>> = {
  bar: () => import("./species/bar").then((m) => m.bar),
  saumon: () => import("./species/saumon").then((m) => m.saumon),
  cabillaud: () => import("./species/cabillaud").then((m) => m.cabillaud),
};

export const loadPlate = (plate: PlateName, slug: SpeciesSlug) => Promise.all([plates[plate](), species[slug]()]);
