import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cutSections } from "@/lib/cuts";
import { fr } from "@/lib/format";
import { breadcrumb, graph, organization, pageList, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { getTool, hub, TIMER_PATH } from "@/lib/tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { GestureList } from "@/components/tools/gesture-list";

const tool = getTool("decoupe");

export const metadata: Metadata = {
  title: metaTitle(tool.seoTitle),
  description: tool.description,
  keywords: tool.keywords,
  alternates: { canonical: tool.path },
  openGraph: { title: tool.seoTitle, description: tool.description, url: tool.path },
  twitter: { card: "summary_large_image", title: tool.seoTitle, description: tool.description },
};

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: hub.name, path: hub.path },
  { name: tool.name, path: tool.path },
];

/** « Découpe »: every category, with its gestures one click away. */
export default function CutToolPage() {
  const data = graph(
    website(),
    organization(),
    webPage({
      path: tool.path,
      name: tool.seoTitle,
      description: tool.description,
      type: "CollectionPage",
      primaryImage: `${tool.path}/opengraph-image`,
      breadcrumbId: absoluteUrl(`${tool.path}#breadcrumb`),
      datePublished: tool.datePublished,
      dateModified: tool.dateModified,
    }),
    breadcrumb(tool.path, crumbs),
    pageList(
      tool.path,
      "Les gestes de découpe",
      cutSections.flatMap((s) => [
        { name: s.category.title, path: s.category.path },
        ...s.gestures.map((g) => ({ name: g.title, path: g.path })),
      ]),
    ),
  );

  return (
    <PageTransition>
      <JsonLd data={data} />
      <article className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))] pb-[clamp(5rem,14vh,10rem)]">
        <Breadcrumbs items={crumbs} />
        <p className="intro-fade mt-10 text-eyebrow text-ink" style={{ "--d": "60ms" } as CSSProperties}>
          Outil · le geste en 3D
        </p>
        <h1 className="mt-5 text-display">
          {["Les", "gestes", "de"].map((word, i) => (
            <span key={i}>
              <span className="intro-word" style={{ "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </span>
          ))}
          {/* The full stop never wraps alone. */}
          <span className="whitespace-nowrap">
            <span className="intro-word serif-accent text-ink" style={{ "--i": 3 } as CSSProperties}>
              découpe
            </span>
            <span className="intro-word" style={{ "--i": 4 } as CSSProperties}>
              .
            </span>
          </span>
        </h1>
        <p className="intro-fade mt-6 max-w-2xl text-lede text-fg-2" style={{ "--d": "380ms" } as CSSProperties}>
          {fr(
            "Chaque geste est montré en trois dimensions, sur une planche que l’on tourne du doigt : le couteau indique où passer, et chaque étape a son texte et ses repères. On commence par le poisson.",
          )}
        </p>

        {cutSections.map(({ category, gestures, upcoming }) => (
          <section key={category.slug} aria-labelledby={`${category.slug}-title`} className="mt-[clamp(3rem,8vh,5rem)]">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <div>
                <p className="text-eyebrow text-fg-3">{category.hook}</p>
                <h2 id={`${category.slug}-title`} className="mt-3 text-headline">
                  {category.name}
                </h2>
              </div>
              <Link href={category.path} className="link-arrow" transitionTypes={["nav-forward"]}>
                Le lexique et le matériel <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-6">
              <GestureList gestures={gestures} upcoming={upcoming} />
            </div>
          </section>
        ))}

        <div className="mt-[clamp(3rem,8vh,5rem)] flex flex-wrap gap-x-8 gap-y-3">
          <Link href={hub.path} className="link-arrow" transitionTypes={["nav-back"]}>
            Tous les outils <ArrowRight size={18} />
          </Link>
          <Link href={TIMER_PATH} className="link-arrow">
            Le minuteur, pour la cuisson <ArrowRight size={18} />
          </Link>
        </div>
      </article>
    </PageTransition>
  );
}
