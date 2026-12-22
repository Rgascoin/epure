# Films de recettes en 3D (expérience)

Un petit film three.js qui montre chaque étape d’une recette. Banc d’essai : la tartiflette (83 secondes, les 8 étapes).

**Rien n’est publié.** La page `/experiences/film/<slug>` n’est liée nulle part, n’est pas indexée, n’est pas dans le sitemap, et le site de production répond « page introuvable » (`VERCEL_ENV === "production"`).

## Voir et exporter

```bash
pnpm dev                                                   # puis http://localhost:3000/experiences/film/tartiflette
node scripts/film-export.mjs tartiflette --scale 1.5       # .cache/films/tartiflette-16x9.mp4, 1080p
node scripts/film-export.mjs tartiflette --format 9x16     # vertical, pour les réseaux
```

`?t=65` ouvre à la 65e seconde, `?rendu=leger` donne le rendu des téléphones.

## Le principe

Un film est une **fonction du temps** : `FilmStage.draw(t)` peint l’instant `t`, quel que soit ce qui était à l’écran avant. Pas de simulation, pas de hasard, pas de transition CSS. On peut donc reculer, sauter à une étape, figer une image, et exporter une vidéo exacte sur une machine lente.

| Fichier                    | Rôle                                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `lib/film/films/<slug>.ts` | Le scénario : scènes, chapitres, durées, textes courts, notes à la main                   |
| `lib/film/scenes/`         | Les décors réutilisables : casserole, sauteuse, déglaçage, planche, plat, four, table     |
| `lib/film/props/`          | Ustensiles et ingrédients, dessinés par le code (aucun modèle ni texture à télécharger)   |
| `lib/film/fx.ts`           | Vapeur, flammes, liquides, bulles, versement, grains, morceaux qui tombent et qu’on remue |
| `lib/film/stage.ts`        | Le studio : lumière, ombres, caméra, rendu, raccords entre scènes                         |
| `components/film/`         | Le lecteur : textes en HTML, chapitres, lecture, clavier                                  |

Une unité vaut 10 cm : chaque objet a sa vraie taille. Les titres et les minutes viennent de la recette (`step` = le titre exact de l’étape) ; `tests/film.test.ts` vérifie que toutes les étapes y sont, dans l’ordre.

## Ajouter une recette

1. Écrire `lib/film/films/<slug>.ts` et l’ajouter à `films/index.ts`.
2. Reprendre les scènes existantes (`boil({ potatoes: 9 })`, `fry({ lardons, onions })`…). Pour un geste ou un ingrédient nouveau, ajouter un décor ou un accessoire.
3. Regarder le film image par image : `--width 480 --fps 4` suffit pour juger le mouvement.

## Ce qui reste à faire avant de publier

- Mesurer la fluidité sur de vrais téléphones (jamais fait : seulement un rendu logiciel, sans carte graphique).
- Rendre `boil`, `fry` et `peelAndSlice` moins liés à la tartiflette : ils ne connaissent encore que ses ingrédients.
- Choisir entre le film en direct (interactif, plus lourd pour l’appareil) et la vidéo exportée (légère, partout pareille).
