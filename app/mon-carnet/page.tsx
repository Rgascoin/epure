import type { Metadata } from "next";
import Link from "next/link";
import { fr } from "@/lib/format";
import { PageTransition } from "@/components/page-transition";
import { NotebookView } from "@/components/notebook/shelf";
import { ArrowRight, Bookmark } from "@/components/icons";

const title = "Mon carnet";
const description =
  "Les recettes que vous gardez et celles que vous avez ouvertes récemment, dans ce navigateur, sans compte.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mon-carnet" },
  // The same empty page for everyone but its reader.
  robots: { index: false, follow: true },
};

export default function NotebookPage() {
  return (
    <PageTransition>
      <section className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,7vh,5rem))] pb-[clamp(5rem,14vh,9rem)]">
        <h1 className="text-display">
          Mon <span className="serif-accent text-ink">carnet</span>.
        </h1>
        <p className="mt-5 mb-12 max-w-2xl text-lede text-fg-2">{fr(description)}</p>
        <NotebookView
          empty={
            <div className="max-w-xl rounded-[var(--radius-card)] border-2 border-dashed border-line-strong p-8">
              <p className="font-display text-[1.75rem] leading-tight [font-weight:calc(400+var(--dw))]">
                Rien de gardé pour l’instant.
              </p>
              <p className="mt-3 text-fg-2">
                Touchez le marque-page <Bookmark size={16} className="inline align-[-0.15em]" /> d’une recette pour la
                retrouver ici.
              </p>
              <Link href="/recettes" className="btn btn-primary mt-6">
                Voir les recettes <ArrowRight size={18} />
              </Link>
            </div>
          }
        />
        <p className="mt-14 max-w-2xl text-[0.9375rem] leading-relaxed text-fg-3">
          {fr(
            "Rien n’est envoyé : la liste reste dans ce navigateur et ne suit pas d’un appareil à l’autre. Safari peut l’effacer après sept jours d’utilisation sans visite du site. Les recettes gardées et les dernières ouvertes se relisent aussi sans réseau.",
          )}
        </p>
      </section>
    </PageTransition>
  );
}
