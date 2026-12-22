"use client";

import { useState } from "react";
import type { CardData } from "@/lib/wine/card";
import { DishStrip } from "./dish-strip";
import { MenuCard } from "./menu-card";
import { PlateAndGlass } from "./plate-and-glass";
import { TasteMap } from "./taste-map";

const NOTES = [
  {
    id: "carte",
    letter: "A",
    name: "La carte",
    text: "La réponse écrite comme un menu de restaurant.",
    plus: "Se lit d’un coup d’œil, s’imprime, et tout le texte est dans la page.",
    minus: "Elle affirme sans montrer. Rien à manipuler.",
    fate: "Gardée, pour les pages « Quel vin avec… ».",
  },
  {
    id: "table",
    letter: "B",
    name: "L’assiette et le verre",
    text: "Le plat, le verre, et les fils qui tiennent ou qui cassent.",
    plus: "On comprend pourquoi, et on peut changer le verre ou le plat pour voir.",
    minus: "Plus haute sur un téléphone.",
    fate: "Recommandée, pour l’outil.",
  },
  {
    id: "plan",
    letter: "C",
    name: "Le plan des goûts",
    text: "Les familles sur un plan, le plat comme une cible.",
    plus: "Montre toute la gamme en une image.",
    minus:
      "Deux axes ne suffisent pas : ni le sucre, ni les tanins, ni l’iode n’y sont. Essayez la mousse au chocolat ou les moules, la cible ment.",
    fate: "Écartée.",
  },
] as const;

/** The three directions, on the same dish and the same data. */
export function Directions({ dishes }: { dishes: CardData[] }) {
  const [slug, setSlug] = useState("tartiflette");
  const dish = dishes.find((d) => d.slug === slug) ?? dishes[0];
  return (
    <div className="container-page">
      <DishStrip dishes={dishes} value={slug} onChange={setSlug} />
      <div className="mt-10 grid items-start gap-x-8 gap-y-16 lg:grid-cols-3">
        {NOTES.map((n) => (
          <section key={n.id} id={n.id} aria-labelledby={`${n.id}-t`} className="min-w-0">
            <div className="border-t-2 border-fg pt-4 lg:min-h-[21rem]">
              <p className="font-mono text-[0.8125rem] text-ink">Direction {n.letter}</p>
              <h2 id={`${n.id}-t`} className="mt-2 text-title">
                {n.name}
              </h2>
              <p className="mt-2 text-[1rem] leading-relaxed text-fg-2">{n.text}</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">
                <span className="font-semibold text-fg">Pour.</span> {n.plus}
              </p>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg-2">
                <span className="font-semibold text-fg">Contre.</span> {n.minus}
              </p>
              <p className="mt-3 -rotate-1 hand text-[1.5rem] text-ink">{n.fate}</p>
            </div>
            <div className="mt-6">
              {n.id === "carte" && <MenuCard data={dish} />}
              {n.id === "table" && <PlateAndGlass dish={dish} glass={dish.pick} tweakIds={[]} />}
              {n.id === "plan" && <TasteMap dish={dish} />}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
