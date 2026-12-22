import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "crème",
          label: "50 cl de crème liquide",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "6 jaunes d’œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 6,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "90 g de sucre",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [-0.5, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "cassonade",
          label: "60 g de cassonade",
          at: [1.2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Crème brûlée",
          line: "Une crème qui tremble, une croûte qui craque.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Infuser la vanille",
          line: "Fendue et grattée. Au premier frémissement, on couvre.",
          do: [
            {
              pour: "crème",
              level: 0.4,
              seconds: 1.6,
            },
            {
              add: "vanille*2",
              seconds: 0.8,
            },
            {
              cook: 0.4,
              stir: 1,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "fouet",
      chapters: [
        {
          step: "Mélanger jaunes et sucre",
          line: "Juste assez pour dissoudre le sucre, sans faire mousser.",
          do: [
            {
              pour: "jaunes d’œufs",
              level: 0.12,
              seconds: 1.1,
            },
            {
              sprinkle: "sucre",
              seconds: 1,
            },
            {
              blend: "#f7d778",
              stir: 3,
              seconds: 2.2,
            },
          ],
        },
        {
          step: "Ajouter la crème",
          line: "Chaude et en filet, en mélangeant doucement. Puis on filtre.",
          do: [
            {
              pour: "crème vanille",
              level: 0.42,
              seconds: 2.4,
              blend: "#fbe6aa",
              stir: 3,
            },
            {
              stir: 1.4,
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 6,
        cols: 3,
        fill: "#fbe9b4",
        baked: "#f8dfa0",
        full: 0.8,
        bath: true,
      },
      chapters: [
        {
          act: "remplir",
          step: "Remplir les ramequins",
          line: "Deux centimètres de crème, et l’eau chaude à mi-hauteur.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "ramequin",
          n: 6,
          cols: 3,
          fill: "#fbe9b4",
          baked: "#f8dfa0",
          full: 0.8,
          bath: true,
        },
      },
      chapters: [
        {
          step: "Cuire au bain-marie",
          line: "À 100 °C, 50 à 70 minutes. Jamais de bulles dans le bain.",
          sign: "le bord est pris, le centre tremble",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "fournée",
        batch: {
          in: "ramequin",
          n: 6,
          cols: 3,
          fill: "#fbe9b4",
          baked: "#f8dfa0",
          full: 0.8,
        },
        before: 1,
      },
      chapters: [
        {
          step: "Refroidir puis réserver",
          line: "Trente minutes sur une grille, puis quatre heures au frais.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 6,
        cols: 3,
        fill: "#fbe9b4",
        baked: "#f8dfa0",
        full: 0.8,
        dust: "#c98d3e",
      },
      baked: 1,
      cold: true,
      chapters: [
        {
          act: "saupoudrer",
          step: "Saupoudrer le sucre",
          line: "Une fine couche de cassonade, au tout dernier moment.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "ramequin",
        n: 6,
        cols: 3,
        fill: "#fbe9b4",
        baked: "#f8dfa0",
        full: 0.8,
      },
      baked: 1,
      cold: true,
      chapters: [
        {
          act: "bruler",
          step: "Caraméliser au chalumeau",
          line: "La flamme à 5 cm, en petits cercles. Une minute, et c’est cassant.",
          sign: "ambre foncé",
          seconds: 8,
        },
      ],
    },
  ],
});
