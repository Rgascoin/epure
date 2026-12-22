import { getTool } from "../tools";

/** The words of the tool's page: the rules, the questions, the sources. */

export const rules: Array<{ title: string; text: string; example: string; slug: string }> = [
  {
    title: "Le gras appelle l’acidité",
    text: "Le gras tapisse la langue. Une boisson acide la nettoie, comme le citron sur un poisson frit. C’est pour cela que le fromage fondu préfère un blanc.",
    example: "Tartiflette et apremont",
    slug: "tartiflette",
  },
  {
    title: "La viande assouplit les tanins",
    text: "Les tanins accrochent les protéines. Si l’assiette en apporte, ils s’y fixent. Sinon ils s’en prennent à votre salive, et le vin paraît râpeux.",
    example: "Magret et madiran",
    slug: "magret-de-canard",
  },
  {
    title: "Le vin au moins aussi sucré que le dessert",
    text: "Un plat plus sucré que le vin le fait paraître maigre et aigre. C’est ce qui arrive à un vin brut à côté d’un gâteau.",
    example: "Mousse au chocolat et banyuls",
    slug: "mousse-au-chocolat",
  },
  {
    title: "Le sucré aime le salé",
    text: "Le contraste marche dans un sens précis : le salé et le gras dans l’assiette, le sucre dans le verre.",
    example: "Foie gras et jurançon",
    slug: "foie-gras-mi-cuit",
  },
  {
    title: "Même puissance des deux côtés",
    text: "Un plat délicat disparaît derrière un vin puissant, et l’inverse est vrai. C’est la règle la plus simple, et celle qui évite le plus d’erreurs.",
    example: "Saint-Jacques et chablis",
    slug: "saint-jacques-poelees",
  },
  {
    title: "Région avec région, si le reste suit",
    text: "Les plats et les vins d’un même endroit ont souvent grandi ensemble. C’est un bon point de départ, pas une preuve : vérifiez l’acidité et les tanins comme pour les autres.",
    example: "Choucroute et riesling",
    slug: "choucroute",
  },
];

export const wineFaq = [
  {
    q: "Quelles familles de vins s’accordent avec le plus de plats ?",
    a: "Les rouges souples et les blancs amples. Ni les uns ni les autres n’ont de trait très marqué, donc peu de plats les gênent. Les vins très tanniques et les vins sucrés sont les plus difficiles à placer.",
  },
  {
    q: "Le vin rouge s’accorde-t-il avec le poisson ?",
    a: "Parfois. Le problème est un goût de métal, que des chercheurs japonais ont relié en 2009 au fer contenu dans le vin. Il varie d’une bouteille à l’autre. Un rouge léger, peu tannique, sur un poisson à la chair ferme et sans coquillages, passe mieux qu’un autre. Avec des moules ou des huîtres, l’accord classique est un blanc.",
  },
  {
    q: "Faut-il servir le même vin que celui de la cuisson ?",
    a: "C’est la solution la plus sûre pour le goût, et un vin de la même famille convient aussi. Il n’y a pas besoin d’un grand vin dans la cocotte : la cuisson efface les nuances. La cuisson ne retire pas tout l’alcool : pour un plat sans alcool, remplacez le vin par du bouillon et un trait de vinaigre.",
  },
  {
    q: "Pourquoi le vin rouge va-t-il mal avec le fromage fondu ?",
    a: "Le fromage fondu apporte beaucoup de gras et peu de quoi retenir les tanins, qui paraissent secs. Un blanc acide rince la bouche. Un rouge léger, peu tannique, passe mieux qu’un rouge charpenté.",
  },
  {
    q: "Que boire sans alcool avec un plat ?",
    a: "On cherche la même chose que dans le vin : de l’acidité (citron, verjus, hibiscus), des tanins (thé noir) ou des bulles. Un soda sucré fait l’inverse et alourdit un plat salé.",
  },
];

export const wineSources = [
  {
    label: "Guide Hachette des vins, fiches des appellations (arômes, températures)",
    url: "https://www.hachette-vins.com/tout-sur-le-vin/appellations-vins",
  },
  {
    label:
      "Tamura et al., « Iron Is an Essential Cause of Fishy Aftertaste Formation in Wine and Seafood Pairing », J. Agric. Food Chem., 2009",
    url: "https://doi.org/10.1021/jf901656k",
  },
  {
    label: "Santé publique France, repères de consommation d’alcool",
    url: "https://www.santepubliquefrance.fr/alcool/comment-reduire-les-risques-de-la-consommation-dalcool",
  },
];

/** Name, address and metadata: declared with the other tools. */
export const wineTool = getTool("vins");
