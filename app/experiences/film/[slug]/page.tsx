import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RecipeFilm, type FilmStep } from "@/components/film/recipe-film";
import { filmSlugs, hasFilm } from "@/lib/film/films";
import { getRecipe } from "@/lib/recipes";

/**
 * Experiment: the film of a recipe, in 3D. Not linked from anywhere, not in the
 * sitemap, never indexed, and answered with a 404 by the production site.
 * `?studio=1` shows the picture alone, for scripts/film-export.mjs.
 */
export const metadata: Metadata = {
  title: "Film de recette (expérience)",
  robots: { index: false, follow: false },
};

export const generateStaticParams = () => filmSlugs.map((slug) => ({ slug }));

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ studio?: string }>;
}

export default function Page(props: Props) {
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <main id="main" className="container-page pt-[calc(var(--header-h)+2rem)] pb-14">
      <p className="text-eyebrow text-ink">Expérience · film de recette</p>
      <Suspense>
        <Screening {...props} />
      </Suspense>
    </main>
  );
}

async function Screening({ params, searchParams }: Props) {
  const [{ slug }, { studio }] = await Promise.all([params, searchParams]);
  const recipe = getRecipe(slug);
  if (!recipe || !hasFilm(slug)) notFound();
  const steps: FilmStep[] = recipe.method
    .flatMap((part) => part.steps)
    .map((s, i) => ({ title: s.title, number: i + 1, minutes: s.timer?.minutes }));
  return (
    <>
      <h1 className="mt-3 mb-8 text-headline">{recipe.title}</h1>
      <RecipeFilm slug={slug} steps={steps} studio={studio === "1"} />
    </>
  );
}
