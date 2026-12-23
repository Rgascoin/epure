// mesure.mjs <recette> : nettoie les phrases de Léa et donne à chaque plan la durée de sa phrase
import { execFileSync as x } from "node:child_process";
import { SORTIE, contenu, ecrire, fiche } from "./commun.mjs";

const s = process.argv[2];
const o = contenu(s);
const coupe = "silenceremove=start_periods=1:start_threshold=-45dB,areverse";
o.court.forEach((c, i) => {
  const f = `${SORTIE}/${s}/son/${i}.wav`;
  const g = `${SORTIE}/${s}/son/${i}c.wav`;
  x("ffmpeg", ["-v", "error", "-y", "-i", f, "-af", `${coupe},${coupe},loudnorm=I=-18:TP=-2,aresample=48000`, g]);
  const d = Number(x("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", g]));
  c.s = Math.round(Math.max(1.7, d + 0.2) * 10) / 10;
});
ecrire(fiche(s), o);
console.log(o.court.reduce((t, c) => t + c.s, 0).toFixed(1));
