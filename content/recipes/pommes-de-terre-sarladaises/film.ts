import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1 kg de pommes de terre",
          at: [-1.1, 0.85],
          note: [-0.08, 0.21],
        },
        {
          food: "persil",
          label: "20 g de persil plat",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "graisse de canard",
          label: "80 g de graisse",
          at: [0.6, -0.5],
          note: [-0.08, -0.2],
        },
        {
          food: "ail",
          label: "3 gousses d’ail",
          at: [2.1, -0.5],
          note: [0.1, -0.2],
        },
      ],
      chapters: [
        {
          title: "Pommes de terre sarladaises",
          line: "De la graisse de canard, de l’ail, du persil. Pas de crème.",
        },
      ],
    },
    {
      set: "planche",
      food: "pomme de terre",
      peel: true,
      chapters: [
        {
          step: "Trancher les pommes de terre",
          line: "Des rondelles de trois millimètres, toutes pareilles.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e0e8df",
      chapters: [
        {
          step: "Rincer et sécher",
          line: "À l’eau froide, deux fois, puis dans un torchon.",
          sign: "l’eau reste claire",
          do: [
            {
              add: "pomme de terre*26",
              seconds: 1.4,
            },
            {
              pour: "eau",
              level: 0.3,
              seconds: 2.2,
            },
            {
              stir: 1.4,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir dans la graisse",
          line: "À feu vif, cinq minutes, bien enrobées.",
          sign: "elles grésillent aussitôt",
          do: [
            {
              pour: "graisse de canard",
              level: 0.07,
              seconds: 1.6,
            },
            {
              add: "pomme de terre*30",
              seconds: 1.7,
            },
            {
              cook: 0.35,
              stir: 1.2,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Cuire à couvert",
          line: "Un quart d’heure à feu moyen-doux, trois tours de spatule.",
          sign: "la pointe du couteau passe",
          do: [
            {
              cook: 0.62,
              stir: 1.4,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Dorer à découvert",
          line: "Dix minutes, en remuant le moins possible.",
          sign: "les bords frisent, brun doré",
          do: [
            {
              cook: 1,
              stir: 1.2,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Ajouter la persillade",
          line: "L’ail et le persil, deux minutes, puis on sert.",
          do: [
            {
              add: ["persil*30", "ail*18"],
              seconds: 1.2,
            },
            {
              stir: 2,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          title: "À table",
          line: "Aussitôt, avec un confit ou une salade.",
          seconds: 7.6,
          do: [
            {
              add: "pomme de terre*22",
              seconds: 1.6,
              done: 0.95,
            },
            {
              add: ["persil*18", "ail*8"],
              seconds: 1,
            },
          ],
        },
      ],
    },
  ],
});
