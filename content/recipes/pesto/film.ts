import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "basilic",
          label: "60 g de basilic",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "pignons",
          label: "30 g de pignons",
          at: [0.2, 0.85],
          note: [0, 0.22],
          tall: [0, 0.3],
        },
        {
          food: "ail",
          label: "½ gousse d’ail",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "10 cl d’huile d’olive",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "parmesan",
          label: "50 g de parmesan",
          at: [0.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Pesto au basilic",
          line: "Du basilic bien sec, un pilon, et de l’huile en filet.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Laver et sécher",
          line: "Les feuilles, sans les froisser. L’eau les ferait noircir.",
          sign: "pas une goutte dessus",
          do: [
            {
              add: "basilic*46",
              seconds: 1.8,
            },
            {
              stir: 1.4,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      scale: 1.1,
      chapters: [
        {
          step: "Piler l’ail et les pignons",
          line: "L’ail et le gros sel d’abord, puis les pignons.",
          sign: "une pâte crémeuse, un peu granuleuse",
          do: [
            {
              add: "ail*8",
              seconds: 0.8,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              add: "pignons*60",
              seconds: 1.2,
            },
            {
              blend: "#ead8a6",
              stir: 4,
              seconds: 3.6,
              firm: 0.5,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#dcd59a",
      holds: [
        {
          pour: "moutarde",
          level: 0.07,
        },
      ],
      chapters: [
        {
          step: "Écraser le basilic",
          line: "Par petites poignées, en frottant contre la paroi.",
          sign: "vert vif",
          do: [
            {
              add: "basilic*36",
              seconds: 1.6,
            },
            {
              blend: "#729f3e",
              stir: 5,
              seconds: 5,
              firm: 0.5,
            },
          ],
        },
        {
          step: "Ajouter fromage et huile",
          line: "Le parmesan à la cuillère, puis l’huile en filet.",
          sign: "il tombe en paquet souple",
          do: [
            {
              add: "parmesan*40",
              seconds: 1.2,
            },
            {
              pour: "huile",
              level: 0.22,
              seconds: 3,
              blend: "#6f9b3c",
              stir: 3,
            },
            {
              stir: 1.6,
              firm: 0.55,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#6b973a",
      chapters: [
        {
          step: "Couvrir et réserver",
          line: "Tassé, sans bulle d’air, sous un doigt d’huile. Puis au réfrigérateur.",
        },
      ],
    },
  ],
});
