import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "600 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "mozzarella",
          label: "500 g de mozzarella",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          size: 1.1,
          tall: [0.08, 0.3],
        },
        {
          food: "tomates concassées",
          label: "400 g de tomates pelées",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "levure de boulanger",
          label: "3 g de levure",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "basilic",
          label: "16 feuilles de basilic",
          at: [0.6, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "huile",
          label: "De l’huile d’olive",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Pizza margherita maison",
          line: "Une nuit de froid pour la pâte, huit minutes de feu.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Délayer la levure",
          line: "Dans l’eau, puis la moitié de la farine.",
          do: [
            {
              pour: "eau",
              level: 0.2,
              seconds: 1.2,
            },
            {
              add: "levure de boulanger*8",
              seconds: 0.7,
            },
            {
              add: "farine*30",
              seconds: 1,
            },
            {
              blend: "#f2e6c8",
              stir: 3,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f4e9cd",
      chapters: [
        {
          act: "petrir",
          step: "Pétrir la pâte",
          line: "Le sel, le reste de la farine, et dix minutes à la main.",
          sign: "lisse, à peine collante",
        },
        {
          act: "gonfler",
          step: "Laisser pointer",
          line: "Deux heures à température ambiante.",
          sign: "quelques bulles, un tiers de plus",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "fournée",
        batch: {
          what: "pâtons*4",
          cols: 2,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Bouler et réfrigérer",
          line: "Quatre pâtons, une nuit au frais. Ils en sortent bien plus souples.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "mozzarella*24",
        cols: 6,
        on: "planche",
        loose: true,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Préparer la garniture",
          line: "La mozzarella déchirée et égouttée, les tomates écrasées à la main.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f4e9cd",
      shape: "rond",
      wide: 1.35,
      chapters: [
        {
          act: "abaisser",
          step: "Étaler le pâton",
          line: "Du bout des doigts, depuis le centre, sans toucher au bord.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        kind: "pizza",
        fill: "#d8402a",
        baked: "#b8331f",
        crust: "#d9a257",
        heart: "#f6e6bd",
      },
      chapters: [
        {
          act: "tartiner",
          step: "Garnir la pizza",
          line: "Les tomates en spirale, le bord laissé nu, puis la mozzarella.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          kind: "pizza",
          fill: "#d8402a",
          baked: "#b8331f",
          crust: "#d9a257",
          heart: "#f6e6bd",
          pieces: "mozzarella*13",
          pattern: "vrac",
        },
      },
      chapters: [
        {
          step: "Cuire la pizza",
          line: "Sur la pierre brûlante, sept à neuf minutes, au plus chaud.",
          sign: "le bord gonfle et se tache de brun",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          kind: "pizza",
          fill: "#d8402a",
          baked: "#b8331f",
          crust: "#d9a257",
          heart: "#f6e6bd",
          pieces: "mozzarella*13",
          herbs: "basilic*7",
          pattern: "vrac",
        },
      },
      chapters: [
        {
          step: "Finir et recommencer",
          line: "Du basilic, un filet d’huile, et la suivante attend déjà.",
        },
      ],
    },
  ],
});
