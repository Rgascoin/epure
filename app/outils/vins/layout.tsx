import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { previewOnly } from "@/lib/wine/gate";

/** Mock-ups: never indexed, and absent from the production site (lib/wine/gate.ts). */
export const metadata: Metadata = {
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function WineLayout({ children }: { children: ReactNode }) {
  previewOnly();
  return (
    <>
      {children}
      <p className="container-page pb-8" data-print="hide">
        <Link
          href="/outils/vins/maquettes"
          className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-dashed border-line-strong px-4 font-mono text-[0.8125rem] text-fg-2 hover:border-fg hover:text-fg"
        >
          Maquette · tout voir
        </Link>
      </p>
    </>
  );
}
