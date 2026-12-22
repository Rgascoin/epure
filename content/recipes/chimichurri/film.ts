import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "persil",
          label: "40 g de persil plat",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "piment rouge",
          label: "1 piment rouge",
          at: [0.2, 0.85],
          note: [0, 0.2],
          size: 0.8,
          tall: [0, 0.3],
        },
        {
          food: "ail",
          label: "3 gousses d’ail",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "10 cl d’huile d’olive",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "origan",
          label: "2 c. à café d’origan",
          at: [0, -0.5],
          note: [0.03, -0.21],
        },
        {
          food: "vinaigre de vin",
          label: "3 c. à soupe de vinaigre",
          at: [1.5, -0.9],
          size: 0.9,
          note: [0.2, -0.14],
          tall: [-0.06, -0.28],
        },
      ],
      chapters: [
        {
          title: "Chimichurri",
          line: "Des herbes au couteau, du vinaigre, et l’huile en dernier.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Réhydrater l’origan",
          line: "Avec le sel et une cuillerée d’eau tiède.",
          do: [
            {
              add: "origan*70",
              seconds: 1.4,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              stir: 1.4,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "planche",
      food: "persil",
      chop: true,
      chapters: [
        {
          step: "Hacher le persil",
          line: "Bien sec, en boule serrée, au couteau : fin, mais pas en purée.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Hacher ail et piment",
          line: "L’ail très fin, le piment en tout petits dés.",
          do: [
            {
              add: ["ail*26", "piment rouge*24"],
              seconds: 1.4,
            },
            {
              stir: 1,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [
        {
          pour: "huile",
          level: 0.1,
        },
        {
          add: "ail*16",
        },
        {
          add: "piment rouge*16",
        },
      ],
      chapters: [
        {
          step: "Mélanger",
          line: "Les herbes, le vinaigre, et l’huile en dernier.",
          sign: "les herbes juste couvertes d’huile",
          do: [
            {
              add: ["persil*70", "origan*20"],
              seconds: 1.7,
            },
            {
              pour: "vinaigre de vin",
              level: 0.13,
              seconds: 1.6,
            },
            {
              pour: "huile",
              level: 0.24,
              seconds: 2.2,
            },
            {
              stir: 1.8,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#7d9238",
      chapters: [
        {
          step: "Laisser reposer",
          line: "Trente minutes au frais. On goûte, puis on remue avant de servir.",
        },
      ],
    },
  ],
});
