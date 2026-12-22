import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { capitalize, fr } from "@/lib/format";
import { breadcrumb, faqSchema, graph, organization, pageList, webAppSchema, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { hub } from "@/lib/tools";
import { allDishWines, cardOf, mentions } from "@/lib/wine";
import { dishPathOf } from "@/lib/wine/card";
import { rules, wineFaq, wineSources, wineTool } from "@/lib/wine/content";
import { families, family } from "@/lib/wine/families";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqSection } from "@/components/faq";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { FamilyCard } from "@/components/wine/family-card";
import { PairingTool } from "@/components/wine/pairing-tool";
import { Moderation } from "@/components/wine/zero";

export const metadata: Metadata = {
  title: metaTitle(wineTool.seoTitle),
  description: wineTool.description,
  alternates: { canonical: wineTool.path },
  openGraph: { title: wineTool.seoTitle, description: wineTool.description, url: wineTool.path },
  twitter: { card: "summary_large_image", title: wineTool.seoTitle, description: wineTool.description },
};

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: hub.name, path: hub.path },
  { name: wineTool.name, path: wineTool.path },
];

export default function WinePage() {
  const dishes = allDishWines().map(cardOf);
  const data = graph(
    website(),
    organization(),
    webPage({
      path: wineTool.path,
      name: wineTool.seoTitle,
      description: wineTool.description,
      breadcrumbId: absoluteUrl(`${wineTool.path}#breadcrumb`),
    }),
    breadcrumb(wineTool.path, crumbs),
    webAppSchema({
      path: wineTool.path,
      name: "Accordeur de vins Épure",
      description: wineTool.description,
      features: rules.map((r) => `${r.title} : ${r.text}`),
      datePublished: wineTool.datePublished,
      dateModified: wineTool.dateModified,
    }),
    pageList(
      wineTool.path,
      "Quel vin avec quel plat",
      dishes.map((d) => ({ name: `Quel vin avec ${d.phrase} ?`, path: dishPathOf(d.slug) })),
    ),
    faqSchema(wineTool.path, wineFaq),
  );

  return (
    <PageTransition>
      <JsonLd data={data} />
      <article className="pb-[clamp(3rem,8vh,5rem)]">
        <header className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))]">
          <Breadcrumbs items={crumbs} />
          <p className="intro-fade mt-10 text-eyebrow text-ink" style={{ "--d": "60ms" } as CSSProperties}>
            Outil · accords mets et vins
          </p>
          <h1 className="mt-5 text-display">
            <span className="intro-word" style={{ "--i": 0 } as CSSProperties}>
              Accordeur
            </span>{" "}
            <span className="whitespace-nowrap">
              <span className="intro-word" style={{ "--i": 1 } as CSSProperties}>
                de
              </span>{" "}
              <span className="intro-word serif-accent text-ink" style={{ "--i": 2 } as CSSProperties}>
                vins
              </span>
              <span className="intro-word" style={{ "--i": 3 } as CSSProperties}>
                .
              </span>
            </span>
          </h1>
          <p className="intro-fade mt-6 max-w-2xl text-lede text-fg-2" style={{ "--d": "380ms" } as CSSProperties}>
            {fr(
              "Partez d’un plat du carnet ou d’un vin. L’accordeur explique pourquoi les goûts s’accordent ou se gênent, et donne pour chaque plat une boisson sans alcool.",
            )}
          </p>
        </header>

        <div className="mt-[clamp(2rem,5vh,3.5rem)]">
          <PairingTool dishes={dishes} mentions={mentions()} />
        </div>
        <div className="container-page mt-10">
          <Moderation long className="max-w-3xl border-l-2 border-accent pl-5" />
        </div>

        <section aria-labelledby="gamme" className="container-page mt-[clamp(4rem,12vh,8rem)]">
          <p className="text-eyebrow text-fg-3">Le nuancier</p>
          <h2 id="gamme" className="mt-3 max-w-[16ch] text-headline">
            Dix familles, chacune sa couleur.
          </h2>
          <p className="mt-5 max-w-2xl text-body text-fg-2">
            {fr(
              "Il y a des centaines d’appellations, et personne ne les retient toutes. Une famille dit ce que le vin fait dans la bouche, et les noms viennent se ranger derrière.",
            )}
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-5">
            {families.map((f) => (
              <li key={f.slug}>
                <FamilyCard family={f} />
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="regles"
          className="container-page mt-[clamp(4rem,12vh,8rem)] grid gap-10 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Pourquoi ça marche</p>
            <h2 id="regles" className="mt-3 text-headline">
              Marier les <span className="serif-accent text-ink">goûts</span>.
            </h2>
          </div>
          <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2 md:col-span-8">
            {rules.map((r, i) => (
              <li key={r.title} className="border-t-2 border-fg pt-4">
                <span className="font-mono text-[0.8125rem] text-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-[1.4375rem] leading-tight [font-weight:calc(450+var(--dw))]">
                  {r.title}
                </h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-fg-2">{fr(r.text)}</p>
                <Link href={dishPathOf(r.slug)} className="link-arrow mt-3 text-[0.9375rem]">
                  {r.example} <ArrowRight size={16} />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="plats"
          className="container-page mt-[clamp(4rem,12vh,8rem)] grid gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Dans le carnet</p>
            <h2 id="plats" className="mt-3 text-headline">
              Quel vin avec…
            </h2>
          </div>
          <ul className="grid gap-x-10 border-t-2 border-fg sm:grid-cols-2 md:col-span-8">
            {dishes.map((d) => (
              <li key={d.slug} className="border-b border-line-strong">
                <Link href={dishPathOf(d.slug)} className="group block py-3.5">
                  <span className="font-semibold underline-offset-4 group-hover:underline">{capitalize(d.phrase)}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-fg-2">
                    {family(d.pick).name}
                    {d.named.length > 0 && `, ${d.named.slice(0, 2).join(" ou ")}`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-[clamp(4rem,12vh,8rem)]">
          <FaqSection faq={wineFaq} heading="Ce qu’on se demande." />
        </div>

        <section aria-labelledby="sources" className="container-page mt-[clamp(3rem,8vh,5rem)]">
          <h2 id="sources" className="text-eyebrow text-fg-3">
            Sources
          </h2>
          <ul className="mt-4 max-w-3xl space-y-2 text-[0.9375rem] leading-relaxed text-fg-2">
            {wineSources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  rel="noopener"
                  className="underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                >
                  {fr(s.label)}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-fg-2">
            {fr(
              "Les niveaux (acidité, tanins, corps) sont notre appréciation, pour comparer les familles entre elles. Ce ne sont pas des mesures.",
            )}
          </p>
        </section>
      </article>
    </PageTransition>
  );
}
