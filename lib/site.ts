/** The production origin. Vercel redirects the bare domain to www. */
export const PRODUCTION_URL = "https://www.epure-cuisine.fr";

/**
 * Single source of truth for site-wide identity.
 *
 * The canonical origin resolves, in order:
 * 1. NEXT_PUBLIC_SITE_URL (explicit override)
 * 2. PRODUCTION_URL for production deployments on Vercel
 * 3. the deployment's own URL (previews), then localhost for development
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_URL;
  const vercel = process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Épure",
  legalName: "Épure, carnet de cuisine",
  url: resolveSiteUrl(),
  locale: "fr_FR",
  lang: "fr",
  /** « Épure cuisine »: a publisher of cookbooks has a close name. */
  title: "Épure cuisine · Recettes au gramme près, expliquées",
  tagline: "Un carnet de recettes, écrites au gramme près.",
  description:
    "Les grands classiques de la cuisine, écrits au gramme près : temps exacts, gestes expliqués, ce qu’il faut faire quand ça rate, et un mode cuisine.",
  keywords: [
    "recettes de cuisine",
    "recette facile",
    "recette traditionnelle",
    "cuisine française",
    "carbonara",
    "bœuf bourguignon",
    "tian provençal",
    "tarte aux pommes",
    "mousse au chocolat",
  ],
  author: {
    name: "La rédaction d’Épure",
    url: "/a-propos",
  },
  themeColor: { light: "#f2ede4", dark: "#14110e" },
  /** Only the production deployment is indexable. */
  indexable: process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true,
} as const;

/** Full address of a page or a file of the site. One that is already full (a film in R2) is left as it is. */
export const absoluteUrl = (path = "/") =>
  /^https?:/.test(path) ? path : `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

/** What the root layout adds after a page title (its `title.template`). */
export const TITLE_SUFFIX = " · Épure";

/** A page title as search engines show it: with the site name while it fits in 60 characters, alone beyond. */
export const shownTitle = (title: string) => (title.length + TITLE_SUFFIX.length <= 60 ? title + TITLE_SUFFIX : title);

/** The same rule, as the `title` of a page's metadata. */
export const metaTitle = (title: string) => (shownTitle(title) === title ? { absolute: title } : title);
