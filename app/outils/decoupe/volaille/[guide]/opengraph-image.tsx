import { getGuide, guidesOf } from "@/lib/gestures";
import { OG_SIZE } from "@/lib/og";
import { guideOgImage } from "@/components/gestes/guide-og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Un geste de découpe de la volaille montré en 3D, par Épure";

export function generateStaticParams() {
  return guidesOf.volaille.map((g) => ({ guide: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ guide: string }> }) {
  const guide = getGuide("volaille", (await params).guide);
  return guide ? guideOgImage(guide, 187) : new Response("Not found", { status: 404 });
}
