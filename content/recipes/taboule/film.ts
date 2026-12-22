import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "persil",
          label: "250 g de persil plat",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.5,
          tall: [-0.08, 0.205],
        },
        {
          food: "tomate",
          label: "300 g de tomates",
          at: [0.5, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "menthe",
          label: "20 g de menthe",
          at: [2.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "6 cl d’huile d’olive",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "boulgour",
          label: "40 g de boulgour",
          at: [-0.1, -0.5],
          note: [0, -0.21],
          size: 0.8,
        },
        {
          food: "citron",
          label: "8 cl de citron",
          at: [1, -0.5],
          note: [0.2, -0.1],
          n: 2,
        },
        {
          food: "oignon nouveau",
          at: [2.2, -0.5],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Taboulé libanais",
          line: "Une salade de persil, avec un peu de boulgour. Pas l’inverse.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Faire gonfler le boulgour",
          line: "Rincé, puis un quart d’heure dans le jus de citron.",
          sign: "tendre, encore un peu ferme",
          do: [
            {
              add: "boulgour*170",
              seconds: 1.5,
            },
            {
              pour: "vinaigre",
              level: 0.06,
              seconds: 1.7,
            },
            {
              stir: 1.2,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "planche",
      food: "persil",
      chop: true,
      chapters: [
        {
          step: "Ciseler le persil",
          line: "En petite botte serrée, très fin, sans jamais le hacher.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [
        {
          add: "boulgour*150",
        },
      ],
      chapters: [
        {
          step: "Couper tomates et oignons",
          line: "Les dés et leur jus sur le boulgour, sans mélanger.",
          do: [
            {
              add: ["dés de tomate*34", "oignon nouveau*22"],
              seconds: 1.6,
            },
            {
              seconds: 1,
            },
          ],
        },
        {
          step: "Ciseler la menthe",
          line: "En dernier : coupée, elle noircit plus vite que le persil.",
          do: [
            {
              add: "menthe*20",
              seconds: 1.1,
            },
            {
              seconds: 0.8,
            },
          ],
        },
        {
          step: "Assaisonner et mélanger",
          line: "Le persil, le sel, l’huile. On soulève, sans tasser.",
          sign: "le citron se sent franchement",
          do: [
            {
              add: "persil*90",
              seconds: 1.7,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              stir: 2.6,
              seconds: 3,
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
          step: "Servir sans attendre",
          line: "Avec des feuilles de romaine, en guise de cuillères.",
          do: [
            {
              add: "salade*7",
              seconds: 0.9,
            },
            {
              add: ["persil*70", "dés de tomate*24", "boulgour*60", "oignon nouveau*12", "menthe*8"],
              seconds: 2,
            },
          ],
          seconds: 7.4,
        },
      ],
    },
  ],
});
