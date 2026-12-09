import { OG_SIZE } from "@/lib/og";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { tools } from "@/lib/tools";
import { FishArt, TimerArt } from "@/components/tools/tool-art";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Les outils de cuisine d’Épure : minuteur et découpe du poisson";

export default function Image() {
  return toolOgImage({
    eyebrow: "Outils de cuisine",
    title: "Les outils de",
    accent: "cuisine.",
    facts: tools.map((t) => t.name),
    art: (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        <TimerArt {...TOOL_OG_ART} width={190} height={200} />
        <FishArt {...TOOL_OG_ART} width={360} height={130} />
      </div>
    ),
  });
}
