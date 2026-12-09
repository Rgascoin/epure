import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { TimerArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Le minuteur de cuisine d’Épure, en ligne et sans publicité";

export default function Image() {
  return toolOgImage({
    eyebrow: "Outil · en ligne",
    title: "Minuteur de",
    accent: "cuisine.",
    facts: ["Plusieurs à la fois", "Gratuit", "Sans publicité"],
    art: <TimerArt {...TOOL_OG_ART} width={300} height={315} />,
  });
}
