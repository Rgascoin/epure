import { cacheLife } from "next/cache";
import { jpegResponse, OG_SIZE, UNTIL_NEXT_BUILD } from "@/lib/og";
import { pageOgImage } from "@/lib/og-tool";

export const size = OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Les collections de saison et de fêtes d’Épure";

async function draw() {
  "use cache";
  cacheLife(UNTIL_NEXT_BUILD);
  return pageOgImage({
    eyebrow: "Collections",
    title: "Au fil de",
    accent: "l’année.",
    facts: ["fêtes", "saisons", "repas de famille"],
    photos: ["buche-de-noel", "crepes", "ratatouille"],
  });
}

export default async function Image() {
  return jpegResponse(await draw());
}
