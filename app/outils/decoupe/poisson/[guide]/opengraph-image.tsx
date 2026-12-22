import { fishGuides, getFishGuide } from "@/lib/fish/guide";
import { formatDuration } from "@/lib/format";
import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { FishArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Un geste de découpe du poisson montré en 3D, par Épure";

export function generateStaticParams() {
  return fishGuides.map((g) => ({ guide: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ guide: string }> }) {
  const { guide: slug } = await params;
  const guide = getFishGuide(slug);
  if (!guide) return new Response("Not found", { status: 404 });
  // « Lever les filets d’un bar » → the gesture in ink, the fish in italic tomato.
  const title = guide.title.startsWith(guide.gesture) ? guide.gesture : guide.title;
  const accent = guide.title.startsWith(guide.gesture) ? `${guide.title.slice(guide.gesture.length).trim()}.` : "";
  return toolOgImage({
    eyebrow: `Geste en 3D · ${guide.species.name}`,
    title,
    accent,
    facts: [`${guide.steps.length} étapes`, formatDuration(guide.minutes), guide.level],
    art: <FishArt {...TOOL_OG_ART} of={{ species: guide.species.slug, plate: guide.plate }} width={390} height={150} />,
  });
}
