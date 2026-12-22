import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "cognac",
          label: "4 cl de cognac",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "poivre",
          label: "10 g de poivre en grains",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 0.9,
          tall: [-0.08, 0.205],
        },
        {
          food: "échalote",
          label: "1 échalote",
          at: [0.2, 0.85],
          note: [0.01, 0.2],
          n: 1,
          tall: [0.01, 0.3],
        },
        {
          food: "beurre",
          label: "15 g de beurre",
          at: [1.5, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "fond de veau",
          label: "15 cl de fond de veau",
          at: [-0.5, -0.5],
          note: [-0.1, -0.2],
        },
        {
          food: "crème",
          label: "20 cl de crème",
          at: [1.1, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Sauce au poivre",
          line: "Cinq minutes de plus que la viande, dans la même poêle.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Fondre l’échalote",
          line: "Dans le beurre mousseux, deux minutes.",
          sign: "translucide, sans brunir",
          do: [
            {
              add: "beurre*5",
              seconds: 0.9,
            },
            {
              cook: 0.2,
              seconds: 0.9,
            },
            {
              add: "échalote*36",
              seconds: 1.2,
            },
            {
              cook: 0.5,
              stir: 1.8,
              seconds: 3,
            },
          ],
        },
        {
          step: "Griller le poivre",
          line: "Concassé, trente secondes, pas plus.",
          sign: "il crépite et embaume",
          do: [
            {
              sprinkle: "poivre",
              seconds: 1.6,
            },
            {
              sprinkle: "poivre",
              seconds: 1.2,
            },
            {
              cook: 0.55,
              stir: 1.6,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Déglacer au cognac",
          line: "Hors de la flamme, puis on gratte le fond.",
          sign: "presque plus de liquide",
          do: [
            {
              pour: "cognac",
              level: 0.3,
              seconds: 1.9,
            },
            {
              reduce: 0.1,
              cook: 0.6,
              stir: 1.2,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#7a4424",
      holds: [
        {
          add: "échalote*22",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Réduire le fond",
          line: "Feu vif, quatre minutes : il en reste la moitié.",
          sign: "sirupeux sur les bords",
          do: [
            {
              pour: "fond de veau",
              level: 0.55,
              seconds: 2,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
            },
            {
              reduce: 0.5,
              cook: 0.7,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#cfa070",
      holds: [
        {
          pour: "crème",
          level: 0.3,
        },
        {
          add: "échalote*16",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Ajouter la crème",
          line: "Cinq minutes à petit frémissement.",
          sign: "un trait au doigt reste net",
          do: [
            {
              pour: "crème",
              level: 0.75,
              seconds: 2.1,
            },
            {
              sprinkle: "poivre",
              seconds: 1,
            },
            {
              reduce: 0.75,
              cook: 0.75,
              stir: 1.8,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Saler et servir",
          line: "On goûte d’abord. Le jus de la viande va dedans.",
          do: [
            {
              sprinkle: "sel",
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
  ],
});
