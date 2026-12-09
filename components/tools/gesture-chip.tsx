import Link from "next/link";
import type { Route } from "next";
import clsx from "clsx";
import { ArrowRight } from "../icons";

/** A gesture of a 3D guide, attached to the recipe step that calls for it. */
export interface StepGesture {
  /** Title of the recipe step it belongs to. */
  at: string;
  /** The guide, opened at the step that shows the gesture. */
  href: string;
  /** « Retirer les arêtes à la pince ». */
  label: string;
}

/**
 * In a recipe step, beside its timer: opens the 3D guide at the right step.
 * In cooking mode ("dark") it opens in a new tab, so the recipe stays where it is.
 */
export function GestureChip({ gesture, tone = "light" }: { gesture: StepGesture; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <Link
      href={gesture.href as Route}
      target={dark ? "_blank" : undefined}
      className={clsx(
        "inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-dashed font-medium transition-[border-color,background-color] duration-300 hover:border-solid",
        dark
          ? "h-14 border-[#F2EDE4]/40 px-6 text-[1.125rem] text-[#F2EDE4] hover:bg-white/5"
          : "h-10 border-ink/40 bg-tint px-3.5 text-[0.9375rem] text-ink",
      )}
    >
      Le geste en 3D
      <span className="sr-only">
        {" "}
        : {gesture.label}
        {dark && " (nouvel onglet)"}
      </span>
      <ArrowRight size={dark ? 18 : 16} />
    </Link>
  );
}
