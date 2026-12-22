import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { fr } from "@/lib/format";
import { getRecipe, recipePath } from "@/lib/recipes";
import { previewOnly } from "@/lib/wine/gate";
import { WineForDish } from "@/components/wine/wine-for-dish";

export const metadata: Metadata = { title: "Maquette de l’encart vin" };

const SHOWN = ["tartiflette", "magret-de-canard", "mousse-au-chocolat", "porc-au-caramel"];

export default function InsertPage() {
  previewOnly();
  return (
    <article className="pb-[clamp(3rem,8vh,5rem)]">
      <header className="container-page pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))]">
        <p className="mt-6 text-eyebrow text-ink">Maquette</p>
        <h1 className="mt-4 text-headline">L’encart d’une recette</h1>
        <p className="mt-5 max-w-2xl text-lede text-fg-2">
          {fr(
            "Aujourd’hui, « À boire avec » est une ligne en bas de page. L’encart garde cette phrase mot pour mot, y ajoute la raison et une boisson sans alcool, et prend la couleur du plat.",
          )}
        </p>
      </header>
      {SHOWN.map((slug) => {
        const r = getRecipe(slug)!;
        const t = r.theme;
        return (
          <div
            key={slug}
            className="recipe-theme container-page mt-[clamp(3.5rem,9vh,6rem)]"
            style={
              {
                "--accent": t.accent,
                "--on-accent": t.onAccent,
                "--ink-light": t.ink,
                "--tint-light": t.tint,
                "--deep": t.deep,
              } as CSSProperties
            }
          >
            <h2 className="border-t-2 border-fg pt-4 text-title">
              <Link href={recipePath(slug)} className="underline-offset-4 hover:underline">
                {r.title}
              </Link>
            </h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="mb-3 font-mono text-[0.8125rem] text-fg-3">avant</p>
                <div className="rounded-[14px] border-[1.5px] border-dashed border-line-strong p-6">
                  <p className="text-eyebrow text-ink">À boire avec</p>
                  <p className="mt-2 text-[1.0625rem] leading-relaxed text-fg-2">{fr(r.pairing ?? "")}</p>
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="mb-3 font-mono text-[0.8125rem] text-fg-3">après</p>
                <WineForDish slug={slug} />
              </div>
            </div>
          </div>
        );
      })}
    </article>
  );
}
