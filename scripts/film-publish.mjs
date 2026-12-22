#!/usr/bin/env node
/**
 * Sends an exported film to Cloudflare R2, where the site then reads it.
 *
 *   pnpm film:publish gratin-dauphinois                 # after pnpm film:export
 *   pnpm film:publish gratin-dauphinois --upload-only   # sends the files, changes nothing on the site
 *
 * The files go to <slug>/<version>/ in the bucket. They are then read back from
 * the public address; only if they all answer does film.json say `hosted: true`,
 * which is what makes the site use them. The copy in public/films is then deleted,
 * unless it is committed: that one is for you to remove.
 *
 * The key is never written here. On a Claude machine the network adds it by itself
 * (environment « epure »); elsewhere, put CLOUDFLARE_API_TOKEN in .env.local, which git ignores.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { devNull } from "node:os";
import { extname, join } from "node:path";
import { VIDEOS, flag, slug } from "./film-lib.mjs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const BUCKET = "epure-films";
const API = "https://api.cloudflare.com/client/v4";
const TYPES = { ".mp4": "video/mp4", ".webp": "image/webp", ".jpg": "image/jpeg" };
// The version is in the address: a file never changes once it is there.
const CACHE = "public, max-age=31536000, immutable";

const stop = (message) => {
  console.error(message);
  process.exit(1);
};
if (!slug) stop("Usage : pnpm film:publish <recette> [--upload-only]");
const dir = join("public/films", slug);
const recordFile = join("content/recipes", slug, "film.json");
if (!existsSync(recordFile)) stop(`${recordFile} manque : pnpm film:export ${slug}`);
const record = JSON.parse(readFileSync(recordFile, "utf8"));
if (!existsSync(dir)) stop(record.hosted ? `${slug} est déjà publié.` : `${dir} manque : pnpm film:export ${slug}`);

const files = readdirSync(dir).filter((f) => TYPES[extname(f)]);
const expected = [
  ...VIDEOS,
  "wide.webp",
  "tall.webp",
  "video.jpg",
  ...record.chapters.map((_, i) => `etape-${i}.webp`),
];
const missing = expected.filter((f) => !files.includes(f));
if (missing.length) stop(`Il manque ${missing.join(", ")} : pnpm film:export ${slug}`);
const version = VIDEOS.reduce((h, f) => h.update(readFileSync(join(dir, f))), createHash("sha1"))
  .digest("hex")
  .slice(0, 8);
if (version !== record.version) stop(`Les vidéos ne sont pas celles de film.json : pnpm film:export ${slug}`);

/** curl goes through the proxy of the machine by itself; the key goes through its input, out of the process list. */
const curl = (args) => {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  return execFileSync("curl", ["-sS", "--retry", "3", "--max-time", "300", "-K", "-", ...args], {
    encoding: "utf8",
    input: token ? `header = "Authorization: Bearer ${token}"\n` : "",
  });
};
const api = (path, args = []) => {
  const answer = JSON.parse(curl([...args, `${API}${path}`]));
  if (!answer.success) stop(`Cloudflare refuse ${path} : ${answer.errors?.map((e) => e.message).join(", ")}`);
  return answer.result;
};

const accounts = process.env.CLOUDFLARE_ACCOUNT_ID ? [{ id: process.env.CLOUDFLARE_ACCOUNT_ID }] : api("/accounts");
if (accounts.length !== 1) stop("Plusieurs comptes Cloudflare : précisez CLOUDFLARE_ACCOUNT_ID.");
const folder = `${slug}/${version}`;
for (const f of expected) {
  api(`/accounts/${accounts[0].id}/r2/buckets/${BUCKET}/objects/${folder}/${f}`, [
    ...["-X", "PUT", "-H", `Content-Type: ${TYPES[extname(f)]}`, "-H", `Cache-Control: ${CACHE}`],
    ...["--data-binary", `@${join(dir, f)}`],
  ]);
  console.log(`${folder}/${f} · ${(statSync(join(dir, f)).size / 1e6).toFixed(2)} Mo`);
}
if (flag("upload-only")) process.exit(0);

const home = readFileSync("lib/film/record.ts", "utf8").match(/FILMS_URL = "([^"]+)"/)[1];
for (const f of expected) {
  const url = `${home}/${folder}/${f}`;
  // Asked for in two parts, as a player does: the size comes with the first.
  const head = execFileSync("curl", ["-sS", "--max-time", "60", "-r", "0-0", "-o", devNull, "-D", "-", url], {
    encoding: "utf8",
  });
  const size = Number(head.match(/^content-range: bytes 0-0\/(\d+)/im)?.[1]);
  if (size !== statSync(join(dir, f)).size)
    stop(`${url} ne répond pas comme prévu. Les fichiers sont envoyés, mais le site n’a pas changé.\n${head}`);
}

const { version: v, exported, ...rest } = record;
writeFileSync(recordFile, `${JSON.stringify({ version: v, exported, hosted: true, ...rest })}\n`);
const committed = execFileSync("git", ["ls-files", dir], { encoding: "utf8" }).trim();
if (committed) console.log(`${dir} est dans le dépôt : à retirer une fois le film vérifié en ligne.`);
else rmSync(dir, { recursive: true });
console.log(`${slug} est publié : ${home}/${folder}/`);
