import { CategoryPage, categoryMetadata, type CategoryCopy } from "@/components/gestes/category-page";

export const metadata = categoryMetadata("volaille");

const copy: CategoryCopy = {
  slug: "volaille",
  eyebrow: "Découpe · les gestes du volailler",
  title: ["Découper", "une"],
  accent: "volaille",
  lede: "Une volaille se découpe à la jointure : le couteau ouvre la peau, la main déboîte, la lame passe entre deux os. Les gestes sont montrés sur un poulet en trois dimensions que l’on tourne du doigt, et l’on peut afficher les os pour voir où cède l’articulation.",
  glossaryNote: "Les mots qu’emploient les recettes et les volaillers, pour savoir quoi demander et quoi couper.",
  glossary: [
    [
      "Prêt à cuire",
      "Une volaille plumée et vidée, sans tête ni pattes. Une volaille effilée, elle, n’a perdu que ses intestins : demandez au volailler de la vider.",
    ],
    [
      "Bréchet",
      "L’arête osseuse du sternum, entre les deux blancs. La lame la longe pour lever les filets. La fourchette, l’os en V, la prolonge à l’avant.",
    ],
    ["Blanc, ou filet", "Le muscle de la poitrine, sans os. Il cuit vite et sèche s’il dépasse 74 °C à cœur."],
    ["Suprême", "Le blanc levé avec le premier os de l’aile, souvent avec sa peau."],
    [
      "Haut de cuisse",
      "La partie de la cuisse qui tient au corps, autour du fémur. Une chair foncée et moelleuse, faite pour mijoter.",
    ],
    ["Pilon", "Le bas de la cuisse, du genou à l’attache de la patte."],
    [
      "Sot-l’y-laisse",
      "Deux noix de chair logées dans le creux de l’os du bassin, sur le dos. On les emporte avec la cuisse en rasant l’os.",
    ],
    ["Aileron", "La pointe de l’aile. Il brûle avant le reste : on le coupe pour le bouillon."],
    ["Croupion", "Le bout de la queue, très gras. On le laisse à la cuisson et on le retire au service."],
    ["Déboîter", "Écarter un membre jusqu’à ce que l’articulation s’ouvre. Le couteau n’a plus qu’à passer."],
    [
      "Brider",
      "Ficeler les cuisses et les ailes contre le corps pour une cuisson régulière. On retire la ficelle avant de découper.",
    ],
    ["Quadriller", "Inciser la peau d’un magret en croisillons pour que la graisse fonde, sans toucher la chair."],
  ],
  kit: [
    ["Couteau à désosser", "Une lame étroite, rigide et pointue, qui suit l’os et entre dans les articulations."],
    [
      "Planche à part",
      "Une planche pour la volaille crue, lavée aussitôt après à l’eau chaude et au savon, avec le couteau.",
    ],
    [
      "Thermomètre à sonde",
      "74 °C au plus épais de la cuisse, sans toucher l’os : le seul moyen sûr de savoir si c’est cuit.",
    ],
  ],
};

export default function PoultryCutPage() {
  return <CategoryPage copy={copy} />;
}
