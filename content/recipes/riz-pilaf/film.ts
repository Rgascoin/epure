import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "riz rond",
          label: "250 g de riz long",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1,
          tall: [-0.08, 0.205],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [0.35, 0.85],
          note: [0.02, 0.2],
          tall: [0.02, 0.3],
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [1.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "bouillon",
          label: "45 cl de bouillon",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
          size: 1.2,
        },
        {
          food: "thym",
          label: "du thym",
          at: [1, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Riz pilaf",
          line: "Un riz nacré, un bouillon brûlant, et un couvercle qu’on ne lève pas.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "bouillon",
          level: 0.4,
        },
      ],
      chapters: [
        {
          step: "Chauffer le bouillon",
          line: "Jusqu’au frémissement, puis on le garde sur feu doux.",
          do: [
            {
              cook: 0.5,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Fondre l’oignon",
          line: "Dans le beurre, cinq minutes, sans couleur.",
          sign: "translucide et tendre",
          do: [
            {
              add: "beurre*6",
              seconds: 0.9,
            },
            {
              cook: 0.2,
              seconds: 0.9,
            },
            {
              add: "oignon*36",
              seconds: 1.2,
            },
            {
              cook: 0.42,
              stir: 1.6,
              seconds: 3,
            },
          ],
        },
        {
          step: "Nacrer le riz",
          line: "Deux à trois minutes : chaque grain s’enrobe de beurre.",
          sign: "les bords translucides",
          do: [
            {
              add: "riz rond*260",
              seconds: 1.5,
            },
            {
              cook: 0.5,
              stir: 2,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Mouiller au bouillon",
          line: "Bouillant, d’un seul coup. On remue une fois, pas plus.",
          do: [
            {
              pour: "bouillon",
              level: 0.34,
              seconds: 2.4,
            },
            {
              add: "thym*3",
              seconds: 0.8,
            },
            {
              stir: 1,
              seconds: 1.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "bouillon",
          level: 0.34,
        },
        {
          add: "riz rond*330",
          done: 0.5,
        },
      ],
      chapters: [
        {
          step: "Cuire à couvert",
          line: "Quinze minutes au plus doux, sans soulever ni remuer.",
          sign: "de petits trous de vapeur",
          do: [
            {
              cook: 0.6,
              reduce: 0.12,
              seconds: 4.6,
            },
          ],
        },
        {
          step: "Laisser reposer",
          line: "Dix minutes hors du feu, toujours couvert.",
          do: [
            {
              off: true,
            },
            {
              cook: 0.6,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Égrener",
          line: "À la fourchette, avec le beurre froid, depuis les bords.",
          sign: "des grains qui se détachent",
          do: [
            {
              add: "riz rond*420",
              seconds: 2,
            },
            {
              add: "beurre*3",
              seconds: 0.9,
            },
          ],
          seconds: 6.6,
        },
      ],
    },
  ],
});
