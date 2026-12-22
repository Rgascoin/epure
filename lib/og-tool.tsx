import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { drawJpeg, OG_COLORS, OG_SIZE, OgMark, ogFonts, ogPhotos } from "./og";

/**
 * Open Graph image of a page of the « Outils » section: the title on the
 * left, a drawing on a plate on the right. Same paper, ink and type as the
 * recipe images.
 */
export const toolOgImage = (card: OgCard) => new ImageResponse(toolOgCard(card), { ...OG_SIZE, fonts: ogFonts });

interface OgCard {
  eyebrow: string;
  /** The title, minus its last words… */
  title: string;
  /** …which are set in italic tomato. */
  accent: string;
  facts: string[];
  art: ReactNode;
}

function toolOgCard({ eyebrow, title, accent, facts, art }: OgCard) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: OG_COLORS.paper,
        color: OG_COLORS.ink,
        fontFamily: "Instrument Sans",
        padding: "48px 56px",
        gap: 48,
      }}
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <OgMark size={38} />
          <div style={{ fontFamily: "Fraunces", fontSize: 30, letterSpacing: -1 }}>Épure</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 18, letterSpacing: 2, color: OG_COLORS.tomato }}>{eyebrow.toUpperCase()}</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Fraunces",
              fontSize: 80,
              lineHeight: 1,
              letterSpacing: -2.5,
              marginTop: 16,
            }}
          >
            <span>{title}</span>
            <span style={{ fontStyle: "italic", color: OG_COLORS.tomato }}>{accent}</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 36,
            fontSize: 22,
            borderTop: `2px dashed ${OG_COLORS.ink2}`,
            paddingTop: 16,
          }}
        >
          {facts.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>
      </div>
      <div
        style={{
          width: 440,
          height: 534,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFFDF8",
          border: `2px solid ${OG_COLORS.ink}`,
          borderRadius: "220px 220px 18px 18px",
        }}
      >
        {art}
      </div>
    </div>
  );
}

export const TOOL_OG_ART = { ink: OG_COLORS.ink, accent: OG_COLORS.tomato, paper: "#FFFDF8" };

/** The same card for a page of the site itself: three dishes in place of the drawing. A JPEG, to cache. */
export function pageOgImage({ photos, ...text }: Omit<OgCard, "art"> & { photos: [string, string, string] }) {
  return drawJpeg(
    toolOgCard({
      ...text,
      art: (
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
          {photos.map((slug, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>
            <img
              key={slug}
              src={ogPhotos[slug].square}
              alt=""
              width={122}
              height={i === 1 ? 250 : 200}
              style={{
                width: 122,
                height: i === 1 ? 250 : 200,
                objectFit: "cover",
                borderRadius: "61px 61px 12px 12px",
              }}
            />
          ))}
        </div>
      ),
    }),
  );
}
