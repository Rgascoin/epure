import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import type { Recipe } from "@/lib/types";
import { fr, formatDuration } from "@/lib/format";
import { recipePath } from "@/lib/recipes";
import { labHref, namedSauces } from "@/lib/sauce-lab";
import { dishesFor, saucesFor } from "@/lib/sauces";
import { getTool } from "@/lib/tools";
import { ArrowRight } from "../icons";
import { SauceArt } from "../tools/tool-art";

/** A recipe as a row: its photo in a round frame, its name, one line about it. */
function Row({ recipe, line, meta }: { recipe: Recipe; line: string; meta?: string }) {
  return (
    <Link href={recipePath(recipe.slug)} className="group grid grid-cols-[4.5rem_1fr] items-center gap-4 py-4">
      <span className="relative block size-[4.5rem] overflow-hidden rounded-full bg-fill">
        <Image
          src={recipe.hero}
          alt=""
          fill
          sizes="72px"
          quality={70}
          className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-110"
          style={{ objectPosition: recipe.theme.focus }}
        />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-[1.3125rem] leading-tight [font-weight:calc(450+var(--dw))] tracking-[-0.01em] underline-offset-4 group-hover:underline">
          {recipe.title}
        </span>
        <span className="mt-1 block text-[0.9375rem] leading-snug text-fg-2 first-letter:uppercase">{fr(line)}</span>
        {meta && <span className="mt-1 block font-mono text-[0.75rem] text-fg-3">{meta}</span>}
      </span>
    </Link>
  );
}

/**
 * On a dish: the sauces of the site that go with it, the one it is built on
 * first. The sauces declare their dishes (`pairings` in the sauce's recipe
 * file); a dish that no sauce names shows nothing.
 */
export function SaucesForDish({ slug }: { slug: string }) {
  const list = saucesFor(slug);
  if (!list.length) return null;
  const lab = getTool("sauces");
  const allBase = list.every((s) => s.pairing.role === "base");
  return (
    <aside aria-labelledby="sauces-title" className="container-page" data-print="hide">
      <div className="rounded-[calc(var(--radius-card)*1.4)] border-2 border-fg p-5 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="text-eyebrow text-fg-3">Côté sauce</p>
            <h2
              id="sauces-title"
              className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.05] [font-weight:calc(430+var(--dw))] tracking-[-0.02em]"
            >
              {allBase
                ? list.length > 1
                  ? "Les sauces de ce plat."
                  : "La sauce de ce plat."
                : list.length > 1
                  ? "Les sauces qui vont avec."
                  : "La sauce qui va avec."}
            </h2>
          </div>
          <Link href={lab.path} className="link-arrow">
            {lab.name} <ArrowRight size={18} />
          </Link>
        </div>
        <ul className="mt-5 grid gap-x-10 border-t border-line-strong md:grid-cols-2">
          {list.map(({ sauce, pairing }) => (
            <li key={sauce.slug} className="border-b border-line-strong">
              <Row
                recipe={sauce}
                line={pairing.why}
                meta={`${pairing.role === "base" ? "la base du plat" : "à servir avec"} · ${formatDuration(sauce.totalMinutes)}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

/** On a sauce: the dishes of the site it goes with, then what the lab can make of it. */
export function DishesForSauce({ recipe }: { recipe: Recipe }) {
  const dishes = dishesFor(recipe);
  if (!dishes.length && !recipe.lab) return null;
  // The sauces with a name of their own first (« Sauce Mornay » before « Béchamel au fromage »).
  const names = recipe.lab
    ? namedSauces(recipe.lab)
        .map((n) => n.name)
        .sort((a, b) => Number(a.includes(recipe.title)) - Number(b.includes(recipe.title)))
    : [];
  return (
    <div className="container-page space-y-[clamp(3rem,8vh,5rem)]" data-print="hide">
      {dishes.length > 0 && (
        <section aria-labelledby="plats-title" className="grid gap-x-10 gap-y-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-eyebrow text-fg-3">Dans le carnet</p>
            <h2 id="plats-title" className="mt-3 text-headline">
              Avec quoi la <span className="serif-accent text-ink">servir</span>.
            </h2>
          </div>
          <ul className="grid gap-x-10 border-t-2 border-fg sm:grid-cols-2 md:col-span-8">
            {dishes.map(({ dish, pairing }) => (
              <li key={dish.slug} className="border-b border-line-strong">
                <Row recipe={dish} line={pairing.why} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {recipe.lab && (
        <LabCard
          href={labHref(recipe.slug)}
          title="Et si on la changeait un peu ?"
          text={`Un réglage (${recipe.lab.dial.label.toLowerCase()}) et ${recipe.lab.additions.length} ajouts, avec les quantités recalculées. On y passe à : ${names.slice(0, 5).join(", ")}${names.length > 5 ? "…" : "."}`}
        />
      )}
    </div>
  );
}

/** The door to the sauce lab: its drawing, a title, what one finds there. */
export function LabCard({ href, title, text }: { href: string; title: string; text: string }) {
  const lab = getTool("sauces");
  return (
    <aside aria-label={lab.name} data-print="hide">
      <Link
        href={href as Route}
        className="group grid items-center gap-x-8 gap-y-5 rounded-[calc(var(--radius-card)*1.4)] border-2 border-fg p-5 transition-shadow duration-500 hover:shadow-[6px_6px_0_var(--accent)] md:grid-cols-[11rem_1fr_auto] md:p-8"
      >
        <SauceArt className="h-auto w-full max-w-[11rem] text-fg transition-transform duration-700 ease-[var(--ease-out)] group-hover:-rotate-[4deg]" />
        <span className="min-w-0">
          <span className="block text-eyebrow text-fg-3">{lab.name}</span>
          <span className="mt-2 block font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.05] [font-weight:calc(430+var(--dw))] tracking-[-0.02em]">
            {fr(title)}
          </span>
          <span className="mt-2 block text-body text-fg-2">{fr(text)}</span>
        </span>
        <span className="link-arrow whitespace-nowrap">
          {lab.cta} <ArrowRight size={18} />
        </span>
      </Link>
    </aside>
  );
}
