import type { NextConfig } from "next";
import { FILMS_URL } from "./lib/film/record";
import photoWidths from "./lib/photo-widths.json";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Photos are resized once, before the build (scripts/image-variants.mjs), and
  // served as plain files from public/photos: the host's image service and its
  // quota are not used. One WebP copy per width of lib/photo-widths.json.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: photoWidths.filter((width) => width < 640),
    deviceSizes: photoWidths.filter((width) => width >= 640),
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Films: their address carries a version too (lib/film/record.ts).
        source: "/films/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Resized photos: their address carries a version (lib/image-loader.ts).
        source: "/photos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      // The page of quick mains no longer waits for September.
      { source: "/collections/rentree", destination: "/collections/plats-rapides", permanent: true },
      { source: "/categories", destination: "/recettes", permanent: true },
      // The first film was on the site before Cloudflare R2: search engines know its old address.
      {
        source: "/films/tartiflette/:file",
        destination: `${FILMS_URL}/tartiflette/765947a1/:file`,
        permanent: true,
      },
      // The old Vercel address points to the domain (the bare domain → www
      // redirect is configured in Vercel, not here, to avoid a loop).
      {
        source: "/:path*",
        has: [{ type: "host", value: "epure-fawn.vercel.app" }],
        destination: "https://www.epure-cuisine.fr/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Markdown twins of every recipe, for AI agents and LLM crawlers:
        // /recettes/spaghetti-carbonara.md
        {
          source: "/recettes/:slug.md",
          destination: "/markdown/:slug",
        },
        // Content negotiation: `Accept: text/markdown` gets Markdown too.
        {
          source: "/recettes/:slug",
          destination: "/markdown/:slug",
          has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }],
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
