#!/usr/bin/env node
/**
 * Resized WebP copies of every recipe photo, written to public/photos before
 * `next build` (see the `build` script). The site serves these plain files
 * instead of asking the host to resize photos on the fly: on Vercel that
 * service has a monthly quota, and answers « 402 Payment Required » once it
 * is used up.
 *
 *   content/recipes/<slug>/hero.jpg  →  public/photos/<slug>/hero-w160.webp, -w320.webp, …
 *
 *   node scripts/image-variants.mjs                 every recipe
 *   node scripts/image-variants.mjs --skip-drafts   what ships (production build)
 *
 * The widths are those of lib/photo-widths.json, which next.config.ts gives to
 * next/image; lib/image-loader.ts builds the same addresses. A photo is never
 * enlarged. Encoded copies are kept in node_modules/.cache, named after the
 * content of the photo: only new or replaced photos are encoded.
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { availableParallelism } from "node:os";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const QUALITY = 72;
const root = process.cwd();
const recipes = join(root, "content/recipes");
const out = join(root, "public/photos");
const cache = join(root, "node_modules/.cache/epure-photos");
const widths = JSON.parse(readFileSync(join(root, "lib/photo-widths.json"), "utf8"));
const skipDrafts = process.argv.includes("--skip-drafts");

const jobs = [];
for (const entry of readdirSync(recipes, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const folder = join(recipes, entry.name);
  if (!existsSync(join(folder, "index.ts"))) continue;
  if (skipDrafts && existsSync(join(folder, ".draft"))) continue;
  for (const file of readdirSync(folder)) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const source = join(folder, file);
    const name = basename(file, extname(file));
    const hash = createHash("sha256").update(readFileSync(source)).digest("hex").slice(0, 16);
    for (const width of widths)
      jobs.push({
        source,
        width,
        kept: join(cache, `${hash}-q${QUALITY}-w${width}.webp`),
        target: join(out, entry.name, `${name}-w${width}.webp`),
      });
  }
}

// Start from nothing: a photo that left the site leaves public/photos too.
rmSync(out, { recursive: true, force: true });
mkdirSync(cache, { recursive: true });
for (const folder of new Set(jobs.map((job) => join(job.target, "..")))) mkdirSync(folder, { recursive: true });

let encoded = 0;
let bytes = 0;
async function run({ source, width, kept, target }) {
  if (!existsSync(kept)) {
    await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(kept);
    encoded++;
  }
  copyFileSync(kept, target);
  bytes += statSync(target).size;
}

const started = Date.now();
const queue = [...jobs];
await Promise.all(
  Array.from({ length: Math.min(availableParallelism(), 8) }, async () => {
    for (let job = queue.pop(); job; job = queue.pop()) await run(job);
  }),
);
console.log(
  `public/photos : ${jobs.length} fichiers (${widths.join(", ")} px), ${encoded} encodés, ${(bytes / 1024 / 1024).toFixed(1)} Mo, ${((Date.now() - started) / 1000).toFixed(1)} s`,
);
