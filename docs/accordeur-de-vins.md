# L’accordeur de vins : maquette, implémentation, référencement

État au 22 décembre 2026 : maquette dans la branche `claude/accordeur-de-vins`. Rien n’est en production (`lib/wine/gate.ts`). Entrée des maquettes : `/outils/vins/maquettes`.

## 1. L’idée

Les recettes disent déjà quoi boire. Sur 188 fiches, 102 nomment un vin ou une famille de vins dans « À boire avec » (55 plats sur 60, 26 entrées sur 32, 16 desserts sur 31). L’outil ne réécrit pas ces conseils : il les **lit**, les explique, et répond à « et si je sers autre chose ? ».

Trois directions ont été maquettées sur les mêmes données : A « La carte », B « L’assiette et le verre », C « Le plan des goûts ». Recommandation : **B pour l’outil, A pour les pages « Quel vin avec… »**. C est écartée, deux axes ne montrent ni le sucre, ni les tanins, ni l’iode.

## 2. Implémentation

### Ce qui s’écrit, ce qui se calcule

| Donnée                                                                              | Où                      | Écrite ou calculée                                                                       |
| ----------------------------------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------- |
| Le vin conseillé                                                                    | `pairing` de la recette | déjà écrit, lu par `winesIn()` et `familiesIn()`                                         |
| 80 noms de vins, leur famille, leur région                                  | `lib/wine/names.ts`     | écrit une fois ; un test signale tout conseil de vin que le dictionnaire ne comprend pas |
| 10 familles : profil, arômes, températures, exemples sourcés                        | `lib/wine/families.ts`  | écrit une fois                                                                           |
| Profil du plat : gras, acidité, sucre, sel, puissance, viande, iode, piment (0 à 4) | `lib/wine/dishes.ts`    | écrit ; gras, sucre et sel peuvent être préremplis (voir plus bas)                       |
| Pourquoi, vin à éviter, boisson sans alcool, 2 réglages « et si »                   | `lib/wine/dishes.ts`    | écrit, une fiche par plat                                                                |
| Les fils (huit règles), le classement des familles, la réponse aux « et si »        | `lib/wine/engine.ts`    | calculé, sans dépendance, testé                                                          |
| Recettes par vin et par famille                                                     | `lib/wine/index.ts`     | calculé sur tout le carnet                                                               |

Deux garde-fous dans `tests/wine.test.ts` : le calcul ne juge jamais mauvais un vin que la recette conseille, et le vin déconseillé est bien jugé mauvais. Le classement n’est jamais affiché comme une note.

Préremplissage : gras, sucre et sel déduits des valeurs nutritionnelles tombent à un cran près de ma saisie 57 fois sur 60 (exactement 31 fois). C’est un brouillon utile, à relire. La puissance, l’acidité et le piment ne se déduisent pas.

### Pages

| Adresse                           | Contenu                                                        | Nombre                                    |
| --------------------------------- | -------------------------------------------------------------- | ----------------------------------------- |
| `/outils/vins`                    | l’outil, le nuancier, les règles, les questions                | 1                                         |
| `/outils/vins/avec/<recette>`     | « Quel vin avec une tartiflette ? »                            | 20 dans la maquette, une centaine au plus |
| `/outils/vins/familles/<famille>` | arômes, noms à connaître, recettes                             | 10                                        |
| page recette                      | l’encart `WineForDish`, à la place de la case « À boire avec » | toutes celles qui ont une fiche           |

### Étapes

1. **Valider** la direction, les textes et le point juridique (section 4).
2. **Relire les sources.** Le réseau de la session bloquait les sites : les fiches du Guide Hachette et de l’INAO ont été consultées par les extraits d’un moteur de recherche, pas ouvertes. À faire avant toute publication, page par page (32 appellations).
3. **Ouvrir l’outil** avec les 20 plats : retirer `gate.ts`, l’entrée `noindex` du layout et les maquettes, déclarer l’outil dans `lib/tools.ts` (menus, plan du site et `llms.txt` suivent), ajouter les pages filles au plan du site comme pour la découpe, faire l’image de partage et le dessin de la carte d’outil.
4. **Poser l’encart** dans `app/recettes/[slug]/page.tsx`, une fois les films 3D fusionnés.
5. **Étendre par lots** de 20 plats, avec relecture.

### Coût pour couvrir le carnet

Il reste 83 recettes qui parlent de vin et n’ont pas de fiche : autant de fiches d’une quinzaine de lignes, soit quatre lots de 20 environ. Les 85 autres recettes n’ont pas besoin de page : goûters, sauces, accompagnements. Le temps qui compte est celui de la relecture. Aucun service payant, aucune donnée extérieure, aucun impact sur les pages existantes tant que l’encart n’est pas posé.

## 3. Référencement

### Ce qu’on vise

| Intention      | Exemples de requêtes                                                                                    | Page                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Un plat précis | quel vin avec une tartiflette, vin avec raclette, vin pour magret de canard, quel vin avec le foie gras | `/outils/vins/avec/…`                                               |
| La méthode     | accord mets et vins, accord vin et fromage fondu, pourquoi le rouge va mal avec le poisson              | `/outils/vins`                                                      |
| Une famille    | vin blanc sec et vif, vin rouge léger, vin doux naturel                                                 | `/outils/vins/familles/…`                                           |
| À l’envers     | que manger avec un madiran, quel plat avec un sancerre                                                  | l’outil, « J’ai une bouteille » (pas de page dédiée pour l’instant) |
| Sans alcool    | que boire sans alcool avec une raclette                                                                 | un passage de chaque page de plat                                   |

**Ce que je ne peux pas mesurer d’ici** : le volume de ces requêtes, leur difficulté, la position actuelle du site. Il faut la Search Console (requêtes contenant « vin » qui affichent déjà nos recettes) ou un outil payant. J’ai seulement constaté, sur une recherche « quel vin avec une tartiflette », que les résultats sont surtout des cavistes et des guides de vin. Un carnet de cuisine sans rien à vendre s’en distingue, mais ces sites sont installés : aucune promesse de position.

### Maillage

- Recette → sa page « Quel vin avec… » et l’outil réglé sur le plat (encart).
- Page de plat → la recette en premier, la famille, six plats voisins.
- Famille → ses plats, et toutes les recettes qui citent un de ses vins.
- Hub des outils, menu et pied de page → l’outil.

### Le risque, et la parade

Google sanctionne les pages créées en série pour capter des requêtes proches ([règles antispam](https://developers.google.com/search/docs/essentials/spam-policies)). Donc : une page par plat **seulement** si elle a son propre « pourquoi », son vin à éviter et ses « et si » ; pas de page « vin avec poulet rôti au citron » à côté de « vin avec poulet rôti » ; pas de page par appellation. La recette garde sa ligne sur le vin, et la page de plat ne répète pas la recette. On publie 20 pages, on attend quelques semaines, on regarde la Search Console, puis on continue ou on fusionne dans les recettes.

### Données structurées

En place dans la maquette : `WebPage`, `BreadcrumbList`, `WebApplication` et `ItemList` pour l’outil, `FAQPage` sur la page de l’outil seulement. Google réserve l’affichage enrichi des FAQ aux sites [publics et de santé](https://developers.google.com/search/docs/appearance/structured-data/faqpage) : elle sert à la compréhension, pas à gagner de la place dans les résultats. Pas de `Product` ni de note : rien n’est à vendre et rien n’est noté.

## 4. Alcool : à faire valider par un juriste

Je ne tranche pas ces points.

- **Information ou publicité ?** L’article L3323-3-1 du code de la santé publique écarte de la publicité certains contenus sur les terroirs et le patrimoine gastronomique. Notre outil y ressemble (aucune marque, aucun domaine, aucun prix, aucun lien marchand). À confirmer, surtout pour les vins cités sans signe d’origine.
- **Jurisprudence récente** : un arrêt de la Cour de cassation du 20 janvier 2026 ([24-83.474](https://www.legifrance.gouv.fr/juri/id/JURITEXT000053402932)) concerne des mentions sur un site internet. Je n’en ai lu qu’un extrait.
- **Message sanitaire** : la maquette affiche partout « L’abus d’alcool est dangereux pour la santé, à consommer avec modération ». Est-ce nécessaire pour un contenu non publicitaire, et suffisant ?
- **Jeune public** : le site a des recettes de goûters. L’encart n’y apparaît pas. Faut-il aller plus loin ?
- **Partenariat futur** : tout lien payé, échantillon ou affiliation changerait la réponse à la première question.
- Le nom du Guide Hachette est cité comme source, avec un lien. Aucun texte n’en est recopié.
