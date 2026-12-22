import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "crevettes",
          label: "500 g de crevettes",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          size: 1,
          tall: [-0.08, 0.205],
        },
        {
          food: "ail",
          label: "4 gousses d’ail",
          at: [0.3, 0.85],
          note: [0.01, 0.2],
          tall: [0.01, 0.3],
        },
        {
          food: "persil",
          label: "½ botte de persil",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "3 c. à soupe d’huile",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "beurre",
          label: "20 g de beurre",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "citron",
          label: "½ citron",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
          n: 1,
        },
      ],
      chapters: [
        {
          title: "Crevettes à l’ail et au persil",
          line: "Bien sèches, une poêle brûlante, et cinq minutes en tout.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir la première face",
          line: "À plat, sans se chevaucher, une à deux minutes sans y toucher.",
          sign: "rose et doré dessous",
          do: [
            {
              pour: "huile",
              level: 0.04,
              seconds: 1.6,
            },
            {
              add: "crevettes*22",
              seconds: 1.4,
            },
            {
              cook: 0.5,
              seconds: 3,
            },
          ],
        },
        {
          step: "Retourner",
          line: "Une minute encore, deux si elles sont grosses.",
          sign: "elles forment un C",
          do: [
            {
              cook: 0.75,
              stir: 1.4,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Ajouter l’ail",
          line: "Feu doux : ail, beurre et piment, une minute.",
          sign: "l’ail embaume sans brunir",
          do: [
            {
              add: ["ail*20", "beurre*4"],
              seconds: 1.1,
            },
            {
              cook: 0.8,
              stir: 2,
              seconds: 3,
            },
          ],
        },
        {
          step: "Finir et servir",
          line: "Hors du feu, le persil et le jus de citron.",
          do: [
            {
              off: true,
            },
            {
              add: "persil*26",
              seconds: 1.2,
            },
            {
              stir: 1.8,
              seconds: 2.8,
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
          line: "Tout de suite, avec du pain pour saucer.",
          seconds: 7.6,
          do: [
            {
              add: "crevettes*17",
              seconds: 1.6,
              done: 0.8,
            },
            {
              add: ["persil*12", "ail*6"],
              seconds: 1,
            },
            {
              add: "citron*2",
              seconds: 0.8,
            },
          ],
        },
      ],
    },
  ],
});
