import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { capitalize, fr } from "@/lib/format";
import { breadcrumb, graph, organization, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { hub } from "@/lib/tools";
import { allDishWines, mentions } from "@/lib/wine";
import { dishPathOf, familyPathOf } from "@/lib/wine/card";
import { wineTool } from "@/lib/wine/content";
import { wineTraits } from "@/lib/wine/engine";
import { families, familyBySlug } from "@/lib/wine/families";
import type { WineTrait } from "@/lib/wine/types";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { AromaGlass, Swatch } from "@/components/wine/glass";
import { Level } from "@/components/wine/threads";
import { Moderation, ZeroProof } from "@/components/wine/zero";

export const generateStaticParams = () => families.map((f) => ({ famille: f.slug }));

export async function generateMetadata({ params }: PageProps<"/outils/vins/familles/[famille]">): Promise<Metadata> {
  const f = familyBySlug((await params).famille);
  if (!f) return {};
  const { seoTitle: title, description } = f;
  return {
    title: metaTitle(title),
    description,
    alternates: { canonical: familyPathOf(f.slug) },
    openGraph: { type: "article", title, description, url: familyPathOf(f.slug) },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function FamilyPage({ params }: PageProps<"/outils/vins/familles/[famille]">) {
  const f = familyBySlug((await params).famille);
  if (!f) notFound();
  const path = familyPathOf(f.slug);
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: hub.name, path: hub.path },
    { name: wineTool.name, path: wineTool.path },
    { name: f.name, path },
  ];
  const dishes = allDishWines().filter((d) => d.told.includes(f.slug) || d.pick === f.slug);
  const seen = new Set(dishes.map((d) => d.dish.slug));
  const others = mentions().filter((m) => m.families.includes(f.slug) && !seen.has(m.slug));
  const clash = allDishWines().filter((d) => d.dish.avoid.family === f.slug);
  const i = families.indexOf(f);
  const next = families[(i + 1) % families.length];

  return (
    <PageTransition>
      <JsonLd
        data={graph(
          website(),
          organization(),
          webPage({
            path,
            name: f.seoTitle,
            description: f.description,
            breadcrumbId: absoluteUrl(`${path}#breadcrumb`),
          }),
          breadcrumb(path, crumbs),
        )}
      />
      <article className="pb-[clamp(3rem,8vh,5rem)]">
        <header className="container-page grid items-center gap-x-14 gap-y-10 pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Breadcrumbs items={crumbs} />
            <p className="mt-10 text-eyebrow text-ink">
              Famille de vins · {i + 1} sur {families.length}
            </p>
            <h1 className="mt-4 text-display text-balance">{f.name}</h1>
            <p className="mt-3 serif-accent text-[1.5rem] leading-snug text-fg-2">{f.hook}</p>
            <p className="mt-6 text-body text-fg-2">{fr(f.text)}</p>
            <dl className="mt-7 grid grid-cols-2 gap-x-8 gap-y-4 border-y-2 border-fg py-5 sm:grid-cols-4">
              {(Object.keys(wineTraits) as WineTrait[]).map((t) => (
                <div key={t}>
                  <dt className="font-semibold">{wineTraits[t]}</dt>
                  <dd className="mt-1.5">
                    <Level value={f.profile[t]} label={wineTraits[t]} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[1rem] text-fg-2">
              <span className="font-semibold text-fg">À servir&nbsp;:</span> {fr(f.serve)}
            </p>
          </div>
          <div className="lg:col-span-6">
            <AromaGlass family={f} className="lg:max-w-[36rem]" />
          </div>
        </header>

        <section
          aria-labelledby="noms"
          className="container-page mt-[clamp(4rem,10vh,7rem)] grid gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Sur l’étiquette</p>
            <h2 id="noms" className="mt-3 text-headline">
              Quelques appellations.
            </h2>
          </div>
          <ul className="border-t-2 border-fg md:col-span-8">
            {f.examples.map((e) => (
              <li key={e.name} className="border-b border-line-strong py-5">
                <div className="sm:flex sm:items-baseline">
                  <h3 className="font-display text-[1.5rem] leading-tight [font-weight:calc(450+var(--dw))]">
                    {e.name}
                  </h3>
                  <span className="leader max-sm:hidden" />
                  <span className="block shrink-0 font-mono text-[0.8125rem] text-fg-3">
                    {e.region}
                    {e.serve && ` · ${e.serve}`}
                  </span>
                </div>
                {e.aromas.length > 0 && <p className="mt-1.5 hand text-[1.5rem] text-ink">{e.aromas.join(", ")}</p>}
                <p className="mt-1.5 text-[1rem] leading-relaxed text-fg-2">
                  {fr(e.note)}{" "}
                  <a
                    href={e.source.url}
                    rel="noopener"
                    className="text-[0.875rem] text-fg-3 underline underline-offset-4"
                  >
                    {e.source.label}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="table"
          className="container-page mt-[clamp(4rem,10vh,7rem)] grid gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Dans le carnet</p>
            <h2 id="table" className="mt-3 text-headline">
              Avec quels plats.
            </h2>
            {clash.length > 0 && (
              <p className="mt-5 text-[1rem] leading-relaxed text-fg-2">
                <span className="font-semibold text-fg">Pas avec&nbsp;:</span>{" "}
                {clash.map((d) => d.dish.phrase).join(", ")}.
              </p>
            )}
          </div>
          <div className="md:col-span-8">
            <ul className="grid gap-x-10 border-t-2 border-fg sm:grid-cols-2">
              {dishes.map((d) => (
                <li key={d.dish.slug} className="border-b border-line-strong">
                  <Link href={dishPathOf(d.dish.slug)} className="group block py-3.5">
                    <span className="font-semibold underline-offset-4 group-hover:underline">
                      {capitalize(d.dish.phrase)}
                    </span>
                    <span className="mt-0.5 block text-[0.9375rem] text-fg-2">
                      {d.named
                        .filter((n) => n.family === f.slug)
                        .map((n) => n.name)
                        .join(", ") || f.phrase}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {others.length > 0 && (
              <p className="mt-6 text-[1rem] leading-[1.9] text-fg-2">
                <span className="font-semibold text-fg">D’autres recettes en parlent&nbsp;:</span>{" "}
                {others.map((m, k) => (
                  <span key={m.slug}>
                    {k > 0 && ", "}
                    <Link
                      href={`/recettes/${m.slug}`}
                      className="underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                    >
                      {m.title}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
            <ZeroProof {...f.zero} className="mt-8" />
            <Moderation className="mt-6" />
          </div>
        </section>

        <nav
          aria-label="Famille suivante"
          className="container-page mt-[clamp(3rem,8vh,5rem)] flex flex-wrap items-center gap-x-8 gap-y-4 border-t-2 border-fg pt-6"
        >
          <Link
            href={familyPathOf(next.slug)}
            className="inline-flex items-center gap-4 font-display text-[1.5rem] underline-offset-4 hover:underline"
          >
            <Swatch colour={next.colour} className="size-9" /> {next.name} <ArrowRight size={20} />
          </Link>
          <Link href={wineTool.path} className="link-arrow ml-auto" transitionTypes={["nav-back"]}>
            Ouvrir l’accordeur <ArrowRight size={18} />
          </Link>
        </nav>
      </article>
    </PageTransition>
  );
}
