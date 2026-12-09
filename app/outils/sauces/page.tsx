import type { Metadata, Route } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { fr, ingredientPhrase } from "@/lib/format";
import { categoryBySlug, categoryPath } from "@/lib/recipes";
import { labHref, namedSauces } from "@/lib/sauce-lab";
import { labFaq, labFeatures } from "@/lib/sauce-lab-faq";
import { labSauces } from "@/lib/sauces";
import { breadcrumb, faqSchema, graph, organization, pageList, webAppSchema, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { getTool, hub } from "@/lib/tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { SauceLab } from "@/components/tools/sauce-lab";

const tool = getTool("sauces");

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

export default function SauceLabPage() {
  const sauces = labSauces();
  const category = categoryBySlug("sauces")!;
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
      name: "Labo des sauces Épure",
      description: tool.description,
      features: labFeatures.map(([title, text]) => `${title} : ${text}`),
      datePublished: tool.datePublished,
      dateModified: tool.dateModified,
    }),
    pageList(
      tool.path,
      "Les sauces de base du labo",
      sauces.map((s) => ({ name: s.title, path: s.path })),
    ),
    faqSchema(tool.path, labFaq),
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
            {["Labo", "des"].map((word, i) => (
              <span key={i}>
                <span className="intro-word" style={{ "--i": i } as CSSProperties}>
                  {word}
                </span>{" "}
              </span>
            ))}
            {/* The full stop never wraps alone. */}
            <span className="whitespace-nowrap">
              <span className="intro-word serif-accent text-ink" style={{ "--i": 2 } as CSSProperties}>
                sauces
              </span>
              <span className="intro-word" style={{ "--i": 3 } as CSSProperties}>
                .
              </span>
            </span>
          </h1>
          <p className="intro-fade mt-6 max-w-2xl text-lede text-fg-2" style={{ "--d": "380ms" } as CSSProperties}>
            {fr(
              "Choisissez une sauce du carnet, réglez-la, ajoutez ce que vous avez. Le labo dit quelle sauce vous obtenez, avec ses quantités et ce qui change dans le geste.",
            )}
          </p>
        </header>

        <div className="mt-[clamp(2.5rem,6vh,4rem)]">
          {sauces.length ? (
            <SauceLab sauces={sauces} />
          ) : (
            <p className="container-page text-body text-fg-2">Les sauces arrivent.</p>
          )}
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
            {labFeatures.map(([title, text]) => (
              <li key={title} className="border-t-2 border-fg pt-5">
                <h3 className="text-[1.1875rem] leading-tight font-semibold">{title}</h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-fg-2">{fr(text)}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Every sauce the lab can name, written out: readable without the tool, and by search engines. */}
        <section aria-labelledby="toutes-title" className="container-page mt-[clamp(4rem,12vh,8rem)]">
          <p className="text-eyebrow text-fg-3">Sur la paillasse</p>
          <h2 id="toutes-title" className="mt-3 max-w-[18ch] text-headline">
            Toutes les sauces du labo.
          </h2>
          <div className="mt-12 space-y-14">
            {sauces.map((s) => (
              <section key={s.slug} aria-labelledby={`labo-${s.slug}`} className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3
                    id={`labo-${s.slug}`}
                    className="font-display text-[1.75rem] leading-[1.05] [font-weight:calc(440+var(--dw))] tracking-[-0.02em]"
                  >
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] text-fg-2">
                    {fr(
                      `${s.lab.dial.label} : ${s.lab.dial.steps.map((d) => d.label).join(", ")}. La recette donne ${s.lab.makes}.`,
                    )}
                  </p>
                  <p className="mt-4 flex flex-col items-start gap-2">
                    <Link href={labHref(s.slug) as Route} className="link-arrow">
                      Ouvrir au labo <ArrowRight size={18} />
                    </Link>
                    <Link href={s.path as Route} className="link-arrow">
                      La recette <ArrowRight size={18} />
                    </Link>
                  </p>
                </div>
                <ul className="border-t-2 border-fg md:col-span-8">
                  {namedSauces(s.lab).map((n) => {
                    const items = s.lab.additions.filter((a) => n.with.includes(a.id)).flatMap((a) => a.items);
                    return (
                      <li key={n.name} className="border-b border-line-strong py-4">
                        <Link
                          href={labHref(s.slug, { additions: n.with }) as Route}
                          className="font-semibold underline-offset-4 hover:underline"
                        >
                          {n.name}
                        </Link>
                        <p className="mt-1 text-[0.9375rem] leading-relaxed text-fg-2">
                          {fr(
                            `${s.title} + ${items.map((it) => ingredientPhrase(it).toLowerCase()).join(", ")}. ${n.text}`,
                          )}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <div className="mt-[clamp(4rem,12vh,8rem)]">
          <FaqSection faq={labFaq} heading="Avant d’expérimenter." />
        </div>

        <div className="container-page mt-[clamp(4rem,12vh,8rem)] flex flex-wrap gap-x-8 gap-y-3">
          <Link href={hub.path} className="link-arrow" transitionTypes={["nav-back"]}>
            Tous les outils <ArrowRight size={18} />
          </Link>
          <Link href={categoryPath(category)} className="link-arrow">
            Les recettes de sauces <ArrowRight size={18} />
          </Link>
          <Link href="/recettes" className="link-arrow">
            Toutes les recettes <ArrowRight size={18} />
          </Link>
        </div>
      </article>
    </PageTransition>
  );
}
