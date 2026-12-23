/**
 * The internal calendar (social/calendrier.json): what goes out, where and when. Buffer only ever holds the next ones.
 *
 *   node scripts/social/calendrier.mjs verifier                      # format, texts, dates; exits 1 if something is wrong
 *   node scripts/social/calendrier.mjs etat                          # how many by status and network
 *   node scripts/social/calendrier.mjs prochains instagram 4         # the next 4 to hand to Buffer, with text and files
 *   node scripts/social/calendrier.mjs statut <id> programme <idBuffer>
 *   node scripts/social/calendrier.mjs valider <recette> ...         # only once the owner has said yes to these texts
 */
import { existsSync, readFileSync } from "node:fs";
import { FORMATS, contenu, ecrire, fiche, fichiersDe } from "./commun.mjs";

const FICHIER = "social/calendrier.json";
const cal = JSON.parse(readFileSync(FICHIER, "utf8"));
const STATUTS = ["a-fabriquer", "a-valider", "bloque", "pret", "programme", "publie", "annule"];
const RESEAUX = { instagram: ["reel", "carrousel", "conseil", "film-entier"], pinterest: ["epingle", "epingle-video", "epingle-conseil"], youtube: ["short", "video"] };
const [action, ...args] = process.argv.slice(2);
const stop = (m) => {
  console.error(m);
  process.exit(1);
};

if (action === "verifier") {
  const fautes = [];
  const vus = new Set();
  for (const p of cal.publications) {
    const faute = (m) => fautes.push(`${p.id} : ${m}`);
    if (vus.has(p.id)) faute("en double");
    vus.add(p.id);
    if (!RESEAUX[p.reseau]?.includes(p.format)) faute(`format ${p.format} inconnu sur ${p.reseau}`);
    if (!STATUTS.includes(p.statut)) faute(`statut ${p.statut} inconnu`);
    if (Number.isNaN(Date.parse(p.quand)) || !/[+-]\d\d:\d\d$/.test(p.quand)) faute("date sans fuseau");
    if (p.statut === "bloque" && !p.raison) faute("bloquée sans raison");
    if (!existsSync(fiche(p.recette))) {
      faute("fiche absente");
      continue;
    }
    const t = contenu(p.recette).textes[FORMATS[p.format].texte];
    if (!t) {
      faute("texte absent");
      continue;
    }
    const f = contenu(p.recette);
    if (p.format === "conseil" && (f.carrousel.length < 2 || f.carrousel.length > 10)) faute("un carrousel a de 2 à 10 images");
    if (f.type === "vin") {
      if (p.reseau !== "instagram") faute("un accord avec un vin ne sort que sur Instagram");
      if (!t.includes("L’abus d’alcool est dangereux pour la santé, à consommer avec modération.")) faute("message sanitaire absent");
      if (!t.includes("Sans alcool")) faute("boisson sans alcool absente");
    }
    if (p.reseau === "pinterest" && (t.titre.length > 100 || t.texte.length > 500 || !t.lien)) faute("épingle trop longue ou sans lien");
    if (p.reseau === "youtube" && t.titre.length > 100) faute("titre YouTube trop long");
  }
  if (fautes.length) stop(fautes.join("\n"));
  console.log(`${cal.publications.length} publications, tout est en ordre`);
} else if (action === "etat") {
  const n = {};
  for (const p of cal.publications) (n[p.reseau] ??= {})[p.statut] = (n[p.reseau][p.statut] ?? 0) + 1;
  console.table(n);
} else if (action === "prochains") {
  const [reseau, combien = "10"] = args;
  if (!RESEAUX[reseau]) stop("instagram | pinterest | youtube");
  const liste = cal.publications
    .filter((p) => p.reseau === reseau && p.statut === "pret" && Date.parse(p.quand) > Date.now() + 15 * 60_000)
    .sort((a, b) => Date.parse(a.quand) - Date.parse(b.quand))
    .slice(0, Number(combien))
    .map((p) => {
      const f = contenu(p.recette);
      return { ...p, texte: f.textes[FORMATS[p.format].texte], cles: fichiersDe(p.format, f).map((f) => `recettes/${p.recette}/${f}`) };
    });
  console.log(JSON.stringify(liste, null, 1));
} else if (action === "statut") {
  const [id, statut, buffer] = args;
  const p = cal.publications.find((x) => x.id === id) ?? stop(`${id} : inconnu`);
  if (!STATUTS.includes(statut)) stop(STATUTS.join(" | "));
  p.statut = statut;
  if (buffer) p.buffer = buffer;
  ecrire(FICHIER, cal);
} else if (action === "valider") {
  let n = 0;
  for (const p of cal.publications)
    if (args.includes(p.recette) && p.statut === "a-valider") {
      p.statut = "pret";
      n++;
    }
  ecrire(FICHIER, cal);
  console.log(`${n} publications prêtes`);
} else stop("verifier | etat | prochains | statut | valider");
