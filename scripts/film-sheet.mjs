#!/usr/bin/env node
/**
 * One picture to judge a whole film: two moments of each chapter, with their
 * words, numbered by their second. Takes under a minute.
 *
 *   pnpm film:sheet tartiflette            # .cache/films/tartiflette.jpg
 *   pnpm film:sheet tartiflette --at 12,14 # chosen moments, larger
 *   pnpm film:sheet tartiflette --tall     # as on a phone
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { flag, open, option, slug } from "./film-lib.mjs";

if (!slug) {
  console.error("Usage : pnpm film:sheet <recette> [--at 12,14] [--tall]");
  process.exit(1);
}
const at = option("at");
const tall = flag("tall");
const [width, height] = tall ? [540, 675] : [960, 540];
const { browser, page, errors } = await open({ width, height });
const chapters = await page.evaluate(() => window.__film.chapters);
const times = at
  ? at.split(",").map(Number)
  : chapters.flatMap((c, i) => (i === 0 ? [c.start + c.duration * 0.75] : [c.start + c.duration * 0.36, c.end - 0.75]));
const cell = at ? width : tall ? 270 : 480;
const cellH = Math.round((cell * height) / width);
const cols = Math.min(times.length, at ? 2 : tall ? 6 : 4);
const tiles = [];
for (const [i, t] of times.entries()) {
  await page.evaluate((t) => window.__film.seek(t), t);
  const input = await sharp(await page.screenshot())
    .resize(cell)
    .composite([
      {
        input: Buffer.from(
          `<svg width="64" height="22"><rect width="64" height="22" rx="4" fill="#1b1712" opacity=".75"/><text x="32" y="16" font-size="14" font-family="monospace" fill="#fff" text-anchor="middle">${t.toFixed(1)} s</text></svg>`,
        ),
        left: 6,
        top: 6,
      },
    ])
    .toBuffer();
  tiles.push({ input, left: (i % cols) * (cell + 6), top: Math.floor(i / cols) * (cellH + 6) });
}
await browser.close();
mkdirSync(".cache/films", { recursive: true });
const to = join(".cache/films", `${slug}.jpg`);
await sharp({
  create: {
    width: cols * (cell + 6) - 6,
    height: Math.ceil(times.length / cols) * (cellH + 6) - 6,
    channels: 3,
    background: "#ffffff",
  },
})
  .composite(tiles)
  .jpeg({ quality: 84 })
  .toFile(to);
console.log(to);
if (errors.length) console.log(`Erreurs : ${errors.slice(0, 3).join(" | ")}`);
