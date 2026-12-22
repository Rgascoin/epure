import type { Metadata, Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { capitalize, formatDuration, fr } from "@/lib/format";
import { recipePath } from "@/lib/recipes";
import { breadcrumb, graph, organization, webPage, website } from "@/lib/schema";
import { absoluteUrl, metaTitle } from "@/lib/site";
import { hub } from "@/lib/tools";
import { allDishWines, cardOf, winesFor } from "@/lib/wine";
import { dishPathOf } from "@/lib/wine/card";
import { wineTool } from "@/lib/wine/content";
import { applyTweaks, match, matches, wineHref } from "@/lib/wine/engine";
import { family } from "@/lib/wine/families";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { MenuCard } from "@/components/wine/menu-card";
import { Threads } from "@/components/wine/threads";
import { Moderation } from "@/components/wine/zero";

export const generateStaticParams = () => allDishWines().map((d) => ({ plat: d.dish.slug }));

const titleOf = (phrase: string) => `Quel vin avec ${phrase} ?`;
/** « 8 à 12 °C » → « entre 8 et 12 °C ». */
const served = (t: string) => (t.includes(" à ") ? `entre ${t.replace(" à ", " et ")}` : `à ${t}`);
const zeroFirst = (name: string) => `un ${name.split(",")[0].toLowerCase()}`;
const list = (names: string[]) =>
  names.length > 1 ? `${names.slice(0, -1).join(", ")} ou ${names[names.length - 1]}` : (names[0] ?? "");

export async function generateMetadata({ params }: PageProps<"/outils/vins/avec/[plat]">): Promise<Metadata> {
  const d = winesFor((await params).plat);
  if (!d) return {};
  const c = cardOf(d);
  const f = family(c.pick);
  const title = titleOf(c.phrase);
  const description = `Avec ${c.phrase}, ${f.phrase}${c.named.length ? ` (${list(c.named)})` : ""}. Pourquoi, quoi éviter, et que servir sans alcool.`;
  return {
    title: metaTitle(title),
    description,
    alternates: { canonical: dishPathOf(c.slug) },
    openGraph: { type: "article", title, description, url: dishPathOf(c.slug) },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function DishWinePage({ params }: PageProps<"/outils/vins/avec/[plat]">) {
  const d = winesFor((await params).plat);
  if (!d) notFound();
  const c = cardOf(d);
  const path = dishPathOf(c.slug);
  const f = family(c.pick);
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: hub.name, path: hub.path },
    { name: wineTool.name, path: wineTool.path },
    { name: c.title, path },
  ];
  const base = match(c.profile, c.pick);
  const whatIf = c.tweaks.map((t) => {
    const profile = applyTweaks(c.profile, [t]);
    const now = match(profile, c.pick);
    const best = matches(profile)[0];
    const keeps = now.verdict === base.verdict || now.verdict === "porte";
    // The reason that the change itself brings, not the one already given above.
    const touched = (keeps ? now : best).threads
      .filter((x) => x.dish in t.set && !base.threads.some((y) => keeps && y.text === x.text))
      .sort((a, b) => b.points - a.points)[0];
    return {
      t,
      keeps,
      best: family(best.family),
      reason: touched?.text ?? "Le plat change un peu, l’accord ne bouge pas.",
    };
  });
  // The three that follow this one in the list, so that every page is linked, then those of the same family.
  const all = allDishWines();
  const at = all.findIndex((x) => x.dish.slug === c.slug);
  const after = [...all.slice(at + 1), ...all.slice(0, at)];
  const next = after.slice(0, 3);
  const siblings = [
    ...next,
    ...after.slice(3).sort((a, b) => Number(b.pick === c.pick) - Number(a.pick === c.pick)),
  ].slice(0, 6);

  return (
    <PageTransition>
      <JsonLd
        data={graph(
          website(),
          organization(),
          webPage({
            path,
            name: titleOf(c.phrase),
            description: c.why,
            breadcrumbId: absoluteUrl(`${path}#breadcrumb`),
            primaryImage: d.recipe.seoImages[2],
            speakable: ["#reponse"],
          }),
          breadcrumb(path, crumbs),
        )}
      />
      <article className="pb-[clamp(3rem,8vh,5rem)]">
        <div className="container-page grid gap-x-16 gap-y-12 pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))] lg:grid-cols-12">
          <header className="self-start lg:sticky lg:top-[calc(var(--header-h)-1rem)] lg:col-span-6">
            <Breadcrumbs items={crumbs} />
            <p className="mt-10 text-eyebrow text-ink">Accords mets et vins</p>
            <h1 className="mt-4 text-headline text-balance">{fr(titleOf(c.phrase))}</h1>
            <p id="reponse" className="mt-6 text-lede text-fg-2">
              {c.fromRecipe
                ? capitalize(f.phrase)
                : `La recette conseille d’abord ${zeroFirst(c.zero.name)}. Côté vin, ${f.phrase}`}
              {c.named.length > 0 && (
                <>
                  &nbsp;: <span className="font-semibold text-fg">{list(c.named)}</span>
                </>
              )}
              , servi {fr(served(f.serve))}.
            </p>
            <blockquote className="mt-6 border-l-2 border-accent pl-5">
              <p className="text-eyebrow text-fg-3">Dans la recette, « À boire avec »</p>
              <p className="mt-2 text-body text-fg-2">{fr(c.text)}</p>
            </blockquote>
            <Link
              href={recipePath(c.slug)}
              className="group mt-8 grid grid-cols-[5.5rem_1fr] items-center gap-5 rounded-[var(--radius-card)] bg-elevated p-3 shadow-[var(--shadow-card)] ring-1 ring-line"
            >
              <span className="relative block aspect-[4/5] overflow-hidden rounded-[999px_999px_10px_10px] bg-fill">
                <Image
                  src={c.hero}
                  alt={d.recipe.images.heroAlt}
                  fill
                  sizes="88px"
                  quality={70}
                  className="object-cover"
                  style={{ objectPosition: c.focus }}
                />
              </span>
              <span>
                <span className="block text-eyebrow text-fg-3">
                  La recette · {formatDuration(d.recipe.totalMinutes)}
                </span>
                <span className="mt-1.5 block font-display text-[1.5rem] leading-tight [font-weight:calc(450+var(--dw))] underline-offset-4 group-hover:underline">
                  {c.title}
                </span>
                <span className="mt-1 block serif-accent text-[1.0625rem] text-fg-2">{d.recipe.tagline}</span>
              </span>
            </Link>
          </header>
          <div className="lg:col-span-6 lg:pt-6">
            <MenuCard data={c} />
            <Moderation className="mt-6" />
          </div>
        </div>

        <section
          aria-labelledby="pourquoi"
          className="container-page mt-[clamp(4rem,10vh,7rem)] grid gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <p className="text-eyebrow text-fg-3">Pourquoi ça marche</p>
            <h2 id="pourquoi" className="mt-3 text-headline">
              Entre l’assiette et le verre.
            </h2>
            <Link href={wineHref({ dish: c.slug }) as Route} className="link-arrow mt-6">
              Comparer les familles de vins <ArrowRight size={18} />
            </Link>
          </div>
          <div className="md:col-span-7">
            <Threads threads={base.threads} dish={c.profile} wine={f.profile} from={c.from} />
          </div>
        </section>

        <section
          aria-labelledby="et-si"
          className="container-page mt-[clamp(4rem,10vh,7rem)] grid gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <p className="text-eyebrow text-fg-3">Si l’assiette change</p>
            <h2 id="et-si" className="mt-3 text-headline">
              Et si…
            </h2>
          </div>
          <ul className="border-t-2 border-fg md:col-span-7">
            {whatIf.map(({ t, keeps, best, reason }) => (
              <li key={t.id} className="border-b border-line-strong py-5">
                <h3 className="font-display text-[1.375rem] leading-tight [font-weight:calc(450+var(--dw))]">
                  {capitalize(t.label)}
                </h3>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-fg-2">
                  <span className="font-semibold text-fg">
                    {keeps ? `Restez sur ${f.phrase}.` : `Passez à ${best.phrase}.`}
                  </span>{" "}
                  {fr(reason)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="autres" className="container-page mt-[clamp(4rem,10vh,7rem)]">
          <h2 id="autres" className="text-title">
            Et avec un autre plat
          </h2>
          <ul className="mt-5 grid gap-x-10 border-t-2 border-fg sm:grid-cols-2 lg:grid-cols-3">
            {siblings.map((x) => (
              <li key={x.dish.slug} className="border-b border-line-strong">
                <Link
                  href={dishPathOf(x.dish.slug)}
                  className="block py-3.5 font-semibold underline-offset-4 hover:underline"
                >
                  {fr(titleOf(x.dish.phrase))}
                </Link>
              </li>
            ))}
          </ul>
          <Moderation long className="mt-10 max-w-3xl border-l-2 border-accent pl-5" />
        </section>
      </article>
    </PageTransition>
  );
}
