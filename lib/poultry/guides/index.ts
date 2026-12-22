import type { PoultryGestureGuide } from "../guide";
import { quadrillerUnMagret } from "./magret";
import { decouperUnPouletCru } from "./poulet-cru";
import { decouperUneVolailleRotie } from "./volaille-rotie";

/** Every gesture of the « Découpe de la volaille » tool, in the order they are listed. */
export const poultryGuides: PoultryGestureGuide[] = [
  decouperUnPouletCru,
  decouperUneVolailleRotie,
  quadrillerUnMagret,
];

/** What is not drawn yet: shown as text, never as a link. */
export const upcomingPoultryGuides = [
  { gesture: "Brider une volaille", detail: "ficeler les cuisses et les ailes avant de rôtir" },
  { gesture: "Désosser un haut de cuisse", detail: "pour les brochettes et les currys" },
];
