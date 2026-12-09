import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { fr } from "@/lib/format";
import { breadcrumb, faqSchema, graph, organization, webAppSchema, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { timerFaq, timerFeatures } from "@/lib/timer-faq";
import { EGG_PRESETS, QUICK_MINUTES, recipePresets } from "@/lib/timer-presets";
import { FISH_PATH, getTool, hub } from "@/lib/tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { TimerBoard } from "@/components/timers/timer-board";

const tool = getTool("minuteur");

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

export default function TimerPage() {
  const data = graph(
    website(),
    organization(),
    webPage({
      path: tool.path,
      name: tool.seoTitle,
      description: tool.description,
      primaryImage: `${tool.path}/opengraph-image`,
      breadcrumbId: absoluteUrl(`${tool.path}#breadcrumb`),
      datePublished: tool.datePublished,
      dateModified: tool.dateModified,
    }),
    breadcrumb(tool.path, crumbs),
    webAppSchema({
      path: tool.path,
      name: "Minuteur de cuisine Épure",
      description: tool.description,
      features: timerFeatures.map(([title, text]) => `${title} : ${text}`),
      datePublished: tool.datePublished,
      dateModified: tool.dateModified,
    }),
    faqSchema(tool.path, timerFaq),
  );

  return (
    <PageTransition>
      <JsonLd data={data} />
      <article className="pb-[clamp(4rem,12vh,8rem)]">
        <header className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))]">
          <Breadcrumbs items={crumbs} />
          <p className="intro-fade mt-10 text-eyebrow text-ink" style={{ "--d": "60ms" } as CSSProperties}>
            Outil · en ligne, sans rien installer
          </p>
          <h1 className="mt-5 text-display">
            {["Minuteur", "de"].map((word, i) => (
              <span key={i}>
                <span className="intro-word" style={{ "--i": i } as CSSProperties}>
                  {word}
                </span>{" "}
              </span>
            ))}
            {/* The full stop never wraps alone. */}
            <span className="whitespace-nowrap">
              <span className="intro-word serif-accent text-ink" style={{ "--i": 2 } as CSSProperties}>
                cuisine
              </span>
              <span className="intro-word" style={{ "--i": 3 } as CSSProperties}>
                .
              </span>
            </span>
          </h1>
          <p className="intro-fade mt-6 max-w-2xl text-lede text-fg-2" style={{ "--d": "380ms" } as CSSProperties}>
            {fr(
              "Un minuteur par casserole. Touchez une durée, il part ; donnez-lui un nom si vous en lancez plusieurs. Il sonne à l’heure, même quand vous lisez autre chose.",
            )}
          </p>
        </header>

        <div className="mt-[clamp(2.5rem,6vh,4rem)]">
          <TimerBoard quick={QUICK_MINUTES} eggs={EGG_PRESETS} fromRecipes={recipePresets()} />
        </div>

        <section
          aria-labelledby="fait-title"
          className="container-page mt-[clamp(4rem,12vh,8rem)] grid gap-10 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Mode d’emploi</p>
            <h2 id="fait-title" className="mt-3 text-headline">
              Ce qu’il fait.
            </h2>
          </div>
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 md:col-span-8">
            {timerFeatures.map(([title, text]) => (
              <li key={title} className="border-t-2 border-fg pt-5">
                <h3 className="text-[1.1875rem] leading-tight font-semibold">{title}</h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-fg-2">{fr(text)}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-[clamp(4rem,12vh,8rem)]">
          <FaqSection faq={timerFaq} heading="Avant de lancer." />
        </div>

        <div className="container-page mt-[clamp(4rem,12vh,8rem)] flex flex-wrap gap-x-8 gap-y-3">
          <Link href={hub.path} className="link-arrow" transitionTypes={["nav-back"]}>
            Tous les outils <ArrowRight size={18} />
          </Link>
          <Link href={FISH_PATH} className="link-arrow">
            La découpe du poisson, en 3D <ArrowRight size={18} />
          </Link>
          <Link href="/recettes" className="link-arrow">
            Les recettes, avec leurs minuteurs <ArrowRight size={18} />
          </Link>
        </div>
      </article>
    </PageTransition>
  );
}
