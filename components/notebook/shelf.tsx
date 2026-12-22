"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { useEffect, useState, type ReactNode } from "react";
import { keepOffline, markSeen, useNotebook, type NotebookCard } from "@/lib/notebook";
import { ArrowRight } from "../icons";
import { BookmarkButton } from "./bookmark";

type Cards = Record<string, NotebookCard>;
let loading: Promise<Cards> | null = null;

/** The cards, asked once per visit, and only by someone who has something to see. */
function useCards(needed: boolean): Cards | null {
  const [cards, setCards] = useState<Cards | null>(null);
  useEffect(() => {
    if (!needed) return;
    let on = true;
    loading ??= fetch("/carnet.json").then((r) => (r.ok ? (r.json() as Promise<Cards>) : Promise.reject(r.status)));
    loading.then(
      (c) => on && setCards(c),
      () => {
        loading = null;
      },
    );
    return () => {
      on = false;
    };
  }, [needed]);
  return cards;
}

function MiniCard({ slug, card }: { slug: string; card: NotebookCard }) {
  return (
    <article className="group relative h-full">
      <Link
        href={`/recettes/${slug}` as Route}
        className="flex h-full items-center gap-3 rounded-[16px] bg-elevated p-2 pr-11 ring-1 ring-line transition-shadow hover:shadow-[4px_4px_0_var(--accent)]"
      >
        <span className="relative size-16 shrink-0 overflow-hidden rounded-[32px_32px_8px_8px] bg-fill">
          <Image
            src={card.photo}
            alt=""
            fill
            sizes="64px"
            className="object-cover"
            style={{ objectPosition: card.focus }}
          />
        </span>
        <span className="min-w-0">
          <span className="line-clamp-2 font-display text-[1.125rem] leading-tight [font-weight:calc(430+var(--dw))]">
            {card.title}
          </span>
          <span className="mt-1 block font-mono text-[0.75rem] text-fg-3">{card.time}</span>
        </span>
      </Link>
      <BookmarkButton slug={slug} title={card.title} compact className="absolute top-1/2 right-0.5 -translate-y-1/2" />
    </article>
  );
}

function Shelf({ slugs, cards }: { slugs: string[]; cards: Cards }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {slugs.map((slug) => (
        <li key={slug}>
          <MiniCard slug={slug} card={cards[slug]} />
        </li>
      ))}
    </ul>
  );
}

/** « Vues récemment »: nothing at all for a first visit. */
export function RecentRecipes({ count = 6, className }: { count?: number; className?: string }) {
  const { seen } = useNotebook();
  const cards = useCards(seen.length > 0);
  const list = cards ? seen.filter((s) => cards[s]).slice(0, count) : [];
  if (!cards || !list.length) return null;
  return (
    <section aria-label="Vues récemment" className={className}>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-eyebrow text-fg-3">Vues récemment</h2>
        <Link href={"/mon-carnet" as Route} className="link-arrow text-[0.9375rem]">
          Mon carnet <ArrowRight size={16} />
        </Link>
      </div>
      <Shelf slugs={list} cards={cards} />
    </section>
  );
}

/** The page « Mon carnet »: `empty` is what the server sends, for who has nothing in it yet. */
export function NotebookView({ empty }: { empty: ReactNode }) {
  const { saved, seen } = useNotebook();
  const cards = useCards(saved.length + seen.length > 0);
  const kept = cards ? saved.filter((s) => cards[s]) : [];
  const recent = cards ? seen.filter((s) => cards[s] && !saved.includes(s)) : [];
  return (
    <>
      {saved.length === 0 ? (
        empty
      ) : (
        <section aria-labelledby="gardees">
          <h2 id="gardees" className="mb-6 text-title">
            Gardées <span className="font-mono text-[0.9375rem] font-normal text-fg-3 tabular">{saved.length}</span>
          </h2>
          {cards && <Shelf slugs={kept} cards={cards} />}
        </section>
      )}
      {cards && recent.length > 0 && (
        <section aria-labelledby="vues" className="mt-14">
          <h2 id="vues" className="mb-6 text-title">
            Vues récemment
          </h2>
          <Shelf slugs={recent} cards={cards} />
        </section>
      )}
    </>
  );
}

/** On a recipe page: remembers the visit, and keeps the page for when there is no network. */
export function RememberVisit({ slug }: { slug: string }) {
  useEffect(() => {
    markSeen(slug);
    keepOffline();
  }, [slug]);
  return null;
}
