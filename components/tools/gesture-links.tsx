import Link from "next/link";
import type { Route } from "next";
import { gesturesForRecipe } from "@/lib/gestures";
import { ArrowRight } from "../icons";
import { GestureArt } from "./tool-art";

/**
 * On a recipe that calls for a knife gesture without naming the step
 * where it is made: a link to the 3D guide, opened at the step that shows it.
 * (When the step is known, the link sits in the step itself: see GestureChip.)
 * Renders nothing for the other recipes. The recipes are declared in the guide
 * itself (`recipes`, in lib/fish/guides and lib/poultry/guides).
 */
export function GestureLinks({ slug }: { slug: string }) {
  const gestures = gesturesForRecipe(slug).filter((g) => !g.at);
  if (!gestures.length) return null;
  return (
    <aside aria-label="Le geste en 3D" className="container-page" data-print="hide">
      <ul className="grid gap-4">
        {gestures.map(({ guide, step, gesture, href }) => (
          <li key={`${guide.slug}-${step}`}>
            <Link
              href={href as Route}
              className="group grid items-center gap-x-8 gap-y-5 rounded-[calc(var(--radius-card)*1.4)] border-2 border-fg p-5 transition-shadow duration-500 hover:shadow-[6px_6px_0_var(--accent)] md:grid-cols-[15rem_1fr_auto] md:p-8"
            >
              <GestureArt
                of={{ species: guide.species.slug, plate: guide.plate }}
                className="h-auto w-full max-w-[15rem] text-fg"
              />
              <span className="min-w-0">
                <span className="block text-eyebrow text-fg-3">Le geste en 3D</span>
                <span className="mt-2 block font-display text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.05] [font-weight:calc(430+var(--dw))] tracking-[-0.02em]">
                  {gesture}
                </span>
                <span className="mt-2 block text-body text-fg-2">
                  Montré pas à pas{" "}
                  {guide.category === "poisson" ? `sur un ${guide.species.name.toLowerCase()}` : "en 3D"}, à l’étape{" "}
                  {step} du guide «&#8239;
                  {guide.title}&#8239;».
                </span>
              </span>
              <span className="link-arrow whitespace-nowrap">
                Voir le geste <ArrowRight size={18} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
