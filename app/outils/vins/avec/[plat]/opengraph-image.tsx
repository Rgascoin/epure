import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { wineDishes } from "@/lib/wine/dishes";
import { WineArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Un plat, les vins qui s’y accordent et une boisson sans alcool, par Épure";

export const generateStaticParams = () => wineDishes.map((d) => ({ plat: d.slug }));

export default async function Image({ params }: { params: Promise<{ plat: string }> }) {
  const { plat } = await params;
  const dish = wineDishes.find((d) => d.slug === plat);
  if (!dish) return new Response("Not found", { status: 404 });
  return toolOgImage({
    eyebrow: "Accords mets et vins",
    title: "Quel vin avec",
    accent: `${dish.phrase} ?`,
    facts: ["L’abus d’alcool est dangereux pour la santé"],
    art: <WineArt {...TOOL_OG_ART} width={360} height={280} />,
  });
}
