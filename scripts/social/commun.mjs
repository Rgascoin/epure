/** What the social scripts share. Finished files go to .cache/social/<slug>/, which git ignores. */
import { readFileSync, writeFileSync } from "node:fs";

export const SORTIE = process.env.SOCIAL_SORTIE ?? ".cache/social";
export const fiche = (slug) => `social/contenus/${slug}.json`;
export const contenu = (slug) => JSON.parse(readFileSync(fiche(slug), "utf8"));
export const ecrire = (file, data) => writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`);

/** The files each format needs, and the text it uses in the recipe's sheet. */
export const FORMATS = {
  reel: { fichiers: ["court-lea.mp4"], texte: "instagram_reel" },
  carrousel: { fichiers: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `carrousel-${n}.jpg`), texte: "instagram_carrousel" },
  epingle: { fichiers: ["epingle.png"], texte: "pinterest_photo" },
  "epingle-video": { fichiers: ["court-lea.mp4"], texte: "pinterest_video" },
  short: { fichiers: ["court-lea.mp4"], texte: "youtube_short" },
  // Les conseils (découpe, accord) : autant d'images que la fiche en décrit.
  conseil: { fichiers: (f) => f.carrousel.map((_, i) => `carrousel-${i + 1}.jpg`), texte: "instagram_carrousel" },
  "epingle-conseil": { fichiers: ["epingle.jpg"], texte: "pinterest_photo" },
  // Le film entier de la recette, en vertical.
  "film-entier": { fichiers: ["film-9x16-musique.mp4"], texte: "instagram_film" },
  video: { fichiers: ["film-16x9.mp4", "miniature-youtube.jpg"], texte: "youtube_video" },
};

/** The files of a format, for one sheet. */
export const fichiersDe = (format, f) => {
  const { fichiers } = FORMATS[format];
  return typeof fichiers === "function" ? fichiers(f) : fichiers;
};
