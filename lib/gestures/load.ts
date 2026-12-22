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

/** The birds are meshed in the browser too, once per visit, before their plate is set up. */
const poultryPlates: Record<PoultryPlateName, () => Promise<CreateStage>> = {
  "poulet-cru": async () => {
    const [{ RawChickenStage }, { loadBird }] = await Promise.all([
      import("../poultry/raw-stage"),
      import("../poultry/model"),
    ]);
    const model = await loadBird();
    return (canvas, host, options) => new RawChickenStage(canvas, host, { ...options, model });
  },
  "volaille-rotie": async () => {
    const [{ RoastStage }, { loadBird, loadSlices }] = await Promise.all([
      import("../poultry/roast-stage"),
      import("../poultry/model"),
    ]);
    const model = await loadBird();
    const slices = await loadSlices();
    return (canvas, host, options) => new RoastStage(canvas, host, { ...options, model, slices });
  },
  magret: async () => {
    const [{ MagretStage }, { loadMagret }] = await Promise.all([
      import("../poultry/magret-stage"),
      import("../poultry/magret"),
    ]);
    const model = await loadMagret();
    return (canvas, host, options) => new MagretStage(canvas, host, { ...options, model });
  },
};

export async function loadPlate(guide: Pick<AnyGuide, "category" | "plate" | "species">): Promise<CreateStage> {
  if (guide.category === "volaille") return poultryPlates[guide.plate as PoultryPlateName]();
  const [Plate, fish] = await Promise.all([
    fishPlates[guide.plate as FishPlateName](),
    species[guide.species.slug as SpeciesSlug](),
  ]);
  return (canvas, host, options) => new Plate(canvas, host, { ...options, species: fish });
}
