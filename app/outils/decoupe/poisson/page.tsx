import { CategoryPage, categoryMetadata, type CategoryCopy } from "@/components/gestes/category-page";

export const metadata = categoryMetadata("poisson");

const copy: CategoryCopy = {
  slug: "poisson",
  eyebrow: "Découpe · les gestes du poissonnier",
  title: ["Découper", "un"],
  accent: "poisson",
  lede: "Les gestes du poissonnier, montrés sur un poisson en trois dimensions que l’on tourne du doigt. Chaque étape a son texte, son couteau et ses repères, et l’on peut afficher les arêtes pour voir où passe la lame.",
  glossaryNote: "Les recettes et les poissonniers emploient les mêmes : autant les connaître avant de passer commande.",
  glossary: [
    [
      "Habiller",
      "Préparer le poisson entier avant de le cuire ou de le lever : l’écailler, l’ébarber, le vider, le rincer. Le poissonnier le fait sur demande.",
    ],
    ["Écailler", "Retirer les écailles en grattant la peau de la queue vers la tête."],
    ["Ébarber", "Couper les nageoires aux ciseaux, au ras du corps."],
    ["Vider", "Retirer les viscères par le ventre, puis les ouïes, et rincer la cavité à l’eau froide."],
    [
      "Lever les filets",
      "Séparer la chair de l’arête centrale. Un poisson rond donne deux filets, un poisson plat en donne quatre.",
    ],
    [
      "Parer",
      "Retirer du filet ce qui ne se sert pas, comme la bordure ventrale et la base des nageoires, pour lui donner des bords nets. Les chutes s’appellent les parures.",
    ],
    ["Désarêter", "Retirer une à une, à la pince, les arêtes restées dans le filet."],
    ["Lever la peau", "Glisser la lame à plat entre la chair et la peau pour les séparer."],
    [
      "Pavé",
      "Morceau épais taillé en travers du filet, le plus souvent au milieu, là où la hauteur est régulière. Avec ou sans peau.",
    ],
    [
      "Effeuiller",
      "Séparer à la main les feuillets d’un poisson cuit, comme le cabillaud ou la morue, en retirant les arêtes au passage.",
    ],
    ["Fumet", "Bouillon court tiré des arêtes, des têtes et des parures, base des sauces de poisson."],
  ],
  kit: [
    ["Couteau filet de sole", "Une lame fine, longue et souple, qui plie pour suivre les arêtes. Très bien affûtée."],
    ["Pince à désarêter", "Des mors plats et larges, qui serrent l’arête sans la casser."],
    ["Planche stable", "Assez longue pour le poisson entier, posée sur un linge humide pour qu’elle ne glisse pas."],
  ],
};

export default function FishCutPage() {
  return <CategoryPage copy={copy} />;
}
