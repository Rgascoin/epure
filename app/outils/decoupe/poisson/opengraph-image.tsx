import { fishGuides } from "@/lib/fish/guide";
import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { FishArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Découper un poisson : les gestes du poissonnier en 3D, par Épure";

export default function Image() {
  return toolOgImage({
    eyebrow: "Découpe · les gestes du poissonnier",
    title: "Découper un",
    accent: "poisson.",
    facts: ["En 3D", "Étape par étape", fishGuides.length > 1 ? `${fishGuides.length} gestes` : "Lexique"],
    art: <FishArt {...TOOL_OG_ART} width={390} height={141} />,
  });
}
