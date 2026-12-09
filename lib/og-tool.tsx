import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { OG_COLORS, OG_SIZE, OgMark, ogFonts } from "./og";

/**
 * Open Graph image of a page of the « Outils » section: the title on the
 * left, a drawing on a plate on the right. Same paper, ink and type as the
 * recipe images.
 */
export function toolOgImage({
  eyebrow,
  title,
  accent,
  facts,
  art,
}: {
  eyebrow: string;
  /** The title, minus its last words… */
  title: string;
  /** …which are set in italic tomato. */
  accent: string;
  facts: string[];
  art: ReactNode;
}) {
  return new ImageResponse(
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
    </div>,
    { ...OG_SIZE, fonts: ogFonts },
  );
}

export const TOOL_OG_ART = { ink: OG_COLORS.ink, accent: OG_COLORS.tomato, paper: "#FFFDF8" };
