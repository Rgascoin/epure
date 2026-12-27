# L’accordeur de vins : fonctionnement, référencement, écriture

État au 22 décembre 2026 : en ligne avec 20 plats et 10 familles. Direction B pour l’outil, A pour les pages de plat. L’encart de recette prévu au départ a été remplacé par un simple lien et le message sanitaire dans la case « À boire avec » : un grand verre dessiné sur une page de recette mettait trop l’alcool en avant.

## 1. L’idée

Les recettes disent déjà quoi boire. Sur 188 fiches, 102 nomment un vin ou une famille de vins dans « À boire avec » (55 plats sur 60, 26 entrées sur 32, 16 desserts sur 31). L’outil ne réécrit pas ces conseils : il les **lit**, les explique, et répond à « et si je sers autre chose ? ».

Trois directions ont été maquettées sur les mêmes données : A « La carte », B « L’assiette et le verre », C « Le plan des goûts ». Recommandation : **B pour l’outil, A pour les pages « Quel vin avec… »**. C est écartée, deux axes ne montrent ni le sucre, ni les tanins, ni l’iode.

## 2. Implémentation

### Ce qui s’écrit, ce qui se calcule

| Donnée                                                                              | Où                      | Écrite ou calculée                                                                       |
| ----------------------------------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------- |
| Le vin conseillé                                                                    | `pairing` de la recette | déjà écrit, lu par `winesIn()` et `familiesIn()`                                         |
| 80 noms de vins, leur famille, leur région                                          | `lib/wine/names.ts`     | écrit une fois ; un test signale tout conseil de vin que le dictionnaire ne comprend pas |
| 10 familles : profil, arômes, températures, exemples sourcés                        | `lib/wine/families.ts`  | écrit une fois                                                                           |
| Profil du plat : gras, acidité, sucre, sel, puissance, viande, iode, piment (0 à 4) | `lib/wine/dishes.ts`    | écrit ; gras, sucre et sel peuvent être préremplis (voir plus bas)                       |
| Pourquoi, vin à éviter, boisson sans alcool, 2 réglages « et si »                   | `lib/wine/dishes.ts`    | écrit, une fiche par plat                                                                |
| Les fils (huit règles), le classement des familles, la réponse aux « et si »        | `lib/wine/engine.ts`    | calculé, sans dépendance, testé                                                          |
| Recettes par vin et par famille                                                     | `lib/wine/index.ts`     | calculé sur tout le carnet                                                               |

Deux garde-fous dans `tests/wine.test.ts` : le calcul ne juge jamais mauvais un vin que la recette conseille, et le vin déconseillé est bien jugé mauvais. Le classement n’est jamais affiché comme une note.

Préremplissage : gras, sucre et sel déduits des valeurs nutritionnelles tombent à un cran près de ma saisie 57 fois sur 60 (exactement 31 fois). C’est un brouillon utile, à relire. La puissance, l’acidité et le piment ne se déduisent pas.

### Pages

| Adresse                           | Contenu                                                       | Nombre                          |
| --------------------------------- | ------------------------------------------------------------- | ------------------------------- |
| `/outils/vins`                    | l’outil, le nuancier, les règles, les questions               | 1                               |
| `/outils/vins/avec/<recette>`     | « Quel vin avec une tartiflette ? »                           | 20, une centaine au plus        |
| `/outils/vins/familles/<famille>` | arômes, noms à connaître, recettes                            | 10                              |
| page recette                      | un lien et le message sanitaire dans la case « À boire avec » | toutes celles qui ont une fiche |

### Vérifications faites avant la mise en ligne

Les fiches du Guide Hachette des vins des 32 appellations citées ont été ouvertes et comparées une à une le 22 décembre 2026 (cépages, arômes, températures) ; une vingtaine d’entrées ont été corrigées. Les niveaux des profils restent notre appréciation, et la page le dit.

### Ajouter un plat

Une entrée dans `lib/wine/dishes.ts`. La page, le plan du site, l’image de partage et le lien depuis la recette suivent. Procéder par lots de 20, avec relecture.

### Coût pour couvrir le carnet

Il reste 83 recettes qui parlent de vin et n’ont pas de fiche : autant de fiches d’une quinzaine de lignes, soit quatre lots de 20 environ. Les 85 autres recettes n’ont pas besoin de page : goûters, sauces, accompagnements. Le temps qui compte est celui de la relecture. Aucun service payant, aucune donnée extérieure.

## 3. Référencement

### Ce qu’on vise

| Intention      | Exemples de requêtes                                                                                    | Page                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Un plat précis | quel vin avec une tartiflette, vin avec raclette, vin pour magret de canard, quel vin avec le foie gras | `/outils/vins/avec/…`                                        |
| La méthode     | accord mets et vins, accord vin et fromage fondu, pourquoi le rouge va mal avec le poisson              | `/outils/vins`                                               |
| Une famille    | vin blanc sec et vif, vin rouge léger, vin doux naturel                                                 | `/outils/vins/familles/…`                                    |
| À l’envers     | que manger avec un madiran, quel plat avec un sancerre                                                  | l’outil, « J’ai un vin » (pas de page dédiée pour l’instant) |
| Sans alcool    | que boire sans alcool avec une raclette                                                                 | un passage de chaque page de plat                            |

**Ce que je ne peux pas mesurer d’ici** : le volume de ces requêtes, leur difficulté, la position actuelle du site. Il faut la Search Console (requêtes contenant « vin » qui affichent déjà nos recettes) ou un outil payant. J’ai seulement constaté, sur une recherche « quel vin avec une tartiflette », que les résultats sont surtout des cavistes et des guides de vin. Un carnet de cuisine sans rien à vendre s’en distingue, mais ces sites sont installés : aucune promesse de position.

### Maillage

- Recette → sa page « Quel vin avec… » et l’outil (lien dans « À boire avec »).
- Page de plat → la recette en premier, la famille, six plats voisins.
- Famille → ses plats, et toutes les recettes qui citent un de ses vins.
- Hub des outils, menu et pied de page → l’outil.

### Le risque, et la parade

Google sanctionne les pages créées en série pour capter des requêtes proches ([règles antispam](https://developers.google.com/search/docs/essentials/spam-policies)). Donc : une page par plat **seulement** si elle a son propre « pourquoi », son vin à éviter et ses « et si » ; pas de page « vin avec poulet rôti au citron » à côté de « vin avec poulet rôti » ; pas de page par appellation. La recette garde sa ligne sur le vin, et la page de plat ne répète pas la recette. On publie 20 pages, on attend quelques semaines, on regarde la Search Console, puis on continue ou on fusionne dans les recettes.

### Données structurées

En place : `WebPage`, `BreadcrumbList`, `WebApplication` et `ItemList` pour l’outil, `FAQPage` sur la page de l’outil seulement. Google réserve l’affichage enrichi des FAQ aux sites [publics et de santé](https://developers.google.com/search/docs/appearance/structured-data/faqpage) : elle sert à la compréhension, pas à gagner de la place dans les résultats. Pas de `Product` ni de note : rien n’est à vendre et rien n’est noté.

## 4. Alcool : la règle d’écriture

Ce n’est pas un avis juridique.

- **Le cadre** (texte lu le 22 décembre 2026 dans une [copie publique des données de la DILA](https://github.com/LeMyst/Codes), faute d’accès automatique à Légifrance). L’article L3323-3-1 du code de la santé publique ne considère pas comme une publicité « les contenus, images, représentations, descriptions, commentaires ou références relatifs à une région de production, […] à un terroir, […] au savoir-faire, à l’histoire ou au patrimoine culturel, gastronomique ou paysager liés à une boisson alcoolique disposant d’une identification de la qualité ou de l’origine ». L’article L3323-4 limite la publicité à l’origine, la dénomination, la composition, le mode d’élaboration et de consommation, et à « des références objectives relatives à la couleur et aux caractéristiques olfactives et gustatives du produit », avec le message sanitaire. Le site n’est pas une publicité (aucune marque, aucun vendeur, aucun partenaire), mais on écrit comme si la seconde liste s’appliquait.
- **On écrit** : l’origine, le cépage, la couleur, les arômes, le goût, la température, pourquoi deux goûts s’accordent.
- **On n’écrit pas** : la fête, la convivialité, la séduction, le plaisir de boire, une quantité présentée comme suffisante, un superlatif, un bienfait, une marque, un domaine, un prix, un lien marchand.
- **Toujours** : le message « L’abus d’alcool est dangereux pour la santé, à consommer avec modération », et une boisson sans alcool par plat. `tests/wine.test.ts` vérifie les deux, ainsi que les mots à éviter.
- **Jeune public** : aucun goûter n’a de page, et aucun ne conseille d’alcool dans « À boire avec » (règle de `lib/recipe-rules.ts`).
- **À revoir avec un juriste** avant tout partenariat, échantillon, affiliation ou lien payé : la réponse changerait.
