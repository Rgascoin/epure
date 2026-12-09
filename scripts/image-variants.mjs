#!/usr/bin/env node
/**
 * Resized WebP copies of every photo of the build, written next to the
 * originals in .next/static: the site serves these plain files instead of
 * asking the host to resize photos on the fly (on Vercel that service has a
 * monthly quota, and answers « 402 Payment Required » once it is used up).
 *
 *   hero.<hash>.jpg  →  hero.<hash>-w160.webp, -w320.webp, … (never enlarged)
 *
 * Runs after `next build` (see the `build` script). The widths are those of
 * next.config.ts (`images.imageSizes` + `deviceSizes`), read from the build;
 * lib/image-loader.ts builds the same file names. Copies are kept in
 * .next/cache between builds: only new photos are encoded.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { availableParallelism } from "node:os";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const QUALITY = 72;
const root = join(process.cwd(), ".next");
const cache = join(root, "cache", "image-variants");

const manifest = join(root, "images-manifest.json");
if (!existsSync(manifest)) {
  console.error("image-variants : pas de build (.next/images-manifest.json introuvable)");
  process.exit(1);
}
const { images } = JSON.parse(readFileSync(manifest, "utf8"));
const widths = [...images.imageSizes, ...images.deviceSizes].sort((a, b) => a - b);

/** Every `media` folder under .next/static (its place depends on the host). */
function mediaFolders(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (entry.name === "media") found.push(path);
    else found.push(...mediaFolders(path));
  }
  return found;
}

const jobs = [];
for (const folder of mediaFolders(join(root, "static")))
  for (const file of readdirSync(folder))
    if (/\.(jpe?g|png)$/i.test(file))
      for (const width of widths) {
        const name = `${basename(file, extname(file))}-w${width}.webp`;
        if (!existsSync(join(folder, name)))
          jobs.push({ source: join(folder, file), out: join(folder, name), name, width });
      }

mkdirSync(cache, { recursive: true });
let encoded = 0;
let bytes = 0;
async function run({ source, out, name, width }) {
  // The file name carries a hash of the photo: a cached copy is always the right one.
  const kept = join(cache, name);
  if (!existsSync(kept)) {
    await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(kept);
    encoded++;
  }
  copyFileSync(kept, out);
  bytes += statSync(out).size;
}

const started = Date.now();
const queue = [...jobs];
await Promise.all(
  Array.from({ length: Math.min(availableParallelism(), 8) }, async () => {
    for (let job = queue.pop(); job; job = queue.pop()) await run(job);
  }),
);
console.log(
  `image-variants : ${jobs.length} fichiers (${widths.join(", ")} px), ${encoded} encodés, ${(bytes / 1024 / 1024).toFixed(1)} Mo, ${((Date.now() - started) / 1000).toFixed(1)} s`,
);
