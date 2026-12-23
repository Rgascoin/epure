/**
 * The private bucket of the social files (Cloudflare R2, « epure-social »): it has no public address, and must never get one.
 *
 *   node scripts/social/stock.mjs ranger <recette>               # .cache/social/<recette>/ -> recettes/<recette>/, read back and compared
 *   node scripts/social/stock.mjs prendre <cle> <fichier>        # one file, to hand to Buffer
 *   node scripts/social/stock.mjs liste [prefixe]                # what is there, and its weight
 *   node scripts/social/stock.mjs supprimer <cle> --confirme     # for good: only what docs/reseaux-sociaux.md allows
 *
 * The key, as in film-publish.mjs: the network adds it on a Claude machine (environment « epure »); elsewhere,
 * CLOUDFLARE_API_TOKEN in the environment or .env.local. It is never printed.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { SORTIE } from "./commun.mjs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const API = "https://api.cloudflare.com/client/v4";
const TYPES = { ".mp4": "video/mp4", ".jpg": "image/jpeg", ".png": "image/png", ".json": "application/json", ".wav": "audio/wav" };
const stop = (m) => {
  console.error(m);
  process.exit(1);
};
const curl = (args) => {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  return execFileSync("curl", ["-sS", "--retry", "3", "--max-time", "300", "-K", "-", ...args], {
    encoding: "utf8",
    maxBuffer: 1e8,
    input: token ? `header = "Authorization: Bearer ${token}"\n` : "",
  });
};
const api = (url, args = []) => {
  const r = JSON.parse(curl([...args, url]));
  if (!r.success) stop(`Cloudflare refuse : ${r.errors?.map((e) => e.message).join(", ")}`);
  return r;
};
const comptes = process.env.CLOUDFLARE_ACCOUNT_ID ? [{ id: process.env.CLOUDFLARE_ACCOUNT_ID }] : api(`${API}/accounts`).result;
if (comptes.length !== 1) stop("Plusieurs comptes Cloudflare : précisez CLOUDFLARE_ACCOUNT_ID.");
const OBJETS = `${API}/accounts/${comptes[0].id}/r2/buckets/epure-social/objects`;
const hash = (f) => createHash("sha256").update(readFileSync(f)).digest("hex");
const lire = (cle, f) => {
  mkdirSync(dirname(f), { recursive: true });
  curl(["--fail", "-o", f, `${OBJETS}/${cle}`]);
};

const [action, a, b] = process.argv.slice(2);
if (action === "ranger") {
  if (!a) stop("Quelle recette ?");
  const dir = join(SORTIE, a);
  const fichiers = readdirSync(dir).filter((f) => TYPES[extname(f)] && f !== "court-muet.mp4");
  for (const f of fichiers) {
    const local = join(dir, f);
    const cle = `recettes/${a}/${f}`;
    api(`${OBJETS}/${cle}`, ["-X", "PUT", "-H", `Content-Type: ${TYPES[extname(f)]}`, "--data-binary", `@${local}`]);
    const relu = join(SORTIE, "_tmp", `${a}-${f}`);
    lire(cle, relu);
    if (hash(relu) !== hash(local)) stop(`${cle} diffère après l’envoi`);
    rmSync(relu);
    console.log(`ok ${cle} ${(statSync(local).size / 1e6).toFixed(1)} Mo`);
  }
} else if (action === "prendre") {
  if (!a || !b) stop("prendre <cle> <fichier>");
  lire(a, b);
  console.log(`${b} ${(statSync(b).size / 1e6).toFixed(1)} Mo`);
} else if (action === "liste") {
  let suite = "";
  let total = 0;
  do {
    const r = api(`${OBJETS}?per_page=1000${a ? `&prefix=${encodeURIComponent(a)}` : ""}${suite && `&cursor=${encodeURIComponent(suite)}`}`);
    for (const o of r.result) {
      total += Number(o.size);
      console.log(o.key, (o.size / 1e6).toFixed(1), "Mo");
    }
    suite = r.result_info?.is_truncated ? r.result_info.cursor : "";
  } while (suite);
  console.log(`Total : ${(total / 1e9).toFixed(2)} Go sur 10`);
} else if (action === "supprimer") {
  if (!a || b !== "--confirme") stop("Suppression définitive : ajoutez --confirme, et voyez docs/reseaux-sociaux.md.");
  api(`${OBJETS}/${a}`, ["-X", "DELETE"]);
  console.log(`supprimé ${a}`);
} else stop("ranger | prendre | liste | supprimer");
