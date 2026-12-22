#!/usr/bin/env node
/**
 * Turns the film of a recipe into a video, frame by frame (experiment).
 *
 *   pnpm dev                                       # in another terminal
 *   node scripts/film-export.mjs tartiflette [--format 16x9|9x16|1x1] [--fps 24]
 *        [--width 1280] [--scale 1] [--workers 3] [--from 0] [--to 83] [--out .cache/films]
 *
 * The page is asked for each instant (`window.__film.seek`), so the video is
 * exact whatever the speed of the machine. Needs Playwright's Chromium and ffmpeg.
 * Frames already on disk are kept: an export that was stopped goes on.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const [slug, ...rest] = process.argv.slice(2);
const option = (name, value) => (rest.includes(`--${name}`) ? rest[rest.indexOf(`--${name}`) + 1] : value);
if (!slug) {
  console.error("Usage : node scripts/film-export.mjs <recette> [--format 16x9|9x16|1x1] [--fps 24]");
  process.exit(1);
}
const format = option("format", "16x9");
const [rw, rh] = format.split("x").map(Number);
const fps = Number(option("fps", 24));
const short = (Number(option("width", 1280)) * 9) / 16;
const [width, height] = rw >= rh ? [Math.round((short * rw) / rh), short] : [short, Math.round((short * rh) / rw)];
const scale = Number(option("scale", 1));
const workers = Number(option("workers", 3));
const base = option("url", "http://localhost:3000");
const out = option("out", ".cache/films");
const frames = join(out, `${slug}-${format}-${height * scale}p`);
mkdirSync(frames, { recursive: true });

const name = (i) => join(frames, `${String(i).padStart(5, "0")}.jpg`);
const args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];

async function open() {
  const browser = await chromium.launch({ args: process.env.GPU ? [] : args });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.goto(`${base}/experiences/film/${slug}?studio=1`);
  await page.waitForFunction(() => window.__film, null, { timeout: 90_000 });
  await page.addStyleTag({ content: "nextjs-portal{display:none}" });
  return { browser, page, duration: await page.evaluate(() => window.__film.duration) };
}

const first = await open();
const from = Math.round(Number(option("from", 0)) * fps);
const to = Math.min(Math.floor(first.duration * fps), Math.round(Number(option("to", 1e6)) * fps));
let next = from;
let done = 0;
const start = Date.now();

async function work({ browser, page }) {
  while (next < to) {
    const i = next++;
    if (existsSync(name(i))) continue;
    await page.evaluate((t) => window.__film.seek(t), i / fps);
    const part = `${name(i)}.part.jpg`;
    await page.screenshot({ path: part, type: "jpeg", quality: 95 });
    renameSync(part, name(i));
    if (++done % 100 === 0) console.log(`${i}/${to} · ${((Date.now() - start) / done / 1000).toFixed(2)} s par image`);
  }
  await browser.close();
}
const others = Array.from({ length: workers - 1 }, () => open().then(work));
await Promise.all([work(first), ...others]);

const video = join(out, `${slug}-${format}.mp4`);
execFileSync("ffmpeg", [
  ...["-loglevel", "error", "-y", "-framerate", String(fps), "-start_number", String(from)],
  ...["-i", join(frames, "%05d.jpg"), "-frames:v", String(to - from)],
  ...[
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    option("crf", "19"),
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    video,
  ],
]);
console.log(video);
