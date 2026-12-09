import { fishGuidePath, fishGuides, upcomingFishGuides } from "./fish/guide";
import { cutCategories, type CutCategory } from "./tools";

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
}

interface CutSection {
  category: CutCategory;
  gestures: CutGesture[];
  /** What is not drawn yet: shown as text, never as a link. */
  upcoming: Array<{ gesture: string; detail: string }>;
}

const bySlug: Record<CutCategory["slug"], Omit<CutSection, "category">> = {
  poisson: {
    gestures: fishGuides.map((g) => ({
      slug: g.slug,
      title: g.title,
      tagline: g.tagline,
      path: fishGuidePath(g),
      steps: g.steps.length,
      minutes: g.minutes,
      level: g.level,
      dateModified: g.dateModified,
    })),
    upcoming: upcomingFishGuides,
  },
};

/**
 * « Découpe », category by category, with the gestures of each one: what the
 * tool's page, the footer, the sitemap and llms.txt list.
 */
export const cutSections: CutSection[] = cutCategories.map((category) => ({ category, ...bySlug[category.slug] }));

export const getCutSection = (slug: CutCategory["slug"]) => cutSections.find((s) => s.category.slug === slug)!;
