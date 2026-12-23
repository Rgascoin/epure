import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "endive",
          label: "4 endives",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "roquefort",
          label: "100 g de roquefort",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "poires",
          label: "1 poire",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "cerneaux de noix",
          label: "50 g de noix",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "ciboulette",
          label: "6 brins de ciboulette",
          at: [0.5, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "vinaigre",
          label: "Vinaigre de cidre",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Salade d’endives aux noix et au roquefort",
          line: "Du croquant, du doux, du fort. Dix minutes.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les noix",
          line: "À sec, quatre à cinq minutes, en remuant souvent.",
          sign: "elles sentent le grillé",
          do: [
            {
              add: "cerneaux de noix*34",
              seconds: 1,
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
      set: "fournée",
      batch: {
        what: "roquefort*28",
        cols: 7,
        on: "planche",
        loose: true,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Émietter le fromage",
          line: "Bien froid, à la fourchette, sans l’écraser.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Monter la vinaigrette",
          line: "Sel et vinaigre, moutarde, puis les huiles en fouettant.",
          sign: "elle épaissit un peu",
          do: [
            {
              pour: "vinaigre",
              level: 0.06,
              seconds: 0.9,
            },
            {
              add: "moutarde*4",
              seconds: 0.6,
            },
            {
              pour: "huile",
              level: 0.13,
              seconds: 2.2,
              blend: "#e6cb74",
              stir: 4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "feuilles d’endive*12",
        cols: 3,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Évider les endives",
          line: "Le trognon en cône, puis les feuilles. Au dernier moment.",
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          step: "Mélanger et servir",
          line: "La poire, les noix, le roquefort, la ciboulette.",
          do: [
            {
              add: "feuilles d’endive*18",
              seconds: 1.2,
            },
            {
              add: "lamelles de poire*12",
              seconds: 0.9,
            },
            {
              add: "roquefort*18",
              seconds: 0.9,
            },
            {
              add: "cerneaux de noix*12",
              seconds: 0.8,
            },
            {
              add: "ciboulette*16",
              seconds: 0.7,
            },
            {
              pour: "huile",
              level: 0.04,
              seconds: 1.1,
            },
            {
              seconds: 1.4,
            },
          ],
        },
      ],
    },
  ],
});
