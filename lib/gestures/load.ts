import type { Species } from "../fish/body";
import type { PlateName as FishPlateName, SpeciesSlug } from "../fish/guide";
import type { FishStageOptions } from "../fish/fish-plate";
import type { Stage, StageOptions } from "../plate/plate-stage";
import type { PoultryPlateName } from "../poultry/guide";
import type { AnyGuide } from ".";

type StageClass<O> = new (canvas: HTMLCanvasElement, host: HTMLElement, options: O) => Stage;
type CreateStage = (canvas: HTMLCanvasElement, host: HTMLElement, options: StageOptions) => Stage;

/** Each plate is fetched in the browser, on the page that plays it, with three.js. */
const fishPlates: Record<FishPlateName, () => Promise<StageClass<FishStageOptions>>> = {
  filets: () => import("../fish/stage").then((m) => m.FishStage),
  "filet-de-saumon": () => import("../fish/salmon-stage").then((m) => m.SalmonStage),
  gravlax: () => import("../fish/gravlax-stage").then((m) => m.GravlaxStage),
  "filet-de-cabillaud": () => import("../fish/cod-stage").then((m) => m.CodStage),
};

const species: Record<SpeciesSlug, () => Promise<Species>> = {
  bar: () => import("../fish/species/bar").then((m) => m.bar),
  saumon: () => import("../fish/species/saumon").then((m) => m.saumon),
  cabillaud: () => import("../fish/species/cabillaud").then((m) => m.cabillaud),
};

const poultryPlates: Record<PoultryPlateName, () => Promise<StageClass<StageOptions>>> = {
  "poulet-cru": () => import("../poultry/raw-stage").then((m) => m.RawChickenStage),
  "volaille-rotie": () => import("../poultry/roast-stage").then((m) => m.RoastStage),
  magret: () => import("../poultry/magret-stage").then((m) => m.MagretStage),
};

export async function loadPlate(guide: Pick<AnyGuide, "category" | "plate" | "species">): Promise<CreateStage> {
  if (guide.category === "volaille") {
    const Plate = await poultryPlates[guide.plate as PoultryPlateName]();
    return (canvas, host, options) => new Plate(canvas, host, options);
  }
  const [Plate, fish] = await Promise.all([
    fishPlates[guide.plate as FishPlateName](),
    species[guide.species.slug as SpeciesSlug](),
  ]);
  return (canvas, host, options) => new Plate(canvas, host, { ...options, species: fish });
}
