import type { AnyGuide } from "@/lib/gestures";
import { formatDuration } from "@/lib/format";
import { TOOL_OG_ART, toolOgImage } from "@/lib/og-tool";
import { GestureArt } from "@/components/tools/tool-art";

/** Open Graph image of a gesture; `height` is that of its drawing, 390 px wide. */
export function guideOgImage(guide: AnyGuide, height: number) {
  // « Lever les filets d’un bar » → the gesture in ink, the fish in italic tomato.
  const split = guide.title.startsWith(guide.gesture);
  return toolOgImage({
    eyebrow: `Geste en 3D · ${guide.species.name}`,
    title: split ? guide.gesture : guide.title,
    accent: split ? `${guide.title.slice(guide.gesture.length).trim()}.` : "",
    facts: [`${guide.steps.length} étapes`, formatDuration(guide.minutes), guide.level],
    art: (
      <GestureArt
        {...TOOL_OG_ART}
        of={{ species: guide.species.slug, plate: guide.plate }}
        width={390}
        height={height}
      />
    ),
  });
}
