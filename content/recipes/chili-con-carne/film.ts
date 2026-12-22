import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "bœuf haché",
          label: "800 g de bœuf haché",
          at: [-1.7, 0.85],
          note: [-0.08, 0.21],
          size: 1,
          tall: [-0.08, 0.205],
        },
        {
          food: "haricots rouges",
          label: "500 g de haricots rouges",
          at: [0, 0.85],
          note: [0, 0.23],
          tall: [0, 0.3],
        },
        {
          food: "poivron",
          label: "1 poivron",
          at: [1.4, 0.85],
          note: [0.08, 0.21],
          n: 1,
          tall: [0.08, 0.205],
        },
        {
          food: "maïs",
          at: [2.6, 0.85],
          size: 0.8,
        },
        {
          food: "tomates concassées",
          label: "800 g de tomates",
          at: [-1.6, -0.5],
          note: [-0.2, -0.1],
          size: 1.3,
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [0, -0.5],
          note: [0.02, -0.2],
          n: 2,
        },
        {
          food: "épices",
          label: "cumin, paprika, origan",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Chili con carne",
          line: "Une viande vraiment brune, et presque deux heures à petites bulles.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Saisir la viande",
          line: "En deux fois, feu vif, deux minutes sans y toucher.",
          sign: "brune, grillée par endroits",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "bœuf haché*60",
              seconds: 1.5,
            },
            {
              cook: 0.5,
              seconds: 1.8,
            },
            {
              cook: 1,
              stir: 2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Fondre oignons et poivron",
          line: "Neuf minutes, en grattant les sucs du fond.",
          sign: "dorés sur les bords",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: ["oignon*34", "poivron*20"],
              seconds: 1.4,
            },
            {
              cook: 0.66,
              stir: 2,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Torréfier les épices",
          line: "Ail, épices, concentré : une minute, sans cesser de remuer.",
          sign: "le concentré fonce",
          do: [
            {
              add: ["ail*10", "concentré de tomate*6"],
              seconds: 1,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              cook: 0.75,
              stir: 2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#a83a1e",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.34,
        },
        {
          add: "bœuf haché doré*70",
          done: 0.8,
        },
        {
          add: "poivron*14",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Mijoter à couvert",
          line: "La viande, les tomates, le bouillon. Une heure à feu doux.",
          sign: "de petites bulles, sans plus",
          do: [
            {
              pour: "bouillon",
              level: 0.37,
              seconds: 2.2,
            },
            {
              add: "thym*2",
              seconds: 0.6,
            },
            {
              cook: 0.85,
              stir: 1.4,
              seconds: 3.8,
            },
          ],
        },
        {
          step: "Ajouter les haricots",
          line: "Avec le maïs, trente minutes à découvert.",
          sign: "le sillon se referme lentement",
          do: [
            {
              add: ["haricots rouges*46", "maïs*40"],
              seconds: 1.6,
            },
            {
              cook: 1,
              reduce: 0.9,
              stir: 1.6,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#9c3419",
      chunky: true,
      holds: [
        {
          pour: "tomates concassées",
          level: 0.38,
        },
        {
          add: "bœuf haché doré*50",
          done: 1,
        },
        {
          add: "haricots rouges*40",
          done: 0,
        },
        {
          add: "maïs*30",
          done: 0,
        },
      ],
      chapters: [
        {
          step: "Rectifier l’assaisonnement",
          line: "Un demi-citron vert, du sel, du poivre. Dix minutes de repos.",
          do: [
            {
              off: true,
            },
            {
              sprinkle: "poivre",
              seconds: 1.3,
            },
            {
              stir: 1.6,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#9c3419",
      chunky: true,
      chapters: [
        {
          step: "Servir",
          line: "Crème aigre, oignon nouveau, coriandre, citron vert.",
          do: [
            {
              add: ["bœuf haché doré*44", "haricots rouges*34", "maïs*26"],
              seconds: 1.8,
            },
            {
              pour: "tomates concassées",
              level: 0.16,
              seconds: 1.8,
            },
            {
              add: "chantilly*1",
              seconds: 0.9,
            },
            {
              add: ["oignon nouveau*9", "persil*9", "citron vert*2"],
              seconds: 1.1,
            },
          ],
          seconds: 8.6,
        },
      ],
    },
  ],
});
