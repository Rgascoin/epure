import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "endive",
          label: "8 endives",
          at: [-1, 0.85],
          note: [-0.08, 0.21],
          size: 1.5,
        },
        {
          food: "citron",
          label: "½ citron",
          at: [1.3, 0.85],
          note: [0.08, 0.21],
          n: 1,
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [-0.2, -0.5],
          note: [-0.02, -0.21],
        },
        {
          food: "sucre",
          label: "1 c. à café de sucre",
          at: [1.2, -0.5],
          note: [0.2, -0.1],
          size: 0.7,
        },
      ],
      chapters: [
        {
          title: "Endives braisées",
          line: "Du beurre, un peu de sucre, et une heure sans se presser.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Rouler dans le beurre",
          line: "Mousseux, à feu moyen, deux minutes sans colorer.",
          do: [
            {
              pour: "beurre fondu",
              level: 0.05,
              seconds: 1.5,
            },
            {
              add: "endive*6",
              seconds: 1.5,
            },
            {
              cook: 0.12,
              stir: 1,
              seconds: 2.2,
            },
          ],
        },
        {
          step: "Assaisonner et mouiller",
          line: "Sucre, sel, jus de citron, et juste un fond d’eau.",
          sign: "à peine le fond couvert",
          do: [
            {
              pour: "eau de cuisson",
              level: 0.3,
              seconds: 2,
            },
          ],
        },
        {
          step: "Braiser à couvert",
          line: "Sous un papier cuisson, une demi-heure à feu doux.",
          sign: "la base ne résiste plus",
          do: [
            {
              cook: 0.55,
              seconds: 3.8,
            },
          ],
        },
        {
          step: "Caraméliser",
          line: "À découvert, dix à quinze minutes, en les retournant.",
          sign: "un brun ambré, de tous les côtés",
          do: [
            {
              cook: 1,
              reduce: 0.12,
              stir: 1.4,
              seconds: 4.2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#dba850",
      chapters: [
        {
          step: "Servir",
          line: "Arrosées du beurre blond de la sauteuse, avec un tour de poivre.",
          do: [
            {
              add: "endive*4",
              seconds: 1.3,
              done: 1,
            },
            {
              pour: "beurre fondu",
              level: 0.12,
              seconds: 1.6,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
            },
          ],
          seconds: 7.4,
        },
      ],
    },
  ],
});
