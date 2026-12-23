import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "œuf",
          label: "7 œufs",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          n: 6,
          tall: [-0.08, 0.205],
        },
        {
          food: "moutarde",
          label: "1 c. à café de moutarde",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "ciboulette",
          label: "10 brins de ciboulette",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "10 cl d’huile",
          at: [-0.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "vinaigre de vin",
          label: "1 c. à café de vinaigre",
          at: [1.2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Œufs mimosa",
          line: "Des œufs durs, une vraie mayonnaise, une pluie de jaune.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.6,
        },
      ],
      chapters: [
        {
          step: "Cuire les œufs",
          line: "Déposés dans l’eau bouillante, à l’écumoire. Dix minutes.",
          do: [
            {
              add: "œuf entier*6",
              seconds: 1.3,
            },
            {
              cook: 0.5,
              seconds: 3.4,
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
          pour: "eau",
          level: 0.35,
        },
      ],
      chapters: [
        {
          step: "Refroidir aussitôt",
          line: "Dans l’eau et les glaçons, jusqu’à ce qu’ils soient bien froids.",
          do: [
            {
              add: "œuf entier*6",
              seconds: 1.3,
            },
            {
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      scale: 1.3,
      chapters: [
        {
          step: "Monter la mayonnaise",
          line: "Le jaune et la moutarde, puis l’huile goutte à goutte.",
          sign: "le fouet laisse sa trace",
          do: [
            {
              add: ["œuf*1", "moutarde*4"],
              seconds: 0.9,
            },
            {
              pour: "huile",
              level: 0.18,
              seconds: 3.6,
              drip: true,
              blend: "#f7de8c",
              stir: 6,
              firm: 0.7,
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
          step: "Préparer la farce",
          line: "Quatre jaunes écrasés, de la mayonnaise, de la ciboulette.",
          sign: "une crème épaisse",
          do: [
            {
              add: "œuf*4",
              seconds: 0.9,
            },
            {
              pour: "jaunes d’œufs",
              level: 0.12,
              seconds: 0.9,
            },
            {
              blend: "#f3cb58",
              stir: 3,
              seconds: 2.4,
              firm: 0.7,
            },
            {
              add: "ciboulette*16",
              seconds: 0.8,
            },
            {
              stir: 1,
              seconds: 1.2,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "œufs mimosa*12",
        cols: 4,
        on: "planche",
        top: "ciboulette*5",
        topReach: 0.15,
        crest: 0.3,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Garnir les blancs",
          line: "Une noisette de mayonnaise dessous : ils ne glisseront plus.",
        },
        {
          act: "parsemer",
          step: "Tamiser le mimosa",
          line: "Deux jaunes à travers le tamis, puis la ciboulette.",
          sign: "de fines miettes jaunes",
        },
      ],
    },
  ],
});
