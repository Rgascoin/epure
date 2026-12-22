import Link from "next/link";
import type { Route } from "next";
import { fr } from "@/lib/format";
import { mentionsOf } from "@/lib/mentions";
import type { Recipe } from "@/lib/types";

/** A text of a recipe page, where the other recipes it names are links. */
export function Prose({ recipe, text }: { recipe: Recipe; text: string }) {
  const pieces = mentionsOf(recipe).get(text);
  if (!pieces) return fr(text);
  return pieces.map((p, i) =>
    typeof p === "string" ? (
      p
    ) : (
      <Link
        key={i}
        href={`/recettes/${p.slug}` as Route}
        className="underline decoration-current/40 decoration-[1.5px] underline-offset-[0.2em] transition-colors hover:decoration-current"
      >
        {p.text}
      </Link>
    ),
  );
}
