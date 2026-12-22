import type { Metadata } from "next";
import { NotebookView } from "@/components/notebook/shelf";

export const metadata: Metadata = {
  title: "Pas de réseau",
  description: "Les recettes de votre carnet restent lisibles sans connexion.",
  robots: { index: false, follow: false },
};

/** What the service worker (public/sw.js) shows in place of a page it does not have. */
export default function OfflinePage() {
  return (
    <section className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,7vh,5rem))] pb-[clamp(5rem,14vh,9rem)]">
      <h1 className="text-display">
        Pas de <span className="serif-accent text-ink">réseau</span>.
      </h1>
      <p className="mt-5 mb-12 max-w-2xl text-lede text-fg-2">
        Cette page n’est pas gardée sur votre appareil. Les recettes de votre carnet et les dernières ouvertes, si.
      </p>
      <NotebookView empty={null} />
    </section>
  );
}
