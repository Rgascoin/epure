import { getGuide, guidesOf } from "@/lib/gestures";
import { OG_SIZE } from "@/lib/og";
import { guideOgImage } from "@/components/gestes/guide-og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Un geste de découpe du poisson montré en 3D, par Épure";

export function generateStaticParams() {
  return guidesOf.poisson.map((g) => ({ guide: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ guide: string }> }) {
  const guide = getGuide("poisson", (await params).guide);
  return guide ? guideOgImage(guide, 150) : new Response("Not found", { status: 404 });
}
