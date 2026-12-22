import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "aubergine",
          label: "2 aubergines",
          at: [-1.8, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "courgette",
          label: "3 courgettes",
          at: [0.1, 0.85],
          note: [0, 0.23],
          n: 3,
          tall: [0, 0.3],
        },
        {
          food: "poivron",
          label: "2 poivrons",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.205],
        },
        {
          food: "tomate",
          label: "800 g de tomates",
          at: [-1.4, -0.5],
          note: [-0.2, -0.1],
          n: 2,
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [0.4, -0.5],
          note: [0.02, -0.2],
          n: 2,
        },
        {
          food: "basilic",
          label: "12 feuilles de basilic",
          at: [2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Ratatouille",
          line: "Chaque légume doré seul, puis tous ensemble.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Fondre les oignons",
          line: "Dix minutes, feu moyen-doux.",
          sign: "à peine blonds",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "oignon*44",
              seconds: 1.3,
            },
            {
              cook: 0.5,
              stir: 1.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#c9452a",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.03,
        },
        {
          add: "oignon*26",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Mijoter la sauce",
          line: "Ail, pulpe de tomate, thym : vingt minutes à découvert.",
          sign: "elle réduit et épaissit",
          do: [
            {
              add: "ail*10",
              seconds: 0.8,
            },
            {
              pour: "tomates concassées",
              level: 0.24,
              seconds: 2.2,
            },
            {
              add: "thym*3",
              seconds: 0.7,
            },
            {
              cook: 0.7,
              reduce: 0.85,
              stir: 1.4,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer les aubergines",
          line: "Une seule couche, dix minutes, en les retournant.",
          sign: "dorées, fondantes à cœur",
          do: [
            {
              pour: "huile",
              level: 0.05,
              seconds: 1.6,
            },
            {
              add: "aubergine*24",
              seconds: 1.4,
            },
            {
              cook: 1,
              stir: 2,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir les courgettes",
          line: "Même poêle, feu vif, sept minutes.",
          sign: "encore un peu fermes",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "dés de courgette*28",
              seconds: 1.4,
            },
            {
              cook: 0.9,
              stir: 2,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Cuire les poivrons",
          line: "Neuf minutes à feu moyen, en remuant.",
          sign: "les bords caramélisent",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "poivron*34",
              seconds: 1.3,
            },
            {
              cook: 0.85,
              stir: 2,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#bf3d22",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.26,
        },
        {
          add: "oignon*14",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Mijoter ensemble",
          line: "Vingt-cinq minutes au plus doux, sans écraser les morceaux.",
          do: [
            {
              add: ["aubergine*15", "dés de courgette*16", "poivron*14"],
              seconds: 1.8,
              done: 0.85,
            },
            {
              cook: 1,
              stir: 1.4,
              seconds: 3.8,
            },
          ],
        },
        {
          step: "Assaisonner et reposer",
          line: "Hors du feu : basilic, huile crue. Meilleure tiède que brûlante.",
          do: [
            {
              off: true,
            },
            {
              add: "basilic*12",
              seconds: 1.1,
            },
            {
              stir: 1.2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#bf3d22",
      chunky: true,
      chapters: [
        {
          title: "À table",
          line: "Tiède, avec du pain ou un œuf au plat.",
          seconds: 7.6,
          do: [
            {
              add: ["aubergine*14", "dés de courgette*15", "poivron*12"],
              seconds: 1.8,
              done: 0.85,
            },
            {
              pour: "tomates concassées",
              level: 0.16,
              seconds: 1.9,
            },
            {
              add: "basilic*5",
              seconds: 0.9,
            },
          ],
        },
      ],
    },
  ],
});
