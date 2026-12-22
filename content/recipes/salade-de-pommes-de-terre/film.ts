import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme de terre",
          label: "1,2 kg de pommes de terre",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "échalote",
          label: "2 échalotes",
          at: [1, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "persil",
          label: "du persil",
          at: [2.3, 0.85],
          note: [0.08, 0.21],
          size: 0.9,
          tall: [0.08, 0.205],
        },
        {
          food: "moutarde",
          label: "1 c. à soupe de moutarde",
          at: [0.8, -0.5],
          note: [0.02, -0.21],
        },
        {
          food: "huile",
          label: "6 c. à soupe d’huile",
          at: [2.1, -1],
          note: [0.22, -0.1],
          tall: [-0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Salade de pommes de terre",
          line: "Assaisonnée chaude, pour qu’elle boive la vinaigrette.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Cuire dans la peau",
          line: "À l’eau froide salée, vingt à vingt-cinq minutes.",
          sign: "la pointe entre jusqu’au centre",
          do: [
            {
              add: "pomme de terre entière*7",
              seconds: 1.4,
            },
            {
              pour: "eau",
              level: 0.72,
              seconds: 2.5,
            },
            {
              cook: 0.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Préparer la vinaigrette",
          line: "L’échalote attend dans le vinaigre. Puis moutarde et huile.",
          sign: "épaisse et liée",
          do: [
            {
              add: "échalote*24",
              seconds: 1,
            },
            {
              pour: "vinaigre",
              level: 0.05,
              seconds: 1.4,
            },
            {
              add: "moutarde*4",
              seconds: 0.7,
            },
            {
              pour: "huile",
              level: 0.12,
              seconds: 2,
              blend: "#e8c968",
              stir: 3,
            },
            {
              stir: 1.6,
              firm: 0.2,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "planche",
      food: "pomme de terre",
      peel: true,
      chapters: [
        {
          step: "Éplucher encore tièdes",
          line: "La peau part toute seule. Puis des rondelles d’un centimètre.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e8c968",
      holds: [
        {
          pour: "moutarde",
          level: 0.1,
        },
      ],
      chapters: [
        {
          step: "Assaisonner à chaud",
          line: "Quinze minutes, en les retournant une fois.",
          sign: "elles ont bu la vinaigrette",
          do: [
            {
              add: "pomme de terre*26",
              seconds: 1.6,
              done: 0.3,
            },
            {
              coat: "#f3dc96",
              stir: 2,
              seconds: 3,
            },
          ],
        },
        {
          step: "Ajouter les herbes",
          line: "Quand elle est tiède, pas avant : le chaud les noircit.",
          do: [
            {
              add: ["persil*26", "ciboulette*30"],
              seconds: 1.3,
            },
            {
              stir: 1.6,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Servir ou mettre au frais",
          line: "Tiède, ou à température ambiante.",
          do: [
            {
              add: "pomme de terre*20",
              seconds: 1.5,
              done: 0.3,
            },
            {
              add: ["échalote*12", "persil*16", "ciboulette*18"],
              seconds: 1.2,
            },
          ],
          seconds: 7.2,
        },
      ],
    },
  ],
});
