import type { Metadata } from "next";
import Link from "next/link";
import { fr } from "@/lib/format";
import { allDishWines, cardOf } from "@/lib/wine";
import { dishPathOf, familyPathOf } from "@/lib/wine/card";
import { previewOnly } from "@/lib/wine/gate";
import { ArrowRight } from "@/components/icons";
import { Directions } from "@/components/wine/directions";
import { Moderation } from "@/components/wine/zero";

export const metadata: Metadata = { title: "Maquettes de l’accordeur de vins" };

const pages = [
  {
    href: "/outils/vins",
    name: "L’outil",
    text: "« J’ai un plat » et « J’ai une bouteille », puis le nuancier et les règles.",
  },
  {
    href: dishPathOf("tartiflette"),
    name: "Une page de plat",
    text: "« Quel vin avec une tartiflette ? » Il y en a vingt dans la maquette.",
  },
  {
    href: familyPathOf("blanc-vif"),
    name: "Une page de famille",
    text: "Les arômes, les noms à connaître, les recettes. Il y en a dix.",
  },
  {
    href: "/outils/vins/maquettes/encart",
    name: "L’encart d’une recette",
    text: "Avant et après, sur quatre recettes. Les vraies pages n’ont pas bougé.",
  },
] as const;

export default function MockupsPage() {
  previewOnly();
  return (
    <article className="pb-[clamp(3rem,8vh,5rem)]">
      <header className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))]">
        <p className="mt-6 text-eyebrow text-ink">Maquettes · rien n’est en ligne</p>
        <h1 className="mt-4 text-headline">Accordeur de vins</h1>
        <p className="mt-5 max-w-2xl text-lede text-fg-2">
          {fr(
            "De vraies pages, avec de vraies données sur vingt recettes. D’abord les pages à essayer, puis trois façons de montrer le même accord.",
          )}
        </p>
        <ul className="mt-8 grid gap-x-8 border-t-2 border-fg sm:grid-cols-2">
          {pages.map((p) => (
            <li key={p.href} className="border-b border-line-strong">
              <Link href={p.href} className="group block py-4">
                <span className="inline-flex items-center gap-2 text-[1.125rem] font-semibold underline-offset-4 group-hover:underline">
                  {p.name} <ArrowRight size={18} />
                </span>
                <span className="mt-1 block text-[1rem] text-fg-2">{fr(p.text)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="mt-[clamp(3rem,8vh,5rem)] mb-6 text-title">Trois directions, un même plat</h2>
      </header>
      <Directions dishes={allDishWines().map(cardOf)} />
      <div className="container-page mt-12">
        <Moderation />
      </div>
    </article>
  );
}
