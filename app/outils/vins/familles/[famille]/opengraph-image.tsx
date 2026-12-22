import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { families, familyBySlug } from "@/lib/wine/families";
import { WineArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Une famille de vins, ses arômes et les plats avec lesquels elle s’accorde, par Épure";

export const generateStaticParams = () => families.map((f) => ({ famille: f.slug }));

export default async function Image({ params }: { params: Promise<{ famille: string }> }) {
  const f = familyBySlug((await params).famille);
  if (!f) return new Response("Not found", { status: 404 });
  return toolOgImage({
    eyebrow: "Famille de vins",
    title: f.name,
    accent: "et ses accords.",
    facts: ["L’abus d’alcool est dangereux pour la santé"],
    art: <WineArt {...TOOL_OG_ART} width={360} height={280} />,
  });
}
