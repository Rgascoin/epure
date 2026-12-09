import { cutSections } from "@/lib/cuts";
import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { FishArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Les gestes de découpe montrés en 3D, par Épure";

export default function Image() {
  return toolOgImage({
    eyebrow: "Outil · le geste en 3D",
    title: "Les gestes de",
    accent: "découpe.",
    facts: ["En 3D", "Étape par étape", ...cutSections.map((s) => s.category.name)],
    art: <FishArt {...TOOL_OG_ART} width={390} height={141} />,
  });
}
