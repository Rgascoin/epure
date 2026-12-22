import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "haricots blancs",
          label: "250 g de haricots blancs",
          at: [-1.9, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "chou",
          label: "150 g de chou vert",
          at: [-0.3, 0.85],
          note: [0, 0.23],
          tall: [0, 0.3],
        },
        {
          food: "carotte",
          label: "2 carottes",
          at: [1.5, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "tomates concassées",
          label: "400 g de tomates",
          at: [-1.7, -0.5],
          note: [-0.2, -0.1],
          size: 1.2,
        },
        {
          food: "petites pâtes",
          label: "100 g de petites pâtes",
          at: [-0.2, -0.5],
          note: [0, -0.21],
          size: 0.8,
        },
        {
          food: "parmesan",
          label: "du parmesan",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "oignon",
          at: [2.7, -0.2],
        },
      ],
      chapters: [
        {
          title: "Minestrone",
          line: "Une soupe qui se construit par étapes, jusqu’aux pâtes.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer la base",
          line: "Oignon, carotte, céleri, dix minutes. L’ail à la fin.",
          sign: "l’oignon est mou, sans dorer",
          do: [
            {
              pour: "huile",
              level: 0.04,
              seconds: 1.5,
            },
            {
              add: ["oignon*30", "carotte*12", "céleri*22"],
              seconds: 1.6,
            },
            {
              cook: 0.5,
              stir: 2,
              seconds: 3.4,
            },
          ],
        },
        {
          step: "Ajouter les légumes",
          line: "Pomme de terre, courgette et chou, cinq minutes.",
          sign: "le chou brille d’huile",
          do: [
            {
              add: ["dés de pomme de terre*9", "dés de courgette*12", "chou*12"],
              seconds: 1.6,
            },
            {
              cook: 0.6,
              stir: 1.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#d9743a",
      chunky: true,
      holds: [
        {
          pour: "bouillon",
          level: 0.38,
        },
        {
          add: "carotte*12",
          done: 0.6,
        },
        {
          add: "dés de pomme de terre*8",
          done: 0.5,
        },
        {
          add: "dés de courgette*9",
          done: 0.5,
        },
        {
          add: "chou*8",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Mouiller et laisser frémir",
          line: "Tomates, eau, et une croûte de parmesan. Une demi-heure.",
          sign: "la pomme de terre s’écrase",
          do: [
            {
              pour: "tomates concassées",
              level: 0.41,
              seconds: 2.2,
            },
            {
              cook: 0.8,
              stir: 1,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Cuire les pâtes dedans",
          line: "Avec les haricots, dix minutes à petits bouillons.",
          sign: "la soupe s’épaissit",
          do: [
            {
              add: ["haricots blancs*28", "petites pâtes*46"],
              seconds: 1.6,
            },
            {
              cook: 0.9,
              stir: 1.6,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#d9743a",
      chunky: true,
      chapters: [
        {
          step: "Goûter et servir",
          line: "Du parmesan râpé et un filet d’huile dans chaque assiette.",
          do: [
            {
              add: [
                "carotte*9",
                "dés de courgette*8",
                "dés de pomme de terre*6",
                "haricots blancs*18",
                "petites pâtes*26",
              ],
              seconds: 1.8,
              done: 0.8,
            },
            {
              pour: "bouillon",
              level: 0.26,
              seconds: 2,
            },
            {
              add: "chou*5",
              seconds: 0.8,
              done: 0.7,
            },
            {
              add: "parmesan*18",
              seconds: 1,
            },
          ],
          seconds: 8.2,
        },
      ],
    },
  ],
});
