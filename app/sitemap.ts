import type { MetadataRoute } from "next";
import { categories, categoryPath, recipes, recipesIn } from "@/lib/recipes";
import { collectionPath, publishedCollections, recipesInCollection } from "@/lib/collections";
import { filmRecords } from "@/content/recipes/films";
import { cutSections } from "@/lib/cuts";
import { filmFile, videoFile } from "@/lib/film/record";
import { absoluteUrl } from "@/lib/site";
import { hub, tools, getTool } from "@/lib/tools";
import { dishPathOf, familyPathOf } from "@/lib/wine/card";
import { wineDishes } from "@/lib/wine/dishes";
import { families } from "@/lib/wine/families";

/** XML sitemap with image extensions (Google Images is a major entry point for recipes). */
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = recipes.reduce((max, r) => (r.dateModified > max ? r.dateModified : max), recipes[0].dateModified);

  return [
    {
      url: absoluteUrl("/"),
      lastModified: latest,
      changeFrequency: "weekly",
      priority: 1,
      images: recipes.map((r) => absoluteUrl(r.seoImages[2])),
    },
    {
      url: absoluteUrl("/recettes"),
      lastModified: latest,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...categories
      .filter((c) => recipesIn(c).length)
      .map((c) => ({
        url: absoluteUrl(categoryPath(c)),
        lastModified: recipesIn(c).reduce((max, r) => (r.dateModified > max ? r.dateModified : max), "2000-01-01"),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      })),
    {
      url: absoluteUrl("/collections"),
      lastModified: latest,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...publishedCollections().map((c) => ({
      url: absoluteUrl(collectionPath(c)),
      lastModified: recipesInCollection(c).reduce(
        (max, r) => (r.dateModified > max ? r.dateModified : max),
        "2000-01-01",
      ),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...recipes.map((r) => ({
      url: absoluteUrl(`/recettes/${r.slug}`),
      lastModified: r.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: r.seoImages.map((p) => absoluteUrl(p)),
      ...(filmRecords[r.slug] && {
        videos: [
          {
            title: `${r.title} : la recette en film`,
            thumbnail_loc: absoluteUrl(filmFile(r.slug, filmRecords[r.slug].version, "video.jpg")),
            description: r.description,
            content_loc: absoluteUrl(videoFile(r.slug, filmRecords[r.slug], "wide")),
            duration: Math.round(filmRecords[r.slug].duration),
          },
        ],
      }),
    })),
    {
      url: absoluteUrl(hub.path),
      lastModified: [...tools, ...cutSections.flatMap((c) => c.gestures)].reduce(
        (max, t) => (t.dateModified > max ? t.dateModified : max),
        "",
      ),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...tools.map((t) => ({
      url: absoluteUrl(t.path),
      lastModified: t.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cutSections.flatMap(({ category, gestures }) => [
      {
        url: absoluteUrl(category.path),
        lastModified: [category, ...gestures].reduce((max, t) => (t.dateModified > max ? t.dateModified : max), ""),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      },
      ...gestures.map((g) => ({
        url: absoluteUrl(g.path),
        lastModified: g.dateModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ]),
    ...[...wineDishes.map((d) => dishPathOf(d.slug)), ...families.map((f) => familyPathOf(f.slug))].map((path) => ({
      url: absoluteUrl(path),
      lastModified: getTool("vins").dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: absoluteUrl("/a-propos"),
      lastModified: latest,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
