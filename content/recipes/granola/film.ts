import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "flocons d’avoine",
          label: "300 g de flocons d’avoine",
          at: [-1.7, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "amandes",
          label: "100 g d’amandes",
          at: [0, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "miel",
          label: "100 g de miel",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "noisettes",
          label: "50 g de noisettes",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "graines de courge",
          label: "80 g de graines",
          at: [0.6, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "fruits secs",
          label: "100 g de fruits secs",
          at: [2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Granola maison",
          line: "On mélange, on tasse, et surtout on n’y touche plus.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Mélanger les ingrédients secs",
          line: "Flocons, fruits à coque concassés, graines, cannelle et sel.",
          do: [
            {
              add: "flocons d’avoine*90",
              seconds: 1.3,
            },
            {
              add: ["amandes*20", "noisettes*14", "graines de courge*22"],
              seconds: 1.2,
            },
            {
              sprinkle: "épices",
              seconds: 0.9,
            },
            {
              stir: 1.6,
              seconds: 2,
            },
          ],
        },
        {
          step: "Enrober de miel",
          line: "Tiédi avec l’huile, juste assez pour qu’il coule.",
          sign: "tout brille, plus rien n’est sec",
          do: [
            {
              pour: "miel tiède",
              level: 0.12,
              seconds: 1.6,
            },
            {
              stir: 2.6,
              coat: "#d9a55a",
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "granola*170",
        cols: 17,
        on: "plaque",
        loose: true,
      },
      chapters: [
        {
          act: "deposer",
          step: "Tasser sur la plaque",
          line: "Une couche de 1 cm, bien pressée au dos de la spatule.",
          sign: "une seule galette compacte",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "granola*170",
          cols: 17,
          on: "plaque",
          loose: true,
        },
      },
      chapters: [
        {
          step: "Cuire sans remuer",
          line: "À 150 °C, vingt minutes, sans ouvrir la porte.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "granola*170",
          cols: 17,
          on: "plaque",
          loose: true,
        },
        before: 0.6,
      },
      chapters: [
        {
          step: "Tourner la plaque",
          line: "Un demi-tour, et 15 à 20 minutes encore.",
          sign: "doré, la cuisine sent la noisette",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "granola*170",
        cols: 17,
        on: "plaque",
        loose: true,
      },
      baked: 0.75,
      chapters: [
        {
          act: "patienter",
          step: "Laisser refroidir",
          line: "Quarante-cinq minutes sans y toucher. Il durcit en refroidissant.",
          sign: "froid et dur",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Casser et ajouter les fruits",
          line: "En grappes, à la main, puis les fruits secs.",
          do: [
            {
              add: "granola*90",
              done: 0.7,
              seconds: 1.4,
            },
            {
              add: "fruits secs*30",
              seconds: 1.1,
            },
            {
              stir: 1.2,
              seconds: 2,
            },
          ],
        },
      ],
    },
  ],
});
