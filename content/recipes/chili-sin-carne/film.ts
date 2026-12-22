import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "haricots rouges",
          label: "240 g de haricots rouges",
          at: [-1.8, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "haricots noirs",
          label: "240 g de haricots noirs",
          at: [-0.1, 0.85],
          note: [0, 0.23],
          tall: [0, 0.3],
        },
        {
          food: "lentilles vertes",
          label: "100 g de lentilles",
          at: [1.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "tomates concassées",
          label: "800 g de tomates",
          at: [-1.6, -0.5],
          note: [-0.2, -0.1],
          size: 1.3,
        },
        {
          food: "poivron",
          label: "2 poivrons",
          at: [-0.1, -0.5],
          note: [0.02, -0.23],
          n: 2,
        },
        {
          food: "oignon",
          at: [1.3, -0.5],
        },
        {
          food: "maïs",
          at: [2.5, -0.4],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Chili sin carne",
          line: "Trois légumes secs, des épices réveillées, un carré de chocolat.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre oignons et poivrons",
          line: "Dix minutes à feu moyen, une pincée de sel.",
          sign: "dorés sur les bords",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: ["oignon*34", "poivron*28"],
              seconds: 1.5,
            },
            {
              cook: 0.66,
              stir: 2,
              seconds: 3.8,
            },
          ],
        },
        {
          step: "Réveiller les épices",
          line: "Ail, cumin, paprika, piment, concentré. Deux minutes sans arrêt.",
          sign: "le concentré fonce un peu",
          do: [
            {
              add: ["ail*10", "concentré de tomate*7"],
              seconds: 1,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              cook: 0.74,
              stir: 2,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#b2421f",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.36,
        },
        {
          add: "oignon*14",
          done: 0.7,
        },
        {
          add: "poivron*18",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Cuire les lentilles",
          line: "Tomates, bouillon, lentilles : trente minutes, à demi couvert.",
          sign: "presque tendres",
          do: [
            {
              pour: "bouillon",
              level: 0.39,
              seconds: 2.2,
            },
            {
              add: "lentilles vertes*120",
              seconds: 1.4,
            },
            {
              cook: 0.75,
              stir: 1.4,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Ajouter les haricots",
          line: "Avec le maïs, trente minutes à découvert.",
          sign: "le sillon reste ouvert",
          do: [
            {
              add: ["haricots rouges*30", "haricots noirs*30", "maïs*32"],
              seconds: 1.7,
            },
            {
              cook: 0.8,
              reduce: 0.88,
              stir: 1.6,
              seconds: 4,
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
          pour: "eau",
          level: 0.6,
        },
      ],
      chapters: [
        {
          step: "Cuire le riz",
          line: "À part, onze minutes dans l’eau salée.",
          sign: "tendre, avec un rien de résistance",
          do: [
            {
              add: "riz rond*220",
              seconds: 1.6,
            },
            {
              cook: 0.5,
              stir: 1,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#a03a1c",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.38,
        },
        {
          add: "haricots rouges*32",
          done: 0,
        },
        {
          add: "haricots noirs*32",
          done: 0,
        },
        {
          add: "maïs*26",
          done: 0,
        },
      ],
      chapters: [
        {
          step: "Finir et servir",
          line: "Hors du feu, le chocolat noir fond dans la sauce.",
          do: [
            {
              off: true,
            },
            {
              add: "chocolat*4",
              seconds: 1.1,
            },
            {
              stir: 2,
              blend: "#8a3018",
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#8a3018",
      chunky: true,
      holds: [
        {
          add: "riz rond*260",
          done: 0.5,
        },
      ],
      chapters: [
        {
          title: "À table",
          line: "Sur le riz, avec de la coriandre et du citron vert.",
          seconds: 7.6,
          do: [
            {
              add: ["haricots rouges*22", "haricots noirs*22", "maïs*18"],
              seconds: 1.6,
            },
            {
              add: ["persil*12", "citron vert*2"],
              seconds: 1.1,
            },
          ],
        },
      ],
    },
  ],
});
