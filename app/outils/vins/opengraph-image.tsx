import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { WineArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "L’accordeur de vins d’Épure : pourquoi un plat et un vin s’accordent";

export default function Image() {
  return toolOgImage({
    eyebrow: "Outil · mets et vins",
    title: "Accordeur",
    accent: "de vins.",
    facts: ["L’abus d’alcool est dangereux pour la santé"],
    art: <WineArt {...TOOL_OG_ART} width={360} height={280} />,
  });
}
