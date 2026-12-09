import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { SauceArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Le labo des sauces d’Épure : une base, un réglage, des ajouts";

export default function Image() {
  return toolOgImage({
    eyebrow: "Outil · en ligne",
    title: "Labo des",
    accent: "sauces.",
    facts: ["Dérivées", "Proportions", "Sans publicité"],
    art: <SauceArt {...TOOL_OG_ART} width={340} height={264} />,
  });
}
