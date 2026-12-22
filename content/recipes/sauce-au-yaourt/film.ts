import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "menthe",
          label: "1 c. à soupe de menthe",
          at: [-1.75, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "ciboulette",
          label: "de la ciboulette",
          at: [0, 0.85],
          note: [0, 0.22],
          tall: [0, 0.3],
        },
        {
          food: "citron",
          label: "1 c. à soupe de citron",
          at: [1.75, 0.85],
          note: [0.08, 0.21],
          n: 1,
          tall: [0.08, 0.205],
        },
        {
          food: "yaourt",
          label: "250 g de yaourt grec",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
          size: 1.3,
        },
        {
          food: "aneth",
          label: "de l’aneth",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Sauce au yaourt et aux herbes",
          line: "Dix minutes, trois herbes, et un peu de froid.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Hacher les herbes",
          line: "Bien sèches, en quelques passages : trop hachées, elles noircissent.",
          do: [
            {
              add: ["menthe*26", "ciboulette*26"],
              seconds: 1.5,
            },
            {
              add: "aneth*10",
              seconds: 1,
            },
            {
              stir: 1,
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#fdf9f0",
      holds: [
        {
          pour: "yaourt",
          level: 0.24,
        },
      ],
      chapters: [
        {
          step: "Détendre le yaourt",
          line: "L’huile et le citron, à la cuillère, sans battre.",
          sign: "lisse et brillant",
          do: [
            {
              pour: "huile",
              level: 0.05,
              seconds: 1.9,
            },
            {
              blend: "#fcf6e2",
              stir: 2.4,
              seconds: 3.2,
              firm: 0.3,
            },
          ],
        },
        {
          step: "Assaisonner",
          line: "L’ail râpé, les herbes, le sel, le poivre. Un peu fade ? C’est normal.",
          do: [
            {
              add: ["menthe*16", "ciboulette*18", "aneth*5"],
              seconds: 1.4,
            },
            {
              sprinkle: "poivre",
              seconds: 1.2,
            },
            {
              stir: 2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f8f5e0",
      chapters: [
        {
          step: "Laisser au frais",
          line: "Vingt minutes. On goûte seulement après, et on corrige le sel ou le citron.",
        },
      ],
    },
  ],
});
