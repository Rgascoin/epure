import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "tomate",
          label: "1 kg de tomates",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          n: 3,
          tall: [-0.08, 0.205],
        },
        {
          food: "concombre",
          label: "200 g de concombre",
          at: [0.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "poivron vert",
          label: "150 g de poivron",
          at: [2.6, 0.85],
          note: [0.06, 0.17],
          n: 1,
          size: 0.8,
          tall: [0.06, 0.205],
        },
        {
          food: "huile",
          label: "9 cl d’huile d’olive",
          at: [-1.7, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "pain",
          label: "60 g de pain rassis",
          at: [0, -0.5],
          note: [0, -0.21],
        },
        {
          food: "ail",
          at: [1.4, -0.5],
        },
      ],
      chapters: [
        {
          title: "Gaspacho andalou",
          line: "Rien ne cuit : tout se joue au mixeur, puis au froid.",
        },
      ],
    },
    {
      set: "saladier",
      holds: [
        {
          pour: "eau",
          level: 0.3,
        },
      ],
      chapters: [
        {
          step: "Faire tremper le pain",
          line: "Dix minutes dans l’eau froide, puis on l’essore.",
          sign: "mou jusqu’au centre",
          do: [
            {
              add: "pain*14",
              seconds: 1.6,
            },
            {
              cook: 0.1,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "planche",
      food: "concombre",
      chapters: [
        {
          step: "Couper les légumes",
          line: "En gros morceaux. Et quelques tout petits dés, gardés au frais.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "mixeur",
      colour: "#d5472a",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.04,
        },
      ],
      chapters: [
        {
          step: "Mixer longuement",
          line: "Tomates, concombre, poivron, ail, pain, sel et vinaigre.",
          sign: "plus un morceau visible",
          do: [
            {
              add: "tomate*14",
              seconds: 1.4,
            },
            {
              add: ["concombre*9", "poivron vert*12", "ail*6", "pain*6"],
              seconds: 1.4,
            },
            {
              blend: "#d5472a",
              stir: 5,
              seconds: 4.8,
            },
          ],
        },
        {
          step: "Émulsionner à l’huile",
          line: "En mince filet, à vitesse moyenne.",
          sign: "le rouge vire à l’orange rosé",
          do: [
            {
              pour: "huile",
              level: 0.06,
              seconds: 2.6,
              blend: "#e2683c",
              stir: 3,
            },
            {
              blend: "#e67146",
              stir: 3,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e67146",
      chapters: [
        {
          step: "Passer au chinois",
          line: "En pressant bien, puis un peu d’eau très froide s’il est épais.",
          sign: "il nappe la cuillère",
          do: [
            {
              pour: "tomates concassées",
              level: 0.34,
              seconds: 3,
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
      holds: "bocal",
      colour: "#e26a40",
      chapters: [
        {
          step: "Mettre au frais",
          line: "Deux heures au moins : il doit être franchement froid.",
        },
      ],
    },
    {
      set: "assiette",
      colour: "#e67146",
      cold: true,
      chapters: [
        {
          step: "Goûter et servir",
          line: "Les petits dés de légumes, un filet d’huile, dans des bols froids.",
          do: [
            {
              pour: "tomates concassées",
              level: 0.64,
              seconds: 2.6,
            },
            {
              pour: "huile",
              level: 0.68,
              seconds: 2,
              swirl: true,
            },
            {
              add: ["dés de concombre*12", "dés de tomate*8", "ciboulette*8"],
              seconds: 1.1,
            },
          ],
          seconds: 8.4,
        },
      ],
    },
  ],
});
