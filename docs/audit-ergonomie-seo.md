# Audit d’Épure : ergonomie, navigation, SEO, qualité de vie

_22 décembre 2026_

## L’essentiel en dix lignes

- **La base est saine.** Les 229 pages du plan du site répondent, aucune n’est orpheline, et l’audit d’accessibilité ne trouve aucun défaut sur 16 pages types. Il n’y a rien à refondre.
- **Un défaut fait rater des plats.** Quand on change les portions, les étapes gardent les anciennes doses. J’ai repéré 54 recettes touchées sur 188.
- **La recherche passe à côté.** « Sans gluten » ne trouve rien, alors que 50 recettes portent l’étiquette. « Poire » donne d’abord des poireaux. Une faute de frappe donne une page vide.
- **Le mode cuisine déborde sur téléphone.** Le bouton du minuteur est hors de l’écran dans 59 étapes sur 63, et le film ne laisse que trois lignes de texte. À corriger avant de faire d’autres films.
- **L’accordeur de vins a sa place dans « Outils ».** Il vient d’être mis en ligne, avec trois défauts à corriger vite, dont neuf goûters qui proposent de l’alcool.
- **Deux dates pressent.** La page Noël promet un rétroplanning qui n’existe pas, et le 2 janvier l’accueil mettra en avant une collection de galettes à deux recettes, sans page.
- **Le site n’a pas de mémoire.** Aucun favori, aucun historique : une recette vue la semaine dernière est à rechercher de zéro.
- **L’impression et le partage sont à reprendre.** Une recette s’imprime en 12 pages, et la moitié des images d’aperçu dépassent la taille admise par WhatsApp.
- **« Quoi manger ce soir » manque aussi de plats.** 3 plats sur 60 tiennent en 30 minutes, 8 sont étiquetés végétariens.
- **Côté SEO, la technique est faite.** Ce qui reste à gagner tient aux liens entre recettes, à quelques pages permanentes et à la signature. Le trafic et les positions ne se voient pas d’ici.

## Les cinq actions à faire en premier

Effort : petit, une retouche localisée ; moyen, plusieurs composants ; gros, une fonction nouvelle ou beaucoup de contenu.

### 1. Faire suivre les doses dans les étapes

Priorité haute · effort petit, puis moyen

![Tiramisu pour 16 : la liste demande 200 g de sucre.](audit-ergonomie-seo/portions-1.jpg)

_Tiramisu pour 16 : la liste demande 200 g de sucre._

![L’étape 3 en verse toujours 80 g, comme pour 8.](audit-ergonomie-seo/portions-2.jpg)

_L’étape 3 en verse toujours 80 g, comme pour 8._

**Le problème.** Le réglage des portions recalcule la liste, pas le texte des étapes. Sur le [tiramisu](https://www.epure-cuisine.fr/recettes/tiramisu) pour 16, on achète 200 g de sucre et les étapes en font verser 80, puis « les 20 g de sucre restants » : la moitié. J’ai trouvé 91 étapes de ce type dans 54 recettes, par script, avec relecture d’un échantillon. Certaines notes d’ingrédient ont le même défaut : le bœuf bourguignon pour 10 affiche 1,25 l, « soit une bouteille ».

**La solution.** Tout de suite, un avertissement au-dessus des étapes et en mode cuisine dès que les portions changent : « Les doses citées ici sont pour 8, multipliez par 2. » Ensuite, baliser ces doses dans les textes pour qu’elles passent par le même calcul que la liste, avec un test qui signale les oublis.

**L’effet attendu.** La promesse « au gramme près » tient aussi quand on reçoit du monde.

**Pourquoi à cette place.** C’est le seul défaut trouvé qui fait rater un plat, et l’avertissement suffit à l’éviter.

### 2. Caler le calendrier avant le 2 janvier

Priorité haute · effort petit

**Le problème.** La [page Noël](https://www.epure-cuisine.fr/collections/noel) annonce, dans son texte et dans sa description Google, « un rétroplanning pour ne pas tout faire le 24 » : il n’existe pas. Ses 24 recettes mélangent bûche, chapon et sablés sans les ranger. Le 2 janvier, l’accueil passera à « C’est le mois de la galette » avec deux cartes et aucune page à ouvrir, car une collection n’a sa page qu’à partir de trois recettes. `/collections/galette-des-rois` répond 404.

**La solution.** Retirer la promesse, ou l’écrire. Publier une troisième galette (la pomme-frangipane est déjà notée dans la liste de travail), ce qui ouvre la page. Ranger les collections par entrée, plat et dessert : le composant sait le faire, la page lui passe une catégorie unique.

**L’effet attendu.** Un menu de fête se compose d’un coup d’œil, et janvier a sa page.

**Pourquoi à cette place.** L’échéance est dans onze jours, et le travail est court.

### 3. Réparer la recherche

Priorité haute · effort moyen

![« Poire » donne d’abord des poireaux.](audit-ergonomie-seo/recherche-1.jpg)

_« Poire » donne d’abord des poireaux._

![« Sans gluten » ne trouve rien, sans aucun filtre coché.](audit-ergonomie-seo/recherche-2.jpg)

_« Sans gluten » ne trouve rien, sans aucun filtre coché._

![Premier écran de « Recettes » : le champ de recherche affleure en bas.](audit-ergonomie-seo/recettes.jpg)

_Premier écran de « Recettes » : le champ de recherche affleure en bas._

**Le problème.** La recherche compare des bouts de mots. « Pois » trouve 112 recettes, « noix » 84, « poire » commence par trois recettes de poireaux. Elle ignore les étiquettes de régime : « végétarien » en trouve 6 sur 100, « sans gluten » 0 sur 50. « Tiramissu » et « bœuf bourgignon » ne donnent rien. « Sans œuf » propose la quiche lorraine, ce qui est gênant pour une allergie. Enfin, le champ n’existe pas sur l’accueil et, sur la [page Recettes](https://www.epure-cuisine.fr/recettes) d’un iPhone 14, il occupe les pixels 622 à 686 d’un écran de 664.

**La solution.** Comparer des débuts de mots entiers. Indexer régimes et durées. Proposer « Vouliez-vous dire tiramisu ? ». Quand aucun plat n’a tous les ingrédients, montrer ceux qui en ont le plus. Ajouter une loupe dans l’en-tête, remonter le champ au-dessus du titre sur téléphone, et deux filtres : « Sans gluten » et « 30 minutes ».

**L’effet attendu.** On trouve ce qu’on a tapé, depuis n’importe quelle page.

**Pourquoi à cette place.** C’est l’entrée de presque tous les usages, et les données existent déjà.

### 4. Rendre le mode cuisine utilisable d’une main sale

Priorité haute · effort moyen

![Carbonara, étape 3 : le minuteur est plus bas, hors de l’écran.](audit-ergonomie-seo/cuisine-1.jpg)

_Carbonara, étape 3 : le minuteur est plus bas, hors de l’écran._

![Tartiflette, étape 2 : avec le film, moins de trois lignes visibles.](audit-ergonomie-seo/cuisine-2.jpg)

_Tartiflette, étape 2 : avec le film, moins de trois lignes visibles._

**Le problème.** Sur 12 recettes et 109 étapes, 96 débordent et le bouton du minuteur est hors de l’écran 59 fois sur 63. Avec les barres du navigateur repliées, c’est encore 34 fois, et 13 à la taille de l’application installée. Quitter à l’étape 4 puis rouvrir ramène à l’étape 1, un rechargement aussi, et les étapes passées ne sont pas cochées sur la page. Les doses obligent à ouvrir le tiroir. Avec le film de la tartiflette, il reste moins de trois lignes de texte.

**La solution.** Placer le minuteur dans la barre du bas, à côté de « Étape suivante ». Réduire les deux rangées de numéros à un trait de progression. Afficher les doses de l’étape sous son titre. Retenir l’étape en cours. Réduire le film à une vignette qu’on touche pour l’agrandir.

**L’effet attendu.** On cuisine jusqu’au bout sans faire défiler l’écran avec les doigts gras.

**Pourquoi à cette place.** À faire avant de généraliser les films, sinon le défaut se répète sur chaque recette équipée.

### 5. Donner une mémoire au carnet

Priorité haute · effort moyen

**Le problème.** Le site retient les ingrédients barrés, les étapes cochées et les minuteurs, rien d’autre. Il n’y a ni favori, ni liste des recettes vues, ni portions mémorisées.

**La solution.** Un marque-page sur chaque carte et chaque recette, une page « Mon carnet », et « Vues récemment » sur l’accueil et sous la recherche vide. Le tout reste dans le navigateur, sans compte. Limite à connaître : Safari peut effacer ces données après sept jours d’utilisation sans visite du site. L’application installée semble épargnée, ce qui reste à vérifier sur un iPhone.

**L’effet attendu.** On retrouve la recette de la semaine dernière en deux gestes.

**Pourquoi à cette place.** C’est ce qui manque pour que le site serve deux fois à la même personne.

## Les constats par thème

### Navigation et recherche

**À garder.** Le retour arrière garde les filtres et la position dans la liste.

#### Le catalogue limite « ce soir »

Priorité haute · effort moyen · constaté

3 plats sur 60 tiennent en 30 minutes (omelette, pâtes à la tomate, carbonara), 10 en 45 minutes. 8 plats sont étiquetés végétariens.

**À faire.** Consacrer les prochains lots aux plats du soir et aux plats sans viande, avant de nouveaux desserts. Les filtres ont enfin quelque chose à montrer.

#### Les filtres se perdent

Priorité moyenne · effort petit · constaté

Seules la recherche et la catégorie vont dans l’adresse. Après un rechargement, « Végétarien » et « Moins d’une heure » disparaissent.

**À faire.** Écrire tous les filtres dans l’adresse. Une sélection se partage et se retrouve.

### Page recette

**À garder.** Le bouton « Aller à la recette » et la barre fixe évitent les quatre écrans qui précèdent les ingrédients.

#### La durée affichée décourage

Priorité moyenne · effort petit · constaté

Le tiramisu annonce 6 h 30 et le foie gras 51 h 25, repos compris. Dans 52 recettes, le repos fait plus de la moitié du total.

**À faire.** Sur les cartes : « 30 min + 6 h au frais ». Au-delà de 24 h, parler en jours. On voit le vrai travail demandé.

#### La liste copiée garde ce qu’on a barré

Priorité moyenne · effort petit · constaté

Un ingrédient barré, donc déjà au placard, reste dans la liste de courses copiée.

**À faire.** Ne copier que ce qui reste à acheter. La liste sert telle quelle au magasin.

### Outils

**À garder.** Les gestes et les sauces liés depuis les recettes sont le bon chemin : on les découvre au moment utile. 14 recettes mènent à un geste, 65 à une sauce. L’accordeur de vins a [sa propre partie](#laccordeur-de-vins).

#### Les films pèsent lourd

Priorité moyenne · effort gros · calculé

Celui de la tartiflette fait 14 Mo dans le dépôt. Au même poids, 188 recettes feraient environ 2,6 Go.

**À faire.** Corriger le mode cuisine, puis équiper une dizaine de recettes choisies parmi les plus vues. Continuer seulement si les gens regardent. L’effort va où il est vu.

### Accueil et collections

**À garder.** Le bandeau de saison, à l’heure de Paris, est une bonne idée et donne une raison de revenir.

#### L’accueil parle du site avant de servir

Priorité moyenne · effort petit · constaté

Sur téléphone, les catégories arrivent après 7 écrans et les outils après 8. Avant, il y a un bandeau défilant, un manifeste, un carnet et un ticket.

**À faire.** Ordre proposé : titre et recherche, saison, catégories, outils, nouveautés. Le manifeste et le ticket vont dans « À propos ». On choisit un plat dès le deuxième écran.

#### De bonnes pages cachées sous une saison

Priorité haute · effort petit · supposé

« Plats prêts en 45 minutes » se demande toute l’année, mais la page s’appelle « rentrée ». Il n’existe pas de page « plats végétariens ».

**À faire.** Deux pages permanentes : plats rapides et plats végétariens. La seconde attend une quinzaine de plats. Deux portes d’entrée durables depuis Google.

### Mobile et accessibilité

**À garder.** Aucun défaut détecté par axe sur 16 pages, en sombre sur mobile et en clair sur ordinateur. Lighthouse donne 100 en accessibilité. Un outil automatique ne voit pas tout.

#### Le minuteur et la barre se cumulent

Priorité moyenne · effort moyen · constaté

Quand un minuteur tourne, les deux bandeaux cachent environ 130 pixels sur 664.

**À faire.** Loger le minuteur dans la barre. Le texte de l’étape reste lisible.

### Performance

**À garder.** Pages légères (750 Ko à 1 Mo sur mobile) et aucun décalage de mise en page. Rien d’urgent.

#### La photo principale pourrait venir plus vite

Priorité basse · effort petit · simulé

Affichage principal à 3,3 s sur une recette, en simulation de téléphone moyen ; Google conseille 2,5 s. Les notes varient de 66 à 94 selon les essais, donc à prendre avec prudence.

**À faire.** Regarder d’abord les mesures réelles dans Vercel, onglet Speed Insights. N’agir que si elles confirment. Pas de travail sur une fausse alerte.

#### « Toutes les recettes » grossit

Priorité basse · effort moyen · constaté

La page fait 1,5 Mo une fois décompressée (119 Ko transférés) et porte les 188 fiches.

**À faire.** Ne rien faire maintenant. Au-delà de 300 recettes, ne charger que les premières de chaque catégorie. La recherche reste fluide.

### SEO et réponses des IA

**À garder.** Titres et descriptions uniques, longueurs tenues, données structurées complètes, versions Markdown, robots d’IA autorisés. Il n’y a rien à ajouter de ce côté.

#### Les aperçus de partage

Priorité haute · effort petit · constaté

92 images de recettes sur 188 dépassent 600 Ko, la limite que cite la documentation de WhatsApp. « Recettes », « Collections » et « À propos » n’ont pas d’image du tout.

**À faire.** Produire ces images en JPEG, sous 300 Ko, et en donner une aux trois pages. Une recette envoyée à un proche arrive avec sa photo.

#### Des classiques peu liés

Priorité haute · effort moyen · constaté

25 recettes ne reçoivent qu’un lien depuis les autres recettes et les outils, dont le tiramisu, la ratatouille, le couscous et la tarte au citron meringuée. Sur 83 mentions d’une autre recette que j’ai cherchées, 46 n’ont pas de lien.

**À faire.** Transformer ces mentions en liens et répartir « Dans la même veine », qui départage aujourd’hui par ordre alphabétique. On circule mieux, et Google voit les pages importantes.

#### Personne ne signe

Priorité moyenne · effort petit · supposé

L’auteur est « la rédaction d’Épure » et les photos viennent de banques d’images. Google dit valoriser l’expérience réelle.

**À faire.** Signer d’un prénom, se présenter en trois lignes, et ajouter ses propres photos sur les plats vraiment cuisinés. C’est ton choix. Plus de confiance, pour les lecteurs comme pour les moteurs.

#### Des dates à vérifier

Priorité moyenne · effort petit · constaté

35 recettes affichent une publication entre le 2 octobre et le 10 novembre 2026. Le dépôt commence le 11 novembre.

**À faire.** Si elles n’étaient pas en ligne ailleurs, mettre la vraie date. Le site respecte sa règle : ne rien inventer.

#### Un nom partagé

Priorité basse · effort petit · constaté

Une recherche sur « Épure » et la cuisine mène aux Éditions de l’Épure, qui publient des livres de cuisine.

**À faire.** Écrire « Épure cuisine » dans le titre de l’accueil et comme second nom dans les données du site. Moins de confusion quand on cherche le site par son nom.

### Qualité de vie

**À garder.** Les minuteurs suivent d’une page à l’autre, et l’écran est maintenu allumé en cuisine quand le téléphone l’accepte.

#### L’impression

Priorité haute · effort petit · constaté

Trois recettes essayées, 12 pages A4 chacune. La photo est coupée en deux, les variantes sont vides et la dernière page est blanche. « À propos » promet « une version qui s’imprime proprement ».

**À faire.** Imprimer le titre, les ingrédients, les étapes et la conservation. Viser deux pages. Une feuille sur le frigo.

![La pâte à crêpes imprimée depuis Chrome. Page 9, les variantes sont vides ; page 12, rien.](audit-ergonomie-seo/impression.jpg)

_La pâte à crêpes imprimée depuis Chrome. Page 9, les variantes sont vides ; page 12, rien._

#### Rien hors connexion

Priorité moyenne · effort moyen · constaté

Sans réseau, une recette rechargée affiche l’erreur du navigateur. L’application installée n’y change rien : le site n’a pas de mode hors ligne.

**À faire.** Garder les dernières recettes vues et les favoris, une fois l’action 5 faite. On cuisine dans une maison sans réseau.

### Cohérence éditoriale

**À garder.** Pas de contenu en double : les deux recettes les plus proches partagent moins de 12 % de leurs suites de quatre mots, et les paires voisines (pesto et pâtes au pesto) ont chacune leur angle.

#### Des étiquettes de régime incomplètes

Priorité haute · effort petit · constaté

Six desserts et goûters sans viande ni gélatine ne sont pas marqués végétariens : éclairs, fondant, soufflé, cake marbré, cannelés, chouquettes. 16 recettes sans gluten apparent n’ont pas l’étiquette.

**À faire.** Relire ces 22 fiches avant d’ouvrir un filtre « Sans gluten », et rappeler de vérifier les produits du commerce. Un filtre auquel on peut se fier.

## L’accordeur de vins

L’outil est bien pensé : il part de ce que la recette conseille déjà, et il explique. Il a été mis en ligne pendant cet audit. Trois défauts sont à corriger tout de suite, marqués en priorité haute : chacun demande peu de travail. Ensuite, en rester à 20 plats et attendre des chiffres. L’ordre des cinq actions ne change pas.

**À garder.** La boisson sans alcool sur chaque plat, le message sanitaire partout, et la recette visible dès le premier écran d’une page « Quel vin avec… ». Un lien partagé ouvre le bon plat. Aucun défaut d’accessibilité détecté sur les pages testées.

### Des goûters proposent de l’alcool

Priorité haute · effort petit · constaté

Neuf fiches de goûter en citent dans « À boire avec » : crêpes, gaufres, beignets, bugnes, brownies, cannelés, kouign-amann, pain d’épices, sablés de Noël. Depuis la mise en ligne de l’outil, ces pages portent aussi le message sanitaire sur l’alcool, et deux pages de familles renvoient vers les cannelés et les brownies.

**À faire.** Remplacer ces conseils par des boissons sans alcool, et ajouter un test qui interdit l’alcool dans cette catégorie. Le site tient sa propre règle sur les pages que lisent des enfants.

![La fiche des crêpes, en ligne le 22 décembre.](audit-ergonomie-seo/vin-crepes.jpg)

_La fiche des crêpes, en ligne le 22 décembre._

### Sur téléphone, la réponse est hors de l’écran

Priorité haute · effort petit · constaté

Quand on touche un plat, l’accord commence à 1 119 pixels du haut, pour un écran de 664. Rien ne semble bouger.

**À faire.** Placer la carte de l’accord juste sous les plats, avant « Dans le verre » et « Et si on changeait l’assiette ». Un geste, une réponse.

![« Raclette » vient d’être touché : la réponse est plus bas, invisible.](audit-ergonomie-seo/vin-outil.jpg)

_« Raclette » vient d’être touché : la réponse est plus bas, invisible._

### Un lien partagé annonce l’accueil

Priorité haute · effort petit · constaté

Les 31 pages n’ont ni titre ni adresse de partage à elles ; seule l’image est la bonne. « Quel vin avec une tartiflette ? » s’envoie avec le titre du site et l’adresse de l’accueil.

**À faire.** Reprendre le même bloc que les autres outils. L’aperçu dit la bonne chose et mène à la bonne page.

### Dans la recette : un lien, là où il est

Priorité moyenne · effort petit · proposé

« À boire avec » arrive 7 écrans après la dernière étape. Pour un vin, cette discrétion est juste. En revanche, seules 20 recettes ont un lien, alors que 102 nomment un vin.

**À faire.** Garder un simple lien, sans verre dessiné ni encart en haut de page. Pour les recettes sans page dédiée, mener à la page de la famille, déjà écrite. Exclure les goûters. Le passage recette, vin, recette marche partout sans écrire de nouvelles pages.

### Chercher un plat absent

Priorité moyenne · effort moyen · constaté

L’outil invite à chercher « un plat du carnet », mais il en connaît 20. « Fondue » et « coq au vin » répondent « n’y est pas encore », alors que leurs recettes conseillent un vin.

**À faire.** Afficher le conseil de la recette et sa famille quand la fiche complète n’existe pas. La recherche répond pour toutes les recettes qui nomment un vin.

### Vingt plats, puis on regarde

Priorité moyenne · effort moyen · calculé

Une page fait environ 430 mots, et 38 % de ses suites de mots n’apparaissent sur aucune autre. Tartiflette et raclette ont 61 % de texte commun. À cent pages, l’ensemble ressemblerait à une série.

**À faire.** Attendre quelques semaines de Search Console. Ajouter un lot seulement si ces pages apparaissent dans les résultats, et seulement pour des plats dont l’explication change vraiment. On évite des pages en série, que Google sanctionne.

### Peu de concurrence avec les recettes

Priorité basse · effort petit · calculé

Sur cinq plats comparés, la page vin reprend 8 à 12 % du texte de la recette, surtout la citation. L’intention est différente.

**À faire.** Garder le partage : le vin de cuisson reste dans la recette, le vin servi à table va dans l’outil. Ne pas viser « quel vin » dans les titres de recettes. Chaque page répond à une seule question.

### Des pages voisines oubliées

Priorité moyenne · effort petit · constaté

« Et avec un autre plat » cite toujours les mêmes. Tartiflette, raclette et choucroute reçoivent 19 liens ; blanquette, chèvre chaud, tian et mousse au chocolat n’en reçoivent aucun.

**À faire.** Faire tourner la liste. Toutes les pages se découvrent.

### Menu, accueil et autres outils

Priorité moyenne · effort petit · proposé

L’outil est quatrième dans le menu, la page Outils et la bande de l’accueil. L’en-tête d’un téléphone est déjà plein avec trois liens.

**À faire.** Le garder en dernier dans le menu et la page Outils. Le retirer de l’accueil, où les recettes passent d’abord. Ne rien ajouter en mode cuisine ni dans les films : le geste et le minuteur vivent dans l’étape, la sauce après la méthode, le vin tout à la fin. Chaque outil arrive à son moment, et l’alcool n’est jamais mis en avant.

## À retirer ou simplifier

- **Le numéro sur les cartes** (« N° 112 »). C’est un rang alphabétique : il change à chaque ajout. Mettre le temps de travail à la place.
- **« Facile » et « Version facile » côte à côte.** Renommer le second « Avec un raccourci ».
- **Les sept gestes de découpe dans le pied de page**, répétés sur chaque page. Garder « Poisson » et « Volaille ».
- **La colonne « Pour les robots » du pied de page.** Les robots n’en ont pas besoin, et « À propos » en parle déjà.

## Les idées plus ambitieuses

### « Ce soir », à partir du frigo

Effort gros. On coche trois ingrédients, un temps et un régime. Le site classe les plats par nombre d’ingrédients manquants. Les données existent, mais l’outil n’aura d’intérêt qu’avec davantage de plats rapides.

### Un menu, une liste, un déroulé

Effort gros. On choisit une entrée, un plat et un dessert, on règle les convives. Le site fusionne les courses par rayon et calcule à quelle heure lancer quoi. C’est le rétroplanning promis à Noël, et 809 étapes ont déjà leur minuteur. C’est l’idée qui distinguerait le plus Épure.

### Les mains libres

Effort moyen. Le mode cuisine lit l’étape à voix haute, et toucher n’importe où à droite passe à la suivante. La commande vocale attendra : elle demande le micro et marche mal selon les navigateurs.

## Ce que je n’ai pas pu vérifier

- **Le trafic, les recettes les plus vues, la part du téléphone.** Vercel, onglet Analytics.
- **Les positions, les requêtes et l’indexation.** Google Search Console, rapports « Performances » et « Pages ». Mon outil de recherche n’a pas retrouvé le site, ce qui ne prouve rien pour Google.
- **Les volumes de recherche.** Aucun chiffre ici : il faut Google Keyword Planner ou un outil payant.
- **La vitesse réelle.** Vercel, onglet Speed Insights. Mes mesures sont des simulations.
- **Un vrai iPhone et un lecteur d’écran.** J’ai utilisé Chrome réglé aux dimensions d’un iPhone 14. L’écran qui reste allumé, Safari et l’aperçu WhatsApp sont à essayer à la main.
- **La redirection de `epure-cuisine.fr` vers `www`.** Cette adresse était bloquée depuis mon environnement.
- **La conformité à la loi Évin.** J’ai suivi la règle d’écriture du projet, ce n’est pas un avis juridique.
- **La justesse culinaire.** J’ai contrôlé la cohérence des fiches, pas cuisiné les plats ni goûté les accords.

## Méthode

Site en ligne parcouru le 22 décembre 2026 (version `3e49d8e`), sur téléphone et ordinateur, en clair et en sombre. L’accordeur de vins est arrivé pendant l’audit : ses 31 pages, qui répondent toutes, ont été testées à part puis revérifiées en ligne (version `203da20`). Mesures par script sur les 229 pages du plan du site et les 188 recettes. J’ai bloqué la mesure d’audience pendant mes visites, sauf la toute première.

Sources extérieures : [WhatsApp, aperçus de liens](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/), [Safari et les données effacées après sept jours](https://www.theregister.com/2020/03/26/apple_relax_were_not_totally/), [Éditions de l’Épure](https://www.mollat.com/dossiers/une-exception-dans-l-edition-culinaire-l-epure).
