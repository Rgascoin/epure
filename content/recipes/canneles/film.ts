import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "100 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "2 œufs et 2 jaunes",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "250 g de sucre",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "50 cl de lait",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "vanille",
          label: "1 gousse de vanille",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "cognac",
          label: "5 cl de rhum",
          at: [1, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "beurre",
          label: "70 g de beurre",
          at: [1.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Cannelés bordelais",
          line: "Une pâte qui dort un jour, un four très chaud.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Infuser le lait",
          line: "Avec la vanille grattée et le beurre, puis à couvert hors du feu.",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 1.3,
            },
            {
              add: "vanille*2",
              seconds: 0.7,
            },
            {
              add: "beurre*8",
              seconds: 0.7,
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
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Mélanger sans fouetter",
          line: "Farine et sucre, puis les œufs. L’air les ferait déborder.",
          do: [
            {
              add: ["farine*24", "sucre*30"],
              seconds: 1,
            },
            {
              add: "œuf*4",
              seconds: 1,
            },
            {
              blend: "#f3d078",
              stir: 2,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Verser le lait chaud",
          line: "En trois fois, doucement, puis le rhum.",
          sign: "fluide comme une pâte à crêpes",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 2.4,
              blend: "#f3d998",
              stir: 2,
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
      set: "frigo",
      holds: "saladier",
      colour: "#f3d998",
      chapters: [
        {
          step: "Laisser reposer",
          line: "Vingt-quatre à quarante-huit heures au frais, filmée au contact.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "cannelé",
        n: 12,
        cols: 4,
        fill: "#f0cd84",
        baked: "#7a4018",
        full: 0.88,
        rise: 0.05,
      },
      cold: true,
      chapters: [
        {
          act: "remplir",
          step: "Remuer et remplir",
          line: "Les moules beurrés jusqu’au fond des cannelures, à 1 cm du bord.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "cannelé",
          n: 12,
          cols: 4,
          fill: "#f0cd84",
          baked: "#7a4018",
          full: 0.88,
          rise: 0.05,
        },
        before: 0,
      },
      chapters: [
        {
          step: "Finir à 180 °C",
          line: "Quinze minutes à 250 °C, puis une heure à 180 °C, sans ouvrir.",
          sign: "acajou, presque noirs sur les arêtes",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "cannelés*12",
        cols: 4,
        on: "grille",
      },
      baked: 1,
      chapters: [
        {
          act: "deposer",
          step: "Démouler tiède",
          line: "Cinq minutes d’attente, on retourne, et la croûte durcit.",
        },
      ],
    },
  ],
});
