"use client";

import clsx from "clsx";
import { keepOffline, toggleSaved, useNotebook } from "@/lib/notebook";
import { Bookmark } from "../icons";

/** Keeps a recipe in « Mon carnet », from its card (`compact`) or from its page. */
export function BookmarkButton({
  slug,
  title,
  compact,
  className,
}: {
  slug: string;
  title: string;
  compact?: boolean;
  className?: string;
}) {
  const on = useNotebook().saved.includes(slug);
  const toggle = () => {
    toggleSaved(slug);
    keepOffline();
  };
  return compact ? (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={`Garder ${title} dans mon carnet`}
      title={on ? "Retirer de mon carnet" : "Garder dans mon carnet"}
      data-print="hide"
      className={clsx(
        "grid size-11 place-items-center rounded-full transition-colors hover:bg-fill hover:text-fg",
        on ? "text-accent" : "text-fg-3",
        className,
      )}
    >
      <Bookmark size={19} filled={on} />
    </button>
  ) : (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={`Garder ${title} dans mon carnet`}
      data-print="hide"
      className={clsx("btn btn-ghost h-11 px-4 text-[0.9375rem]", className)}
    >
      <Bookmark size={18} filled={on} className={on ? "text-accent" : undefined} />
      <span>{on ? "Dans mon carnet" : "Garder"}</span>
    </button>
  );
}
