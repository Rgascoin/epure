"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import clsx from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";
import { fr } from "@/lib/format";
import { familyPathOf, type CardData } from "@/lib/wine/card";
import { family } from "@/lib/wine/families";
import { Search } from "../icons";
import type { ToolMention } from "./pairing-tool";

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("œ", "oe");

/** The dishes, as a row of round plates one slides, with a filter. */
export function DishStrip({
  dishes,
  mentions,
  value,
  onChange,
}: {
  dishes: CardData[];
  /** Every recipe that names a wine: the search answers for them too, with what the recipe says. */
  mentions: ToolMention[];
  value: string;
  onChange: (slug: string) => void;
}) {
  const [query, setQuery] = useState("");
  const row = useRef<HTMLDivElement>(null);
  const shown = useMemo(
    () => dishes.filter((d) => plain(`${d.title} ${d.phrase}`).includes(plain(query.trim()))),
    [dishes, query],
  );

  const words = plain(query.trim());
  const told = words
    ? mentions.filter((m) => plain(m.title).includes(words) && !dishes.some((d) => d.slug === m.slug)).slice(0, 4)
    : [];

  // Keep the chosen plate in view when a link or the address chose it.
  useEffect(() => {
    const box = row.current;
    const on = box?.querySelector<HTMLElement>('[aria-checked="true"]');
    if (box && on) box.scrollTo({ left: on.offsetLeft - box.clientWidth / 2 + on.clientWidth / 2 });
  }, [value]);

  return (
    <div>
      <label className="flex h-12 max-w-md items-center gap-3 rounded-[12px] border-[1.5px] border-line-strong px-4 focus-within:border-fg">
        <Search size={18} className="shrink-0 text-fg-3" />
        <span className="sr-only">Chercher un plat du carnet</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Un plat du carnet"
          className="w-full bg-transparent text-[1rem] outline-none placeholder:text-fg-3"
        />
      </label>
      <div
        ref={row}
        role="radiogroup"
        aria-label="Le plat"
        className="relative -mx-[var(--gutter)] mt-5 no-scrollbar flex gap-1 overflow-x-auto px-[var(--gutter)] pt-1.5 pb-2"
      >
        {shown.map((d) => {
          const on = d.slug === value;
          return (
            <button
              key={d.slug}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(d.slug)}
              className="group flex w-[6.5rem] shrink-0 flex-col items-center gap-2.5 rounded-[14px] p-1.5 text-center"
            >
              <span
                className={clsx(
                  "relative block size-[4.5rem] overflow-hidden rounded-full bg-fill ring-offset-2 ring-offset-bg transition-shadow duration-300",
                  on ? "ring-[3px] ring-accent" : "ring-0 group-hover:ring-2 group-hover:ring-line-strong",
                )}
              >
                <Image
                  src={d.hero}
                  alt=""
                  fill
                  sizes="72px"
                  quality={70}
                  className="object-cover"
                  style={{ objectPosition: d.focus }}
                />
              </span>
              <span className={clsx("text-[0.875rem] leading-tight", on ? "font-semibold text-fg" : "text-fg-2")}>
                {d.title}
              </span>
            </button>
          );
        })}
        {!shown.length && !told.length && (
          <p className="py-6 text-[1rem] text-fg-2">Aucune recette du carnet ne porte ce nom avec un conseil de vin.</p>
        )}
      </div>
      {told.length > 0 && (
        <ul className="mt-3 grid gap-3 md:grid-cols-2" aria-label="Ce qu’en dit la recette">
          {told.map((m) => (
            <li key={m.slug} className="rounded-[14px] border-[1.5px] border-line-strong p-4">
              <p className="font-semibold">{m.title}</p>
              <p className="mt-1 text-[1rem] leading-relaxed text-fg-2">{fr(m.said)}</p>
              <p className="mt-2 flex flex-wrap gap-x-5">
                <Link
                  href={familyPathOf(m.families[0])}
                  className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
                >
                  Pourquoi {family(m.families[0]).phrase}
                </Link>
                <Link
                  href={`/recettes/${m.slug}` as Route}
                  className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
                >
                  La recette
                </Link>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
