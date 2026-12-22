import { poultryGuides } from "@/lib/poultry/guides";
import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { BirdArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Découper une volaille : les gestes du volailler en 3D, par Épure";

export default function Image() {
  return toolOgImage({
    eyebrow: "Découpe · les gestes du volailler",
    title: "Découper une",
    accent: "volaille.",
    facts: ["En 3D", "Étape par étape", poultryGuides.length > 1 ? `${poultryGuides.length} gestes` : "Lexique"],
    art: <BirdArt {...TOOL_OG_ART} width={390} height={187} />,
  });
}
