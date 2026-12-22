#!/usr/bin/env node
/**
 * Turns the script of a film into videos, frame by frame.
 *
 *   pnpm dev                                    # in another terminal (or pnpm build && pnpm start)
 *   pnpm film:export tartiflette                # what the site shows (see below)
 *   pnpm film:export tartiflette --social 9x16  # one video with its words, to post: 16x9, 9x16, 1x1, 4x5
 *        [--gpu] [--workers 4] [--fps 24] [--url http://localhost:3000]
 *
 * For the site: public/films/<slug>/ gets two silent videos without words (wide
 * and tall), each in AV1 and in H.264, their posters and one picture per chapter; content/recipes/<slug>/
 * film.json gets the chapters and where the notes point. The page lays the words
 * over the video itself (components/film/words.tsx). `pnpm film:publish` then sends
 * the files to Cloudflare R2: they are not committed.
 *
 * The page is asked for each instant, so the video is exact whatever the speed
 * of the machine. Frames already made (.cache/films) are kept: an export that
 * was stopped goes on. `--fresh` starts again.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { VIDEOS, flag, open, option, slug } from "./film-lib.mjs";

if (!slug) {
  console.error("Usage : pnpm film:export <recette> [--social 9x16]");
  process.exit(1);
}
const fps = Number(option("fps", 24));
const workers = Number(option("workers", 4));
const social = option("social");
const TRACK_RATE = 6;
const NIGHT_RATE = 2;
const SHAPES = { wide: [1600, 900], tall: [864, 1080] };

const source = join("content/recipes", slug, "film.ts");
// Frames are kept as long as neither the script nor the engine has changed.
const hash = createHash("sha1").update(readFileSync(source));
for (const f of readdirSync("lib/film", { recursive: true }).sort())
  if (f.endsWith(".ts")) hash.update(readFileSync(join("lib/film", f)));
const stamp = hash.digest("hex").slice(0, 8);
const cache = join(".cache/films", `${slug}-${stamp}${flag("fresh") ? `-${Date.now()}` : ""}`);
const ffmpeg = (...args) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...args.flat().map(String)]);

// Said now rather than after the whole computation.
const encoders = (() => {
  try {
    return execFileSync("ffmpeg", ["-hide_banner", "-encoders"], { encoding: "utf8" });
  } catch {
    return "";
  }
})();
const lacking = ["libx264", "libsvtav1"].filter((c) => !encoders.includes(c));
if (lacking.length) {
  console.error(encoders ? `Il manque ${lacking.join(" et ")} à ffmpeg.` : "ffmpeg manque.");
  console.error("Installation : docs/films-3d.md, « Sur un PC Windows ».");
  process.exit(1);
}

/** Every frame of the film in one shape. `words`: a screenshot of the page; otherwise the picture alone. */
async function shoot(name, width, height, words) {
  const dir = join(cache, name);
  mkdirSync(dir, { recursive: true });
  const file = (i) => join(dir, `${String(i).padStart(5, "0")}.jpg`);
  const first = await open({ width, height });
  const { duration, chapters } = await first.page.evaluate(() => ({
    duration: window.__film.duration,
    chapters: window.__film.chapters,
  }));
  const total = Math.floor(duration * fps);
  let next = 0;
  let done = 0;
  const start = Date.now();
  const spots = {};
  const night = {};
  async function work({ browser, page, errors }) {
    while (next < total) {
      const i = next++;
      const tracked = !words && (i % (fps / TRACK_RATE) === 0 || i % (fps / NIGHT_RATE) === 0);
      const note = `${file(i)}.json`;
      if (existsSync(file(i)) && (!tracked || existsSync(note))) {
        if (tracked) Object.assign((spots[i] = {}), JSON.parse(readFileSync(note, "utf8")));
        continue;
      }
      if (words) {
        await page.evaluate((t) => window.__film.seek(t), i / fps);
        await page.screenshot({ path: `${file(i)}.part.jpg`, type: "jpeg", quality: 95 });
      } else {
        const shot = await page.evaluate((t) => window.__film.capture(t), i / fps);
        writeFileSync(`${file(i)}.part.jpg`, Buffer.from(shot.image.split(",")[1], "base64"));
        if (tracked) {
          spots[i] = { spots: shot.spots, night: shot.night };
          writeFileSync(note, JSON.stringify(spots[i]));
        }
      }
      renameSync(`${file(i)}.part.jpg`, file(i));
      if (++done % 240 === 0)
        console.log(`${name} ${i}/${total} · ${((Date.now() - start) / done / 1000).toFixed(2)} s par image`);
    }
    await browser.close();
    if (errors.length) throw new Error(errors[0]);
  }
  await Promise.all([work(first), ...Array.from({ length: workers - 1 }, () => open({ width, height }).then(work))]);
  for (const [i, s] of Object.entries(spots)) night[i] = s.night;
  return { dir, file, duration, chapters, spots, night, total, width, height };
}

const H264 = ["-c:v", "libx264", "-preset", "slower", "-tune", "animation", "-pix_fmt", "yuv420p"];
// The frames are JPEG, in full range: brought to the usual video range, which every decoder shows alike.
const AV1 = [
  ["-vf", "scale=out_range=tv,format=yuv420p10le", "-color_range", "tv"],
  ["-c:v", "libsvtav1", "-preset", 4, "-svtav1-params", "tune=0"],
].flat();
const encode = (s, to, codec, crf, keys) =>
  ffmpeg(
    ["-framerate", fps, "-i", join(s.dir, "%05d.jpg"), "-frames:v", s.total],
    // A key frame at the start of each chapter: a step starts at once, without loading what comes before.
    keys?.length ? ["-force_key_frames", keys.join(",")] : [],
    [...codec, "-crf", crf],
    ["-movflags", "+faststart", to],
  );

if (social) {
  const [rw, rh] = social.split("x").map(Number);
  const short = 1080;
  const even = (n) => Math.round(n / 2) * 2;
  const [w, h] = rw >= rh ? [even((short * rw) / rh), short] : [short, even((short * rh) / rw)];
  const s = await shoot(`social-${social}`, w, h, true);
  const to = join(".cache/films", `${slug}-${social}.mp4`);
  encode(s, to, H264, 20);
  console.log(`${to} · ${(statSync(to).size / 1e6).toFixed(1)} Mo`);
  process.exit(0);
}

/* ------------------------------- for the site ------------------------------ */
const out = join("public/films", slug);
mkdirSync(out, { recursive: true });
const shots = {};
for (const [shape, [w, h]] of Object.entries(SHAPES)) {
  const s = (shots[shape] = await shoot(shape, w, h, false));
  const keys = s.chapters.map((c) => c.start.toFixed(3));
  encode(s, join(out, `${shape}.mp4`), H264, 27, keys);
  encode(s, join(out, `${shape}.av1.mp4`), AV1, 40, keys);
}
const { chapters, duration } = shots.wide;

/** The moment that sums a chapter up: when it is ready, or near the end of its cooking. */
const still = (c, i) => {
  if (i === 0) return c.start + Math.min(4.2, c.duration * 0.75);
  if (c.sign) return c.start + c.sign.at + 0.75;
  if (c.clock) return c.start + Math.min(c.duration - 0.6, c.clock.from + (c.clock.to - c.clock.from) * 0.82);
  return c.start + c.duration * 0.72;
};
const stills = chapters.map((c, i) => c.start + (still(c, i) - c.start));
for (const [i, t] of stills.entries())
  await sharp(shots.tall.file(Math.round(t * fps)))
    .resize(640)
    .webp({ quality: 82 })
    .toFile(join(out, `etape-${i}.webp`));
for (const shape of Object.keys(SHAPES)) {
  const from = shots[shape].file(Math.round(stills[0] * fps));
  await sharp(from)
    .webp({ quality: 86 })
    .toFile(join(out, `${shape}.webp`));
}
// Search engines and players want a plain JPEG.
await sharp(shots.wide.file(Math.round(stills.at(-1) * fps)))
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(join(out, "video.jpg"));

const tracks = {};
for (const [shape, s] of Object.entries(shots)) {
  tracks[shape] = {};
  chapters.forEach((c, i) => {
    for (const n of c.notes ?? []) {
      const track = [];
      for (let k = 0; k / TRACK_RATE <= n.to - n.from + 0.2; k++) {
        const frame = Math.min(s.total - 1, Math.round((c.start + n.from + k / TRACK_RATE) * fps));
        const near = [0, 1, -1, 2, -2, 3, -3, 4]
          .map((d) => s.spots[frame + d])
          .find((x) => x?.spots.some((p) => p.id === n.id));
        const p = near?.spots.find((x) => x.id === n.id);
        if (p) track.push(Math.round((p.x / s.width) * 1000), Math.round((p.y / s.height) * 1000));
      }
      tracks[shape][`${i}-${n.id}`] = track;
    }
  });
}
const night = Array.from({ length: Math.ceil(duration * NIGHT_RATE) }, (_, k) =>
  Math.round(100 * (shots.wide.night[k * (fps / NIGHT_RATE)] ?? 0)),
);
const round = (n) => Math.round(n * 1000) / 1000;
const record = {
  version: VIDEOS.reduce((h, f) => h.update(readFileSync(join(out, f))), createHash("sha1"))
    .digest("hex")
    .slice(0, 8),
  exported: new Date().toISOString().slice(0, 10),
  duration: round(duration),
  chapters: chapters.map(({ id, step, title, line, duration, clock, sign, notes, start, end }, i) => ({
    ...{
      id,
      step,
      title,
      line,
      duration: round(duration),
      start: round(start),
      end: round(end),
      still: round(stills[i]),
    },
    ...{ clock, sign, notes: notes ?? [] },
  })),
  tracks,
  night,
};
writeFileSync(join("content/recipes", slug, "film.json"), `${JSON.stringify(record)}\n`);
execFileSync("node", ["scripts/generate-recipe-index.mjs"], { stdio: "inherit" });
for (const f of VIDEOS) console.log(`${join(out, f)} · ${(statSync(join(out, f)).size / 1e6).toFixed(1)} Mo`);
