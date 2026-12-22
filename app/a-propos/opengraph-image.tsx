import { cacheLife } from "next/cache";
import { jpegResponse, OG_SIZE, UNTIL_NEXT_BUILD } from "@/lib/og";
import { pageOgImage } from "@/lib/og-tool";

export const size = OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Pourquoi au gramme près ? À propos d’Épure";

async function draw() {
  "use cache";
  cacheLife(UNTIL_NEXT_BUILD);
  return pageOgImage({
    eyebrow: "À propos",
    title: "Pourquoi",
    accent: "au gramme près ?",
    facts: ["sans publicité", "sans compte", "sans pop-up"],
    photos: ["spaghetti-carbonara", "mousse-au-chocolat", "crepes"],
  });
}

export default async function Image() {
  return jpegResponse(await draw());
}
