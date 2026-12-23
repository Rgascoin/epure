import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poires",
          label: "4 poires",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "chocolat",
          label: "100 g de chocolat noir",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "boules de glace",
          label: "De la glace à la vanille",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "sucre",
          label: "200 g de sucre",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "crème",
          label: "12 cl de crème",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Poires Belle-Hélène",
          line: "Des poires au sirop, une boule de glace, du chocolat chaud.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Préparer le sirop",
          line: "L’eau, le sucre, la vanille grattée et un filet de citron.",
          do: [
            {
              pour: "eau",
              level: 0.5,
              seconds: 1.3,
            },
            {
              sprinkle: "sucre",
              seconds: 0.8,
            },
            {
              add: "vanille*2",
              seconds: 0.8,
            },
            {
              cook: 0.3,
              stir: 1,
              seconds: 2.4,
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
          pour: "sirop",
          level: 0.6,
        },
      ],
      chapters: [
        {
          step: "Pocher à frémissement",
          line: "Pelées, la queue gardée. Vingt à trente minutes, sans bouillir.",
          sign: "la pointe d’un couteau entre",
          do: [
            {
              add: "poires*4",
              seconds: 1.4,
            },
            {
              cook: 0.4,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Refroidir dans le sirop",
          line: "Hors du feu, une heure. Elles finissent de s’imprégner.",
          do: [
            {
              off: true,
              seconds: 1.6,
            },
            {
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les amandes",
          line: "À sec, trois à quatre minutes, en remuant souvent.",
          sign: "blondes",
          do: [
            {
              add: "amandes effilées*60",
              seconds: 1.1,
            },
            {
              cook: 0.55,
              stir: 3,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Faire la sauce chocolat",
          line: "La crème bouillante sur le chocolat, on attend, on mélange.",
          sign: "elle brille",
          do: [
            {
              add: "chocolat*24",
              seconds: 1,
            },
            {
              pour: "crème",
              level: 0.2,
              seconds: 1.5,
            },
            {
              blend: "#4a2616",
              stir: 3,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Dresser et servir",
          line: "La poire, la glace à côté, et la sauce bien chaude dessus.",
          do: [
            {
              add: "poires*1",
              seconds: 1.1,
            },
            {
              add: "boules de glace*2",
              seconds: 0.9,
            },
            {
              pour: "chocolat fondu",
              level: 0.16,
              seconds: 1.4,
            },
            {
              add: "amandes effilées*16",
              seconds: 0.8,
            },
            {
              seconds: 2,
            },
          ],
        },
      ],
    },
  ],
});
