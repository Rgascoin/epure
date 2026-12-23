// faits.mjs <recette> ... : quantités, étapes et minutage du film, pour écrire une fiche sans rien inventer
import { readFileSync } from "node:fs";

for (const s of process.argv.slice(2)) {
  const t = readFileSync(`content/recipes/${s}/index.ts`, "utf8");
  const film = JSON.parse(readFileSync(`content/recipes/${s}/film.json`, "utf8"));
  const champ = (r) => r.exec(t)?.[1] ?? "?";
  console.log(`=== ${s} | ${champ(/title: "([^"]*)/)} | pour ${champ(/servings: (\d+)/)} | ${champ(/times: \{([^}]*)/)}`);
  // Tout le début du fichier (ingrédients), puis chaque texte d'étape : c'est la recette qui fait foi, pas le film.
  for (const l of t.split("\n")) if (/\b(qty|unit|name|note):|^\s*text: "/.test(l)) console.log(l.trim().slice(0, 420));
  for (const c of film.chapters) console.log(`${c.start}-${c.end} s, image ${c.still} | ${c.step || "*"} | ${c.line}`);
}
