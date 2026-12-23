import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poudre d’amandes",
          label: "60 g de poudre d’amandes",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "sucre glace",
          label: "150 g de sucre glace",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "50 g de farine",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "130 g de beurre",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "œuf",
          label: "150 g de blancs",
          at: [0.7, -0.5],
          note: [0.2, -0.1],
          n: 3,
        },
      ],
      chapters: [
        {
          title: "Financiers",
          line: "Un beurre noisette, des amandes, des blancs qui restaient.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.13,
        },
      ],
      chapters: [
        {
          step: "Faire le beurre noisette",
          line: "Il mousse, crépite, puis se tait. Hors du feu aussitôt.",
          sign: "ambré, l’odeur de noisette",
          do: [
            {
              cook: 0.4,
              stir: 2,
              seconds: 2,
            },
            {
              cook: 0.9,
              stir: 2,
              seconds: 2.6,
              blend: "#c98a34",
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
          step: "Mélanger les poudres",
          line: "Sucre glace, amandes et farine, tamisés, une pincée de sel.",
          do: [
            {
              add: ["sucre glace*30", "poudre d’amandes*26", "farine*14"],
              seconds: 1.4,
            },
            {
              stir: 2,
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Ajouter les blancs",
          line: "Non battus, à la maryse. Pas d’air, surtout.",
          sign: "lisse et épais",
          do: [
            {
              pour: "blanc d’œuf",
              level: 0.2,
              seconds: 1.4,
            },
            {
              blend: "#f0dcb0",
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
      colour: "#f0dcb0",
      holds: [
        {
          pour: "crème anglaise",
          level: 0.22,
        },
      ],
      chapters: [
        {
          step: "Incorporer le beurre",
          line: "Tiède, en filet, sans se presser.",
          sign: "brillante, en ruban épais",
          do: [
            {
              pour: "beurre noisette",
              level: 0.32,
              seconds: 2.4,
              blend: "#e6bf7c",
              stir: 3,
            },
            {
              stir: 1.6,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#e6bf7c",
      chapters: [
        {
          step: "Reposer la pâte",
          line: "Une heure au frais, filmée au contact.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        in: "lingot",
        n: 12,
        cols: 4,
        fill: "#edc887",
        baked: "#cf9446",
        full: 0.78,
        rise: 0.12,
      },
      cold: true,
      chapters: [
        {
          act: "remplir",
          step: "Garnir les moules",
          line: "Beurrés jusque dans les angles, remplis aux trois quarts.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          in: "lingot",
          n: 12,
          cols: 4,
          fill: "#edc887",
          baked: "#cf9446",
          full: 0.78,
          rise: 0.12,
        },
      },
      chapters: [
        {
          step: "Cuire les financiers",
          line: "Dix à douze minutes, à 200 °C.",
          sign: "bords dorés, centre bombé",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "financiers*12",
        cols: 4,
        on: "grille",
        turn: 0,
      },
      baked: 0.6,
      chapters: [
        {
          act: "deposer",
          step: "Démouler",
          line: "Cinq minutes d’attente, puis sur une grille.",
        },
      ],
    },
  ],
});
