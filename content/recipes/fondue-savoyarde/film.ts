import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "comté",
          label: "1,2 kg de trois fromages",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          size: 1.4,
          tall: [-0.08, 0.205],
        },
        {
          food: "pain de campagne",
          label: "800 g de pain rassis",
          at: [0.7, 0.85],
          note: [0.08, 0.21],
          size: 1.2,
          tall: [0.08, 0.3],
        },
        {
          food: "ail",
          label: "1 gousse d’ail",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "vin blanc",
          label: "40 cl de vin de Savoie",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "fécule",
          label: "1 c. à café de fécule",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "cognac",
          label: "2 c. à soupe de kirsch",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Fondue savoyarde",
          line: "Trois fromages, un vin sec, et tout le monde autour.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pain de campagne*24",
        cols: 6,
        on: "planche",
      },
      chapters: [
        {
          act: "deposer",
          step: "Couper le pain",
          line: "En cubes de 3 cm, chacun avec un peu de croûte.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Râper les fromages",
          line: "À gros trous, sans la croûte, et bien mélangés entre eux.",
          do: [
            {
              add: ["comté*90", "gruyère*60"],
              seconds: 1.8,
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
      set: "casserole",
      chapters: [
        {
          step: "Frotter le caquelon",
          line: "D’ail, tout l’intérieur. On peut le laisser au fond.",
          do: [
            {
              add: "ail*8",
              seconds: 0.9,
            },
            {
              stir: 1,
              seconds: 1.9,
            },
            {
              seconds: 1.4,
            },
          ],
        },
        {
          step: "Chauffer le vin",
          line: "À feu moyen, jusqu’à ce qu’il frémisse sur les bords.",
          sign: "de petites bulles au bord",
          do: [
            {
              pour: "vin blanc",
              level: 0.26,
              seconds: 1.4,
            },
            {
              cook: 0.3,
              seconds: 3,
            },
          ],
        },
        {
          step: "Fondre par poignées",
          line: "Une poignée à la fois, la cuillère en forme de huit.",
          sign: "lisse, avant la poignée suivante",
          do: [
            {
              add: "comté*60",
              seconds: 1.4,
            },
            {
              cook: 0.5,
              stir: 4,
              seconds: 3.4,
              blend: "#f6dc90",
            },
            {
              pour: "fondue",
              level: 0.46,
              seconds: 1,
            },
          ],
        },
        {
          step: "Lier la fondue",
          line: "La fécule délayée dans le kirsch, deux minutes encore.",
          sign: "brillante, elle nappe la cuillère",
          do: [
            {
              pour: "cognac",
              level: 0.48,
              seconds: 1,
            },
            {
              cook: 0.6,
              stir: 3,
              seconds: 2.6,
              blend: "#f6d884",
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      fry: true,
      colour: "#f6d884",
      holds: [
        {
          pour: "fondue",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Passer à table",
          line: "Un cube de pain, un tour de poignet, et on gratte le fond.",
          do: [
            {
              add: "pain de campagne*7",
              seconds: 1.6,
            },
            {
              sprinkle: "poivre",
              seconds: 0.9,
            },
            {
              cook: 0.3,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
  ],
});
