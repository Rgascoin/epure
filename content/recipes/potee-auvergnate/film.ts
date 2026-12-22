import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poitrine de porc",
          label: "1,2 kg de palette et de lard",
          at: [-1.8, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "chou",
          label: "1 chou vert",
          at: [0, 0.85],
          note: [0, 0.22],
          size: 1.2,
          tall: [0, 0.3],
        },
        {
          food: "carotte",
          label: "6 carottes",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "saucisse",
          label: "2 saucisses de Morteau",
          at: [-1.1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "dés de pomme de terre",
          label: "800 g de pommes de terre",
          at: [0.5, -0.5],
          note: [0.03, -0.22],
        },
        {
          food: "oignon",
          at: [1.7, -0.5],
        },
      ],
      chapters: [
        {
          title: "Potée auvergnate",
          line: "Du porc salé, un chou, et un bouillon qui frémit à peine.",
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
          step: "Partir à l’eau froide",
          line: "Sans sel. On retire la mousse à mesure.",
          do: [
            {
              add: "poitrine de porc*13",
              seconds: 1.4,
            },
            {
              pour: "eau",
              level: 0.66,
              seconds: 2.5,
            },
            {
              cook: 0.3,
              stir: 1,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#dfcc98",
      holds: [
        {
          pour: "bouillon",
          level: 0.56,
        },
        {
          add: "poitrine de porc*12",
          done: 0.4,
        },
      ],
      chapters: [
        {
          step: "Aromatiser et frémir",
          line: "Oignon piqué, ail, bouquet garni, poivre : une heure.",
          sign: "deux ou trois bulles paresseuses",
          do: [
            {
              add: ["oignon*12", "ail*8", "thym*3"],
              seconds: 1.3,
            },
            {
              cook: 0.55,
              blend: "#d9b76c",
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.56,
        },
      ],
      chapters: [
        {
          step: "Blanchir le chou",
          line: "Cinq minutes à gros bouillons, puis on l’égoutte.",
          do: [
            {
              add: "chou*46",
              seconds: 1.5,
            },
            {
              cook: 1,
              stir: 0.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#d9b76c",
      holds: [
        {
          pour: "bouillon",
          level: 0.5,
        },
        {
          add: "poitrine de porc*9",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Ajouter chou et racines",
          line: "Le chou, les carottes, les navets : trente minutes.",
          do: [
            {
              add: ["chou*30", "tronçons de carotte*10", "navet*8"],
              seconds: 1.8,
            },
            {
              cook: 0.6,
              seconds: 2.8,
            },
          ],
        },
        {
          step: "Piquer les saucisses",
          line: "Avec les pommes de terre, trente minutes, sans bouillir.",
          do: [
            {
              add: ["saucisse*10", "dés de pomme de terre*10"],
              seconds: 1.4,
            },
            {
              cook: 0.6,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#d9b76c",
      chapters: [
        {
          step: "Servir en deux temps",
          line: "Le bouillon sur du pain d’abord, puis les viandes et le chou.",
          do: [
            {
              add: ["chou*18", "poitrine de porc*6", "saucisse*7", "tronçons de carotte*6", "dés de pomme de terre*5"],
              seconds: 1.9,
              done: 0.7,
            },
            {
              pour: "bouillon",
              level: 0.2,
              seconds: 1.8,
            },
          ],
          seconds: 7.6,
        },
      ],
    },
  ],
});
