import { recipes } from "@/lib/recipes";
import { cacheLife } from "next/cache";
import { jpegResponse, OG_SIZE, UNTIL_NEXT_BUILD } from "@/lib/og";
import { pageOgImage } from "@/lib/og-tool";

export const size = OG_SIZE;
export const contentType = "image/jpeg";
export const alt = "Toutes les recettes du carnet Épure";

async function draw() {
  "use cache";
  cacheLife(UNTIL_NEXT_BUILD);
  return pageOgImage({
    eyebrow: "Recettes",
    title: "Toutes les recettes",
    accent: "du carnet.",
    facts: [`${recipes.length} recettes`, "au gramme près"],
    photos: ["boeuf-bourguignon", "tian-provencal", "tarte-aux-pommes"],
  });
}

export default async function Image() {
  return jpegResponse(await draw());
}
