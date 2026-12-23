import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "saint-jacques",
          label: "12 noix de Saint-Jacques",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "poireau",
          label: "2 poireaux",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "crème",
          label: "2 c. à soupe de crème",
          at: [-0.3, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "citron",
          label: "½ citron",
          at: [1.2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Saint-Jacques poêlées",
          line: "Des noix bien sèches, une poêle très chaude, quatre minutes.",
        },
      ],
    },
    {
      set: "planche",
      food: "poireau",
      chapters: [
        {
          step: "Émincer les poireaux",
          line: "Fendus, rincés entre les feuilles, puis en fines demi-rondelles.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire fondre doucement",
          line: "Beurre, sel, un peu d’eau. À couvert, vingt minutes.",
          sign: "fondants, sans couleur",
          do: [
            {
              add: "beurre*6",
              seconds: 0.7,
            },
            {
              add: "poireau*50",
              seconds: 1.2,
            },
            {
              pour: "eau",
              level: 0.05,
              seconds: 0.7,
            },
            {
              cook: 0.4,
              stir: 3,
              seconds: 2.6,
              reduce: 0.2,
            },
            {
              pour: "crème",
              level: 0.08,
              seconds: 0.9,
            },
            {
              stir: 1.4,
              seconds: 1.2,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "saint-jacques*12",
        cols: 4,
        on: "planche",
      },
      chapters: [
        {
          act: "deposer",
          step: "Parer et sécher",
          line: "Le petit muscle retiré, puis sur un papier absorbant.",
          sign: "sèches des deux côtés",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Chauffer la poêle",
          line: "À feu vif deux minutes, puis l’huile.",
          sign: "elle ondule",
          do: [
            {
              cook: 0.02,
              seconds: 1.8,
            },
            {
              pour: "huile",
              level: 0.03,
              seconds: 1,
            },
            {
              cook: 0.05,
              seconds: 1.2,
            },
          ],
        },
        {
          step: "Saisir sans toucher",
          line: "Une à une, à 2 cm l’une de l’autre. Et on n’y touche plus.",
          sign: "un liseré doré à la base",
          do: [
            {
              add: "saint-jacques*9",
              seconds: 1.6,
            },
            {
              cook: 0.55,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Arroser au beurre",
          line: "Retournées dans le même ordre, arrosées de beurre mousseux.",
          sign: "souples sous le doigt",
          do: [
            {
              flip: true,
            },
            {
              add: "beurre*6",
              seconds: 0.7,
            },
            {
              cook: 0.75,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Servir aussitôt",
          line: "Trois noix sur un lit de poireaux, sel, poivre et citron.",
          do: [
            {
              add: "poireau*26",
              done: 0.35,
              seconds: 1.2,
            },
            {
              add: "saint-jacques*3",
              done: 0.75,
              seconds: 1.1,
            },
            {
              sprinkle: "sel",
              seconds: 0.8,
            },
            {
              sprinkle: "poivre",
              seconds: 0.8,
            },
            {
              seconds: 1.6,
            },
          ],
        },
      ],
    },
  ],
});
