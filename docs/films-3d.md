# Films de recettes

Chaque recette peut avoir son film : une minute et demie, sans son, chaque étape montrée en 3D. Sur la page, il se regarde en entier, étape par étape à côté du texte, et tout seul en mode cuisine. Banc d’essai : la tartiflette.

Un film s’écrit en **un petit fichier de données**. Tout le reste est calculé : durées, caméra, lumière, chutes, minuteur, vignettes. Lire cette page suffit ; inutile d’ouvrir `lib/film/`.

## Faire un film (≈ 5 commandes)

```bash
pnpm film:new gratin-dauphinois      # brouillon tiré de la recette : content/recipes/<slug>/film.ts
# relire le fichier : textes « À REVOIR », décors, verbes
pnpm film:check gratin-dauphinois    # dit exactement quoi corriger
pnpm dev                             # dans un autre terminal
pnpm film:sheet gratin-dauphinois    # UNE image à regarder : .cache/films/<slug>.jpg (15 secondes)
pnpm film:export gratin-dauphinois   # vidéos, vignettes et film.json (≈ 25 min de calcul, aucune intervention)
pnpm film:publish gratin-dauphinois  # envoi des fichiers à Cloudflare R2, vérification, puis bascule du site
```

Retirer `draft: true` avant l’export définitif : c’est ce qui met le film sur le site. Changer `film.ts` ensuite demande un nouvel export.

`film:sheet --at 12,14` agrandit des instants, `--tall` montre le format téléphone. `film:export --social 9x16` fait une vidéo avec ses textes, à publier ailleurs.

## Sur un PC Windows, avec une carte Nvidia

À installer une fois, dans PowerShell :

```powershell
winget install Git.Git
winget install OpenJS.NodeJS.LTS       # Node 22 ou plus
winget install ffmpeg                  # la version complète, pas « Essentials » : il faut libsvtav1
# fermer puis rouvrir PowerShell
npm install -g pnpm@10 playwright
playwright install chromium
git clone https://github.com/rgascoin/epure.git
cd epure
pnpm install
```

Si PowerShell refuse d’exécuter `pnpm` ou `playwright` (« l’exécution de scripts est désactivée »), taper `pnpm.cmd` et `playwright.cmd`, ou utiliser l’invite de commandes classique.

Ensuite, les commandes de la section précédente, avec `--gpu` pour que la carte dessine :

```powershell
git switch main; git pull; git switch -c film-gratin-dauphinois
pnpm film:new gratin-dauphinois
pnpm dev                                    # dans une autre fenêtre, à laisser ouverte
pnpm film:check gratin-dauphinois
pnpm film:sheet gratin-dauphinois --gpu     # puis ouvrir .cache\films\gratin-dauphinois.jpg
pnpm film:sheet gratin-dauphinois --gpu --tall
pnpm film:export gratin-dauphinois --gpu
pnpm film:publish gratin-dauphinois
git add content/recipes/gratin-dauphinois
git commit -m "Film du gratin dauphinois"
git push -u origin film-gratin-dauphinois   # puis ouvrir la pull request et la fusionner
```

- La première ligne doit nommer la carte (« Carte graphique : … NVIDIA … »). Si un avertissement dit qu’elle n’est pas utilisée : mettre le pilote à jour, puis Paramètres Windows, Écran, Graphismes, et choisir « Performances élevées » pour le Chromium de Playwright (`%LOCALAPPDATA%\ms-playwright`). Sans la carte, tout marche aussi, plus lentement.
- `--workers 6` ou `8` va plus vite si la carte et la mémoire suivent ; 4 par défaut. Un calcul arrêté reprend où il en était.
- Tant que le calcul tourne, ne pas toucher à `film.ts` ni à `lib/film/`, et garder le PC éveillé.
- Regarder les deux vidéos dans `public\films\<slug>\` avant `film:publish`, en large et en vertical.

### La clé Cloudflare

À faire une fois, sans jamais la coller dans une conversation, un message ou un fichier suivi par git :

1. Sur dash.cloudflare.com : Mon profil, Jetons d’API, Créer un jeton, Jeton personnalisé. Une seule autorisation : Compte, **Workers R2 Storage**, **Modifier**, limitée à son compte. (Les jetons créés depuis la page R2 en « Object Read & Write » sont faits pour l’accès S3, que `film:publish` n’utilise pas.)
2. Créer à la racine du projet un fichier `.env.local` (`notepad .env.local`, et vérifier qu’il ne finit pas par `.txt`). Git l’ignore, `film:publish` le lit :

   ```
   CLOUDFLARE_API_TOKEN=le jeton
   CLOUDFLARE_ACCOUNT_ID=l’identifiant du compte
   ```

   L’identifiant est dans l’adresse du tableau de bord, juste après `dash.cloudflare.com/`.

Si Claude travaille sur ce PC, lui demander de lancer `pnpm film:publish`, jamais d’ouvrir `.env.local`. En cas de doute sur la clé, la révoquer sur la même page et en créer une autre.

## Le script

Exemples complets : `content/recipes/tartiflette/film.ts` (plat, four) et `content/recipes/gateau-au-yaourt/film.ts` (saladier, moule).

Une scène = un décor (`set`) et ses chapitres. Un chapitre montre une étape (`step` = son titre exact : le numéro et les minutes viennent de la recette) ou porte un `title`.

| `set`                               | Ce qu’on y met                                                                                                              |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `table`                             | `items` : aliments avec leur `label` (« 200 g de lardons ») ; se rangent tout seuls. `dish` : `plat` ou `moule`             |
| `sauteuse`, `casserole`, `saladier` | `holds` : ce qu’il contient au départ (`{ add, done }`, `{ pour, level }`) ; chaque chapitre a ses verbes `do`              |
| `planche`                           | `food`, et `peel: true` s’il s’épluche, `chop: true` s’il se hache                                                          |
| `plat`, `moule`, `four`, `service`  | les mêmes `contents` : `under` (morceaux) et `cover` (`gratin`, `reblochon`, `gateau`) ; `prepare`, `beside`                |
| `bain-marie`                        | comme `saladier`, posé sur une casserole                                                                                    |
| `frigo`                             | `holds` (saladier, bocal, truffes, roses, saumon), `colour`, `freezer: true` ; le minuteur tourne, en heures au-delà de 3 h |

Les décors à **actes** : chaque chapitre y joue un geste, `act`, et rien d’autre à régler.

| `set`                                                    | `act`                                                                    | Exemple                |
| -------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------- |
| `plaque` (`what` : `truffe`, `rose`)                     | `papier`, `poser`, `rouler`, `enrober`, `servir`                         | truffes-au-chocolat    |
| `blinis`                                                 | `cuire`, `garnir`                                                        | blinis                 |
| `volaille` (`bird`, `roast`, `stuffing`), sur la planche | `sortir`, `farcir`, `brider`, `beurrer`, `sonder`, `reposer`, `decouper` | dinde-farcie           |
| `volaille`, au four (une scène à part)                   | `couvert`, `flanc`, `autre flanc`, `dos`, `dorer`                        | chapon-roti            |
| `saumon`                                                 | `aretes`, `refermer`, `rincer`, `trancher`                               | saumon-gravlax         |
| `croque` (`griller` dans une scène à part)               | `beurrer`, `monter`, `griller`, `couper`                                 | croque-monsieur        |
| `bocal` (`colour`)                                       | `empoter`                                                                | caramel-au-beurre-sale |

**Verbes** (`do`) : ceux d’un même objet vont ensemble, les objets se suivent.

| Verbe                           | Effet                                                                              |
| ------------------------------- | ---------------------------------------------------------------------------------- |
| `add: "lardons*34"`             | des morceaux tombent (nombre facultatif)                                           |
| `pour: "vin blanc", level: 0.9` | on verse ; `level` : hauteur atteinte, de 0 à 1                                    |
| `cook: 1`                       | cuisson, de 0 (cru) à 1 (doré) ; lance le minuteur de l’étape                      |
| `stir: 1.7`                     | tours de spatule                                                                   |
| `reduce: 0.1`                   | le liquide s’évapore ; part qui reste                                              |
| `sprinkle: "poivre"`            | sel, poivre, sucre, persil, farine, cacao                                          |
| `blend: "#f8e6ae"`              | au saladier : une pâte lisse de cette couleur ; en casserole : le liquide la prend |
| `coat: "#4a2616"`               | au saladier : les morceaux sont enrobés, entiers                                   |
| `drip: true`                    | avec `pour` : goutte à goutte                                                      |
| `firm: 0.9`                     | au saladier : le mélange tient les sillons du fouet                                |
| `rise: true, level: 0.6`        | au saladier : la pâte lève                                                         |
| `off: true`                     | hors du feu, jusqu’au prochain `cook`                                              |
| `foam: true`                    | avec `pour`, en casserole : ça monte et ça crache                                  |
| `poke: true`                    | la pointe du couteau vérifie                                                       |

`tool` change ce qui remue (`fouet`, `spatule`).

`sign` : le signe que c’est prêt (45 caractères). `line` : quoi faire (90 caractères). `notes` : écrites à la main, `on` désigne un aliment. `seconds` : seulement si la durée proposée ne va pas.

## Un aliment, un geste qui manquent

- **Aliment** : une ligne dans `lib/film/foods.ts` (forme du morceau, couleurs cru, cuit, doré, aspect entier).
- **Geste ou décor** : dans `lib/film/sets/`. Il servira à toutes les recettes suivantes ; le faire générique, puis vérifier que la tartiflette et le gâteau n’ont pas bougé (`film:sheet`).
- Ne pas forcer : une étape sans image vaut mieux qu’une image fausse. Le contrôle demande les deux tiers des étapes.

## La qualité, non négociable

Regarder la planche avant tout export : le geste est-il juste, lisible, appétissant ? Rien ne traverse rien, aucune note ne se superpose, les couleurs du plat fini sont celles de la photo. Un film moyen reste en brouillon.

## Comment ça marche

Un film est une fonction du temps : `FilmStage.draw(t)` peint l’instant `t`, sans simulation ni hasard. L’atelier `/experiences/film/<slug>` le joue en direct (développement seulement, 404 en production) et l’exporteur le photographie. Le site ne charge jamais three.js pour un film : il lit une vidéo muette et sans texte (`public/films/<slug>/`), et `components/film/words.tsx` pose les mots par-dessus, en HTML, d’après `film.json`.

Chaque vidéo existe en deux fichiers : AV1 (`wide.av1.mp4`), environ un tiers plus léger, que le navigateur prend s’il sait le lire, et H.264 (`wide.mp4`), en secours pour tous les autres et pour les moteurs de recherche. L’export fait les deux ; son `ffmpeg` doit avoir `libx264` et `libsvtav1`.

Un film pèse environ 23 Mo : ses fichiers vont dans Cloudflare R2 (espace `epure-films`), **jamais dans le dépôt**. `film:export` les écrit dans `public/films/<slug>/`, pour les regarder sur sa machine ; `film:publish` les envoie dans `<slug>/<version>/`, relit chacun à l’adresse publique, puis écrit `hosted: true` dans `film.json` et efface la copie locale. Seul `film.json` se committe. Un nouvel export a une nouvelle version, donc un nouveau dossier : le site en ligne garde l’ancien jusqu’à la fusion. L’adresse publique est `FILMS_URL`, dans `lib/film/record.ts`.

Regrouper les films dans une même PR : le plan gratuit de Vercel accepte 100 déploiements par jour, et chaque branche poussée puis chaque fusion en compte un. Au-delà, Vercel répond « Deployment rate limited » et rien ne part en ligne avant que des places se libèrent.

La clé Cloudflare n’est ni dans le dépôt ni dans une variable : l’environnement Claude « epure » l’ajoute aux requêtes. Ailleurs, elle se range dans `.env.local` (voir « Sur un PC Windows »). `--upload-only` envoie les fichiers sans rien changer au site.
