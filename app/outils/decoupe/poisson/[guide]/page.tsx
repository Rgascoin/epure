import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { fishGuidePath, fishGuides, getFishGuide, upcomingFishGuides } from "@/lib/fish/guide";
import { capitalize, formatDateFr, formatDuration, fr } from "@/lib/format";
import { getRecipe } from "@/lib/recipes";
import { breadcrumb, faqSchema, graph, howToSchema, organization, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { getCutCategory, getTool, hub, TIMER_PATH } from "@/lib/tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq";
import { FishGuide } from "@/components/gestes/fish-guide";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { RecipeCard } from "@/components/recipe-card";

const tool = getTool("decoupe");
const category = getCutCategory("poisson");

export function generateStaticParams() {
  return fishGuides.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/outils/decoupe/poisson/[guide]">): Promise<Metadata> {
  const { guide: slug } = await params;
  const guide = getFishGuide(slug);
  if (!guide) return {};
  const path = fishGuidePath(guide);
  return {
    title: metaTitle(guide.seoTitle),
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: guide.seoTitle,
      description: guide.description,
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      section: category.title,
      tags: guide.keywords,
    },
    twitter: { card: "summary_large_image", title: guide.seoTitle, description: guide.description },
  };
}

export default async function FishGuidePage({ params }: PageProps<"/outils/decoupe/poisson/[guide]">) {
  const { guide: slug } = await params;
  const guide = getFishGuide(slug);
  if (!guide) notFound();
  const path = fishGuidePath(guide);

  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: hub.name, path: hub.path },
    { name: tool.name, path: tool.path },
    { name: category.name, path: category.path },
    { name: guide.title, path },
  ];
  const data = graph(
    website(),
    organization(),
    webPage({
      path,
      name: guide.seoTitle,
      description: guide.description,
      primaryImage: `${path}/opengraph-image`,
      breadcrumbId: absoluteUrl(`${path}#breadcrumb`),
      speakable: ["#en-bref"],
      datePublished: guide.datePublished,
      dateModified: guide.dateModified,
    }),
    breadcrumb(path, crumbs),
    howToSchema(path, guide),
    faqSchema(path, guide.faq),
  );

  // A recipe may call for several gestures of the guide: it is listed once.
  const linked = [...new Set(guide.recipes.map((r) => r.slug))].flatMap((s) => getRecipe(s) ?? []);
  const others = fishGuides.filter((g) => g !== guide);

  return (
    <PageTransition>
      <JsonLd data={data} />
      <article className="pb-[clamp(4rem,12vh,8rem)]">
        <header className="container-page grid gap-10 pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))] lg:grid-cols-12 lg:items-end lg:gap-x-16">
          <div className="lg:col-span-7">
            <Breadcrumbs items={crumbs} />
            <p className="intro-fade mt-10 text-eyebrow text-ink" style={{ "--d": "60ms" } as CSSProperties}>
              Geste en 3D · {guide.species.name.toLowerCase()}
            </p>
            <h1 className="mt-5 text-display text-balance">
              {guide.title.split(" ").map((word, i) => (
                <span key={i}>
                  <span className="intro-word" style={{ "--i": i } as CSSProperties}>
                    {word}
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p
              className="intro-fade mt-4 serif-accent text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight text-fg-2"
              style={{ "--d": "380ms" } as CSSProperties}
            >
              {guide.tagline}
            </p>
            <dl
              className="intro-fade mt-9 grid max-w-2xl grid-cols-2 gap-y-4 border-y-2 border-dotted border-line-strong py-3 sm:grid-cols-4"
              style={{ "--d": "480ms" } as CSSProperties}
            >
              {[
                ["Pour", guide.supply],
                ["En tout", formatDuration(guide.minutes)],
                ["Niveau", guide.level],
                ["Outils", capitalize(guide.tools.slice(0, 2).join(", ").toLowerCase())],
              ].map(([k, v]) => (
                <div key={k} className="pr-3">
                  <dt className="font-mono text-[0.75rem] tracking-wider text-fg-3 uppercase">{k}</dt>
                  <dd className="mt-1 font-semibold">{fr(v)}</dd>
                </div>
              ))}
            </dl>
            <p className="intro-fade mt-8" style={{ "--d": "580ms" } as CSSProperties} data-print="hide">
              <a href="#geste" className="btn btn-accent">
                Voir le geste
              </a>
            </p>
          </div>

          <section
            id="en-bref"
            aria-labelledby="en-bref-title"
            className="intro-fade relative rotate-[-0.6deg] rounded-[4px] bg-tint px-6 pt-8 pb-6 shadow-[var(--shadow-card)] md:px-8 lg:col-span-5"
            style={{ "--d": "640ms" } as CSSProperties}
          >
            <span
              aria-hidden
              className="absolute -top-3 left-8 h-6 w-24 rotate-[-3deg] bg-[#e8dcc4]/85 shadow-sm dark:bg-[#4a4034]/85"
            />
            <h2 id="en-bref-title" className="hand text-[1.75rem] text-ink">
              En bref
            </h2>
            <p className="mt-2 text-[1.0625rem] leading-[1.6] text-fg">{fr(guide.summary)}</p>
          </section>
        </header>

        <div id="geste" className="mt-[clamp(3rem,8vh,5rem)] scroll-mt-[calc(var(--header-h)+1rem)]">
          <FishGuide guide={guide} number={fishGuides.indexOf(guide) + 1} />
        </div>

        {linked.length > 0 && (
          <section className="container-page mt-[clamp(4rem,12vh,8rem)]" aria-labelledby="recettes-title">
            <p className="text-eyebrow text-fg-3">Dans le carnet</p>
            <h2 id="recettes-title" className="mt-3 text-headline">
              Des recettes pour s’en servir.
            </h2>
            <p className="mt-4 max-w-2xl text-body text-fg-2">{fr(guide.recipesNote)}</p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {linked.map((recipe) => (
                <li key={recipe.slug}>
                  <RecipeCard recipe={recipe} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-[clamp(4rem,12vh,8rem)]">
          <FaqSection faq={guide.faq} heading="Avant de sortir le couteau." />
        </div>

        <section
          className="container-page mt-[clamp(4rem,12vh,8rem)] grid gap-10 md:grid-cols-12"
          aria-labelledby="suite-title"
        >
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Sur la planche</p>
            <h2 id="suite-title" className="mt-3 text-title">
              Les autres gestes
            </h2>
          </div>
          <div className="md:col-span-8">
            <ul className="border-t-2 border-fg">
              {others.map((g) => (
                <li key={g.slug} className="border-b border-line-strong">
                  <Link
                    href={fishGuidePath(g) as Route}
                    className="group flex items-center justify-between gap-x-6 py-4 transition-colors hover:text-ink"
                  >
                    <span>
                      <span className="font-semibold">{g.title}</span>
                      <span className="block text-fg-2 sm:ml-3 sm:inline">{g.tagline}</span>
                    </span>
                    <ArrowRight size={18} />
                  </Link>
                </li>
              ))}
              {upcomingFishGuides.map((g) => (
                <li
                  key={g.gesture}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4"
                >
                  <span>
                    <span className="font-semibold">{g.gesture}</span>
                    <span className="ml-3 text-fg-2">{g.detail}</span>
                  </span>
                  <span className="font-mono text-[0.8125rem] text-fg-3">en préparation</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href={category.path} className="link-arrow" transitionTypes={["nav-back"]}>
                Le lexique et le matériel <ArrowRight size={18} />
              </Link>
              <Link href={TIMER_PATH as Route} className="link-arrow">
                Le minuteur, pour la cuisson <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <div className="container-page mt-[clamp(4rem,12vh,8rem)] font-mono text-[0.8125rem] text-fg-3">
          <p>
            Rédigé par{" "}
            <Link href="/a-propos" className="text-fg-2 underline underline-offset-2">
              la rédaction d’Épure
            </Link>{" "}
            · publié le <time dateTime={guide.datePublished}>{formatDateFr(guide.datePublished)}</time> · revu le{" "}
            <time dateTime={guide.dateModified}>{formatDateFr(guide.dateModified)}</time>
          </p>
        </div>
      </article>
    </PageTransition>
  );
}
