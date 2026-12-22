import { guidePath, guidesOf, upcomingOf, type AnyGuide } from "./gestures";
import { cutCategories, type CutCategory } from "./tools";

/** What is drawn beside a gesture: the animal, and the cuts marked on it. */
export type GestureDrawing = { species: AnyGuide["species"]["slug"]; plate: AnyGuide["plate"] };

/** A gesture as the lists show it, whatever its category. */
export interface CutGesture {
  slug: string;
  title: string;
  tagline: string;
  path: string;
  steps: number;
  minutes: number;
  level: string;
  dateModified: string;
  art: GestureDrawing;
}

interface CutSection {
  category: CutCategory;
  gestures: CutGesture[];
  /** What is not drawn yet: shown as text, never as a link. */
  upcoming: Array<{ gesture: string; detail: string }>;
}

/**
 * « Découpe », category by category, with the gestures of each one: what the
 * tool's page, the footer, the sitemap and llms.txt list.
 */
export const cutSections: CutSection[] = cutCategories.map((category) => ({
  category,
  gestures: guidesOf[category.slug].map((g) => ({
    slug: g.slug,
    title: g.title,
    tagline: g.tagline,
    path: guidePath(g),
    steps: g.steps.length,
    minutes: g.minutes,
    level: g.level,
    dateModified: g.dateModified,
    art: { species: g.species.slug, plate: g.plate },
  })),
  upcoming: upcomingOf[category.slug],
}));

export const getCutSection = (slug: CutCategory["slug"]) => cutSections.find((s) => s.category.slug === slug)!;
