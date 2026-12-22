/** What the film tools share: a browser on the workbench page, and its options. */
import { execSync } from "node:child_process";
import { createRequire } from "node:module";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const SOFTWARE = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];

export const [slug, ...rest] = process.argv.slice(2);
export const option = (name, value) => (rest.includes(`--${name}`) ? rest[rest.indexOf(`--${name}`) + 1] : value);
export const flag = (name) => rest.includes(`--${name}`);
/** The videos of a film. Their content makes its version (film.json). */
export const VIDEOS = ["wide.mp4", "tall.mp4", "wide.av1.mp4", "tall.av1.mp4"];
export const base = option("url", "http://localhost:3000");

/** `--gpu` (or GPU=1): the graphics card draws, instead of the processor. */
const gpu = flag("gpu") || Boolean(process.env.GPU);
const HARDWARE = [
  "--ignore-gpu-blocklist",
  "--force_high_performance_gpu",
  ...(process.platform === "win32" ? ["--use-angle=d3d11"] : []),
];

/** Playwright comes with the machine (it is not a dependency of the site): found here, or among the global packages. */
function playwright() {
  try {
    return require("playwright");
  } catch {
    try {
      return require(join(execSync("npm root -g", { encoding: "utf8" }).trim(), "playwright"));
    } catch {
      throw new Error("Playwright manque : npm install -g playwright, puis playwright install chromium");
    }
  }
}

/** Says once which card draws: a browser that does not find it falls back on the processor without a word. */
let told = false;
async function tellCard(page) {
  if (told) return;
  told = true;
  const card = await page.evaluate(() => {
    const gl = document.createElement("canvas").getContext("webgl2");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    return gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : "aucune";
  });
  console.log(`Carte graphique : ${card}`);
  if (/swiftshader|llvmpipe|basic render|aucune/i.test(card))
    console.warn("Attention : la carte graphique n’est pas utilisée, le calcul se fera sur le processeur.");
}

export async function open({ width, height, scale = 1 }) {
  const { chromium } = playwright();
  // The full browser, not the light one Playwright takes by default without a window: only it is sure to reach the card.
  const browser = await chromium.launch(gpu ? { channel: "chromium", args: HARDWARE } : { args: SOFTWARE });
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
  if (gpu) await tellCard(page);
  await page.addStyleTag({ content: "nextjs-portal{display:none}" });
  return { browser, page, errors };
}
