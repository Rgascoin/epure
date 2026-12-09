import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import imageLoader from "@/lib/image-loader";
import nextConfig from "@/next.config";

/**
 * Photos are resized at build time and served as files (scripts/image-variants.mjs,
 * lib/image-loader.ts): nothing must go back to the host's on-the-fly image service.
 */
afterEach(() => vi.unstubAllEnvs());

describe("les photos", () => {
  it("sont servies en production par les copies du build", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(imageLoader({ src: "/_next/static/media/hero.0swh-dsy14lwr.jpg", width: 640 })).toBe(
      "/_next/static/media/hero.0swh-dsy14lwr-w640.webp",
    );
    // Vercel serves the same files one folder deeper.
    expect(
      imageLoader({ src: "/_next/static/immutable/media/detail.36xclsjhdyorf.jpg", width: 160, quality: 80 }),
    ).toBe("/_next/static/immutable/media/detail.36xclsjhdyorf-w160.webp");
    // Anything else is left alone.
    expect(imageLoader({ src: "/images/recipes/riz-pilaf/4x3.jpg", width: 640 })).toBe(
      "/images/recipes/riz-pilaf/4x3.jpg?w=640",
    );
  });

  it("restent les originaux en développement, où il n’y a pas de copies", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(imageLoader({ src: "/_next/static/media/hero.abc.jpg", width: 640 })).toBe(
      "/_next/static/media/hero.abc.jpg?w=640",
    );
  });

  it("ne passent plus par le service d’images de l’hébergeur", () => {
    expect(nextConfig.images?.loader).toBe("custom");
    expect(nextConfig.images?.loaderFile).toBe("./lib/image-loader.ts");
    const widths = [...(nextConfig.images?.imageSizes ?? []), ...(nextConfig.images?.deviceSizes ?? [])];
    // Every width is one more file per photo in each deployment: keep the list short.
    expect(widths.length).toBeGreaterThan(0);
    expect(widths.length).toBeLessThanOrEqual(6);
    expect(Math.max(...widths)).toBeLessThanOrEqual(2000);
  });

  it("sont préparées par le build", () => {
    const { scripts } = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf8"));
    expect(scripts.build).toMatch(/next build && node scripts\/image-variants\.mjs/);
  });
});
