/** What the film tools share: a browser on the workbench page, and its options. */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const SOFTWARE = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];

export const [slug, ...rest] = process.argv.slice(2);
export const option = (name, value) => (rest.includes(`--${name}`) ? rest[rest.indexOf(`--${name}`) + 1] : value);
export const flag = (name) => rest.includes(`--${name}`);
/** The videos of a film. Their content makes its version (film.json). */
export const VIDEOS = ["wide.mp4", "tall.mp4", "wide.av1.mp4", "tall.av1.mp4"];
export const base = option("url", "http://localhost:3000");

/** Playwright comes with the machine (it is not a dependency of the site). GPU=1 uses the graphics card. */
export async function open({ width, height, scale = 1 }) {
  const { chromium } = require("playwright");
  const browser = await chromium.launch({ args: process.env.GPU ? [] : SOFTWARE });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on(
    "console",
    (m) => m.type() === "error" && /film|three|THREE|TypeError/.test(m.text()) && errors.push(m.text()),
  );
  const answer = await page.goto(`${base}/experiences/film/${slug}?studio=1`).catch(() => null);
  if (!answer) throw new Error(`Rien ne répond sur ${base} : lancez « pnpm dev » dans un autre terminal.`);
  await page
    .waitForFunction(() => window.__film, null, { timeout: 90_000 })
    .catch(() => {
      throw new Error(`Le film ne démarre pas.\n${errors.slice(0, 3).join("\n")}`);
    });
  await page.addStyleTag({ content: "nextjs-portal{display:none}" });
  return { browser, page, errors };
}
