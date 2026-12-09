import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { fr } from "@/lib/format";
import { recipes } from "@/lib/recipes";
import { breadcrumb, graph, organization, pageList, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { hub, tools } from "@/lib/tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { ToolCard } from "@/components/tools/tool-card";

export const metadata: Metadata = {
  title: metaTitle(hub.seoTitle),
  description: hub.description,
  keywords: [...hub.keywords],
  alternates: { canonical: hub.path },
  openGraph: { title: hub.seoTitle, description: hub.description, url: hub.path },
  twitter: { card: "summary_large_image", title: hub.seoTitle, description: hub.description },
};

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: hub.name, path: hub.path },
];

export default function ToolsPage() {
  const data = graph(
    website(),
    organization(),
    webPage({
      path: hub.path,
      name: hub.seoTitle,
      description: hub.description,
      type: "CollectionPage",
      primaryImage: `${hub.path}/opengraph-image`,
      breadcrumbId: absoluteUrl(`${hub.path}#breadcrumb`),
    }),
    breadcrumb(hub.path, crumbs),
    pageList(
      hub.path,
      "Les outils d’Épure",
      tools.map((t) => ({ name: t.name, path: t.path })),
    ),
  );

  return (
    <PageTransition>
      <JsonLd data={data} />
      <section className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))] pb-[clamp(5rem,14vh,10rem)]">
        <Breadcrumbs items={crumbs} />
        <p className="intro-fade mt-10 text-eyebrow text-fg-3" style={{ "--d": "60ms" } as CSSProperties}>
          À côté des recettes
        </p>
        <h1 className="mt-5 max-w-[14ch] text-display">
          {["Les", "outils", "de"].map((word, i) => (
            <span key={i}>
              <span className="intro-word" style={{ "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </span>
          ))}
          {/* The full stop never wraps alone. */}
          <span className="whitespace-nowrap">
            <span className="intro-word serif-accent text-ink" style={{ "--i": 3 } as CSSProperties}>
              cuisine
            </span>
            <span className="intro-word" style={{ "--i": 4 } as CSSProperties}>
              .
            </span>
          </span>
        </h1>
        <p className="intro-fade mt-6 max-w-2xl text-lede text-fg-2" style={{ "--d": "380ms" } as CSSProperties}>
          {fr(
            "Ce qui sert devant la planche ou la casserole, et qui n’est pas une recette. Les outils sont gratuits, sans publicité et sans compte à créer, comme le reste du carnet.",
          )}
        </p>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {tools.map((tool, i) => (
            <li key={tool.slug} className="intro-fade" style={{ "--d": `${480 + i * 90}ms` } as CSSProperties}>
              <ToolCard tool={tool} number={i + 1} />
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(4rem,10vh,7rem)] grid gap-6 border-t-2 border-fg pt-8 md:grid-cols-12">
          <h2 className="text-title md:col-span-4">Et dans les recettes</h2>
          <div className="md:col-span-8">
            <p className="max-w-2xl text-body text-fg-2">
              {fr(
                `Les ${recipes.length} recettes du carnet ont déjà leurs outils : des portions qui se recalculent, un minuteur dans chaque étape qui en demande un, et un mode cuisine plein écran qui garde le téléphone allumé.`,
              )}
            </p>
            <Link href="/recettes" className="link-arrow mt-5">
              Toutes les recettes <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
