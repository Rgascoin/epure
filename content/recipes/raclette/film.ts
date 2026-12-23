import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "fromage à raclette",
          label: "1,2 kg de fromage",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
        },
        {
          food: "pomme de terre",
          label: "1,8 kg de pommes de terre",
          at: [0.7, 0.85],
          note: [0.08, 0.21],
          n: 4,
        },
        {
          food: "charcuterie",
          label: "600 g de charcuterie",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "cornichons",
          label: "200 g de cornichons",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "salade",
          label: "1 salade verte",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Raclette",
          line: "Du fromage qui bulle, et personne ne se presse.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "fromage à raclette*12",
        cols: 4,
        on: "planche",
        turn: 0.1,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Sortir le fromage",
          line: "Trente minutes avant, en tranches de 3 à 4 mm.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.62,
        },
      ],
      chapters: [
        {
          step: "Cuire les pommes de terre",
          line: "Avec la peau, départ à l’eau froide, une vingtaine de minutes.",
          sign: "la lame entre et ressort seule",
          do: [
            {
              add: "pommes de terre vapeur*10",
              seconds: 1.5,
            },
            {
              cook: 0.8,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "charcuterie*15",
        cols: 5,
        on: "planche",
        turn: 0.6,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Dresser la table",
          line: "La charcuterie, les cornichons, les oignons, et une salade.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          add: "pommes de terre vapeur*12",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Garder au chaud",
          line: "Égouttées, sous un torchon plié et le couvercle.",
          do: [
            {
              cook: 0.8,
              seconds: 2.2,
            },
            {
              seconds: 1.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire fondre",
          line: "Une tranche par coupelle, sous la résistance, trois à quatre minutes.",
          sign: "il bouillonne, les bords dorent",
          do: [
            {
              add: "fromage à raclette*4",
              seconds: 1,
            },
            {
              cook: 0.9,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Napper et recommencer",
          line: "Une pomme de terre ouverte, le fromage dessus, un tour de poivre.",
          do: [
            {
              add: "pommes de terre vapeur*4",
              seconds: 1,
            },
            {
              pour: "fromage fondu",
              level: 0.12,
              seconds: 1.8,
            },
            {
              add: "charcuterie*3",
              seconds: 0.8,
            },
            {
              add: "cornichons*8",
              seconds: 0.7,
            },
            {
              sprinkle: "poivre",
              seconds: 0.7,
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
