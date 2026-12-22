import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "filet de bœuf",
          label: "320 g de filet de bœuf",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "roquette",
          label: "50 g de roquette",
          at: [0.5, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "citron",
          label: "½ citron",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "copeaux de parmesan",
          label: "40 g de parmesan",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "câpres",
          label: "1 c. à soupe de câpres",
          at: [0.9, -0.5],
          note: [0.05, -0.2],
        },
        {
          food: "huile",
          label: "4 c. à soupe d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Carpaccio de bœuf",
          line: "Une viande très froide, un couteau très fin.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "filet de bœuf*1",
        cols: 1,
        on: "planche",
        turn: 0.2,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Raffermir au froid",
          line: "Serré dans un film, puis une heure au congélateur.",
          sign: "ferme, mais pas gelé",
          seconds: 5,
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "carpaccio*12",
        cols: 4,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Trancher finement",
          line: "Des tranches de 2 mm, en longs mouvements, sans appuyer.",
          sign: "presque transparentes",
          seconds: 6.4,
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Étaler sur l’assiette",
          line: "Une seule couche, à peine chevauchée, sur l’assiette froide.",
          do: [
            {
              add: "carpaccio*16",
              seconds: 2.6,
            },
            {
              seconds: 1.4,
            },
          ],
        },
        {
          step: "Assaisonner et servir",
          line: "L’huile, le citron, la fleur de sel, puis roquette et copeaux.",
          do: [
            {
              sprinkle: "sel",
              seconds: 1,
            },
            {
              sprinkle: "poivre",
              seconds: 0.9,
            },
            {
              add: "câpres*22",
              seconds: 0.9,
            },
            {
              add: "roquette*26",
              seconds: 1.1,
            },
            {
              add: "copeaux de parmesan*16",
              seconds: 1.1,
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
