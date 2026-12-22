import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getCutSection } from "@/lib/cuts";
import { fr } from "@/lib/format";
import { breadcrumb, graph, organization, pageList, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { getTool, hub } from "@/lib/tools";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { GestureList } from "@/components/tools/gesture-list";

const tool = getTool("decoupe");
const { category, gestures, upcoming } = getCutSection("poisson");

export const metadata: Metadata = {
  title: metaTitle(category.seoTitle),
  description: category.description,
  keywords: category.keywords,
  alternates: { canonical: category.path },
  openGraph: { title: category.seoTitle, description: category.description, url: category.path },
  twitter: { card: "summary_large_image", title: category.seoTitle, description: category.description },
};

const crumbs = [
  { name: "Accueil", path: "/" },
  { name: hub.name, path: hub.path },
  { name: tool.name, path: tool.path },
  { name: category.name, path: category.path },
];

/** The words of the trade, in the order the gestures are done. */
const GLOSSARY: Array<[string, string]> = [
  [
    "Habiller",
    "Préparer le poisson entier avant de le cuire ou de le lever : l’écailler, l’ébarber, le vider, le rincer. Le poissonnier le fait sur demande.",
  ],
  ["Écailler", "Retirer les écailles en grattant la peau de la queue vers la tête."],
  ["Ébarber", "Couper les nageoires aux ciseaux, au ras du corps."],
  ["Vider", "Retirer les viscères par le ventre, puis les ouïes, et rincer la cavité à l’eau froide."],
  [
    "Lever les filets",
    "Séparer la chair de l’arête centrale. Un poisson rond donne deux filets, un poisson plat en donne quatre.",
  ],
  [
    "Parer",
    "Retirer du filet ce qui ne se sert pas, comme la bordure ventrale et la base des nageoires, pour lui donner des bords nets. Les chutes s’appellent les parures.",
  ],
  ["Désarêter", "Retirer une à une, à la pince, les arêtes restées dans le filet."],
  ["Lever la peau", "Glisser la lame à plat entre la chair et la peau pour les séparer."],
  [
    "Pavé",
    "Morceau épais taillé en travers du filet, le plus souvent au milieu, là où la hauteur est régulière. Avec ou sans peau.",
  ],
  [
    "Effeuiller",
    "Séparer à la main les feuillets d’un poisson cuit, comme le cabillaud ou la morue, en retirant les arêtes au passage.",
  ],
  ["Fumet", "Bouillon court tiré des arêtes, des têtes et des parures, base des sauces de poisson."],
];

const KIT: Array<[string, string]> = [
  ["Couteau filet de sole", "Une lame fine, longue et souple, qui plie pour suivre les arêtes. Très bien affûtée."],
  ["Pince à désarêter", "Des mors plats et larges, qui serrent l’arête sans la casser."],
  ["Planche stable", "Assez longue pour le poisson entier, posée sur un linge humide pour qu’elle ne glisse pas."],
];

export default function FishCutPage() {
  const data = graph(
    website(),
    organization(),
    webPage({
      path: category.path,
      name: category.seoTitle,
      description: category.description,
      type: "CollectionPage",
      primaryImage: `${category.path}/opengraph-image`,
      breadcrumbId: absoluteUrl(`${category.path}#breadcrumb`),
      datePublished: category.datePublished,
      dateModified: category.dateModified,
    }),
    breadcrumb(category.path, crumbs),
    pageList(
      category.path,
      "Les gestes de la découpe du poisson",
      gestures.map((g) => ({ name: g.title, path: g.path })),
    ),
  );

  return (
    <PageTransition>
      <JsonLd data={data} />
      <article className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))] pb-[clamp(5rem,14vh,10rem)]">
        <Breadcrumbs items={crumbs} />
        <p className="intro-fade mt-10 text-eyebrow text-ink" style={{ "--d": "60ms" } as CSSProperties}>
          Découpe · les gestes du poissonnier
        </p>
        <h1 className="mt-5 text-display">
          {["Découper", "un"].map((word, i) => (
            <span key={i}>
              <span className="intro-word" style={{ "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </span>
          ))}
          {/* The full stop never wraps alone. */}
          <span className="whitespace-nowrap">
            <span className="intro-word serif-accent text-ink" style={{ "--i": 2 } as CSSProperties}>
              poisson
            </span>
            <span className="intro-word" style={{ "--i": 3 } as CSSProperties}>
              .
            </span>
          </span>
        </h1>
        <p className="intro-fade mt-6 max-w-2xl text-lede text-fg-2" style={{ "--d": "380ms" } as CSSProperties}>
          {fr(
            "Les gestes du poissonnier, montrés sur un poisson en trois dimensions que l’on tourne du doigt. Chaque étape a son texte, son couteau et ses repères, et l’on peut afficher les arêtes pour voir où passe la lame.",
          )}
        </p>

        {/* ---------------------------------------------------------------- */}
        {/* The gestures                                                      */}
        {/* ---------------------------------------------------------------- */}
        <section aria-labelledby="gestes-title" className="mt-[clamp(3rem,8vh,5rem)]">
          <div className="flex items-end justify-between gap-4">
            <h2 id="gestes-title" className="text-headline">
              Les gestes
            </h2>
            <p className="font-mono text-[0.8125rem] text-fg-3">
              {gestures.length} sur la planche, {upcoming.length} en préparation
            </p>
          </div>
          <div className="mt-6">
            <GestureList gestures={gestures} upcoming={upcoming} />
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* The words and the tools                                           */}
        {/* ---------------------------------------------------------------- */}
        <section aria-labelledby="mots-title" className="mt-[clamp(4rem,10vh,7rem)] grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Lexique</p>
            <h2 id="mots-title" className="mt-3 text-headline">
              Les mots du métier.
            </h2>
            <p className="mt-5 max-w-sm text-body text-fg-2">
              {fr(
                "Les recettes et les poissonniers emploient les mêmes : autant les connaître avant de passer commande.",
              )}
            </p>
          </div>
          <dl className="border-t-2 border-fg md:col-span-8">
            {GLOSSARY.map(([term, definition]) => (
              <div
                key={term}
                className="grid gap-x-8 gap-y-1 border-b border-line-strong py-5 sm:grid-cols-[12rem_1fr]"
              >
                <dt className="font-display text-[1.375rem] leading-snug [font-weight:calc(440+var(--dw))] tracking-[-0.01em]">
                  {term}
                </dt>
                <dd className="text-[1.0625rem] leading-relaxed text-fg-2">{fr(definition)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="tiroir-title" className="mt-[clamp(4rem,10vh,7rem)] grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Matériel</p>
            <h2 id="tiroir-title" className="mt-3 text-headline">
              Dans le tiroir.
            </h2>
          </div>
          <ul className="grid gap-8 sm:grid-cols-3 md:col-span-8">
            {KIT.map(([name, why]) => (
              <li key={name} className="border-t-2 border-fg pt-5">
                <h3 className="text-[1.1875rem] leading-tight font-semibold">{name}</h3>
                <p className="mt-2 text-[1rem] leading-relaxed text-fg-2">{fr(why)}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-[clamp(3rem,8vh,5rem)]">
          <Link href={tool.path} className="link-arrow" transitionTypes={["nav-back"]}>
            Tous les gestes de découpe <ArrowRight size={18} />
          </Link>
        </p>
      </article>
    </PageTransition>
  );
}
