import type { NextConfig } from "next";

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
  // Photos are resized once, at build time (scripts/image-variants.mjs), and
  // served as plain files: the host's image service and its quota are not used.
  // One WebP copy per width below; every width next/image may ask for is here.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: [160, 320],
    deviceSizes: [640, 960, 1440],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/categories", destination: "/recettes", permanent: true },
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
