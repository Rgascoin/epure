import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poitrine de porc",
          label: "1,5 kg de porc demi-sel",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "lentilles vertes",
          label: "400 g de lentilles du Puy",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "carotte",
          label: "4 carottes",
          at: [2.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "thym",
          label: "1 bouquet garni",
          at: [0.6, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "moutarde",
          label: "3 c. à soupe de moutarde",
          at: [1.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Petit salé aux lentilles",
          line: "Du porc dessalé, et des lentilles cuites dans son bouillon.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e0e8df",
      chapters: [
        {
          step: "Dessaler la viande",
          line: "Deux heures au frais, en changeant l’eau une fois.",
          do: [
            {
              add: "poitrine de porc*12",
              seconds: 1.4,
            },
            {
              pour: "eau",
              level: 0.32,
              seconds: 2.4,
            },
            {
              seconds: 1,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Blanchir",
          line: "Cinq minutes à gros bouillons, puis on rince tout.",
          sign: "l’écume est montée",
          do: [
            {
              add: "poitrine de porc*13",
              seconds: 1.4,
            },
            {
              pour: "eau",
              level: 0.6,
              seconds: 2.3,
            },
            {
              cook: 0.7,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#dfd0a4",
      holds: [
        {
          pour: "bouillon",
          level: 0.12,
        },
        {
          add: "poitrine de porc*13",
          done: 0.4,
        },
      ],
      chapters: [
        {
          step: "Lancer le bouillon",
          line: "Eau froide, oignon piqué, ail, bouquet garni, poivre.",
          do: [
            {
              pour: "bouillon",
              level: 0.6,
              seconds: 2.5,
            },
            {
              add: ["oignon*10", "thym*3"],
              seconds: 1.1,
            },
            {
              cook: 0.45,
              seconds: 2.2,
            },
          ],
        },
        {
          step: "Mijoter la viande",
          line: "Une heure et quart, à demi couvert.",
          sign: "quelques bulles, pas plus",
          do: [
            {
              cook: 0.6,
              blend: "#d6b878",
              seconds: 4,
            },
          ],
        },
        {
          step: "Ajouter les carottes",
          line: "Dix minutes, le temps de rincer les lentilles.",
          do: [
            {
              add: "tronçons de carotte*12",
              seconds: 1.3,
            },
            {
              cook: 0.62,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#b99a5e",
      holds: [
        {
          pour: "bouillon",
          level: 0.4,
        },
        {
          add: "poitrine de porc*8",
          done: 0.65,
        },
        {
          add: "tronçons de carotte*7",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Cuire les lentilles",
          line: "Autour de la viande, vingt-cinq minutes, à couvert.",
          sign: "tendres, encore entières",
          do: [
            {
              add: "lentilles vertes*170",
              seconds: 1.8,
            },
            {
              cook: 0.68,
              reduce: 0.72,
              stir: 1,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#9c8048",
      chapters: [
        {
          step: "Découper et servir",
          line: "Les lentilles, la viande en tranches, la moutarde à côté.",
          do: [
            {
              add: "lentilles vertes*150",
              seconds: 1.6,
            },
            {
              add: ["poitrine de porc*8", "tronçons de carotte*7"],
              seconds: 1.2,
              done: 0.7,
            },
            {
              add: "persil*8",
              seconds: 0.7,
            },
          ],
          seconds: 7.6,
        },
      ],
    },
  ],
});
