import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { photoSrc } from "@/lib/define-recipe";
import imageLoader from "@/lib/image-loader";
import widths from "@/lib/photo-widths.json";
import nextConfig from "@/next.config";

/**
 * Photos are resized before the build and served as files (scripts/image-variants.mjs,
 * lib/image-loader.ts): nothing must go back to the host's on-the-fly image service.
 */
afterEach(() => vi.unstubAllEnvs());

describe("les photos", () => {
  it("sont servies en production par les copies de public/photos", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(imageLoader({ src: photoSrc("/_next/static/media/hero.0swh-dsy14lwr.jpg", "riz-pilaf"), width: 640 })).toBe(
      "/photos/riz-pilaf/hero-w640.webp?v=0swh-dsy14lwr",
    );
    // Vercel serves the originals one folder deeper.
    expect(
      imageLoader({
        src: photoSrc("/_next/static/immutable/media/detail.36xclsjh_dyorf.jpg", "oeufs-mimosa"),
        width: 160,
        quality: 80,
      }),
    ).toBe("/photos/oeufs-mimosa/detail-w160.webp?v=36xclsjh_dyorf");
    // Anything that is not a recipe photo is left alone.
    expect(imageLoader({ src: "/images/recipes/riz-pilaf/4x3.jpg", width: 640 })).toBe(
      "/images/recipes/riz-pilaf/4x3.jpg?w=640",
    );
  });

  it("restent les originaux en développement, où il n’y a pas de copies", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(imageLoader({ src: photoSrc("/_next/static/media/hero.abc.jpg", "riz-pilaf"), width: 640 })).toBe(
      "/_next/static/media/hero.abc.jpg?photo=riz-pilaf&w=640",
    );
  });

  it("ne passent plus par le service d’images de l’hébergeur", () => {
    expect(nextConfig.images?.loader).toBe("custom");
    expect(nextConfig.images?.loaderFile).toBe("./lib/image-loader.ts");
    const asked = [...(nextConfig.images?.imageSizes ?? []), ...(nextConfig.images?.deviceSizes ?? [])];
    // next/image only asks for widths that the build prepares.
    expect(asked).toEqual(widths);
    // Every width is one more file per photo in each deployment: keep the list short.
    expect(widths.length).toBeLessThanOrEqual(6);
    expect(Math.max(...widths)).toBeLessThanOrEqual(2000);
  });

  it("sont préparées avant le build, et pas ailleurs", () => {
    const { scripts } = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf8"));
    expect(scripts.build).toMatch(/node scripts\/image-variants\.mjs --skip-drafts && next build$/);
    expect(existsSync(join(process.cwd(), "scripts/image-variants.mjs"))).toBe(true);
    expect(readFileSync(join(process.cwd(), ".gitignore"), "utf8")).toContain("/public/photos/");
  });
});
