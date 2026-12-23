import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chocolat",
          label: "300 g de chocolat noir",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.35,
          tall: [-0.08, 0.205],
        },
        {
          food: "amandes",
          label: "30 g d’amandes",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "noisettes",
          label: "30 g de noisettes",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "fruits secs",
          label: "60 g de raisins et d’abricots",
          at: [-0.2, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "zeste",
          label: "30 g d’orange confite",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Mendiants au chocolat",
          line: "Un chocolat qui casse net, et des fruits posés à temps.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "amandes*40",
        cols: 8,
        on: "plaque",
        loose: true,
      },
      chapters: [
        {
          act: "deposer",
          step: "Griller les fruits secs",
          line: "Huit à dix minutes à 160 °C, puis bien refroidis.",
        },
      ],
    },
    {
      set: "bain-marie",
      tool: "spatule",
      chapters: [
        {
          step: "Fondre deux tiers",
          line: "Au-dessus d’une eau à peine frémissante, sans la toucher.",
          sign: "50 °C, tout lisse",
          do: [
            {
              add: "chocolat*26",
              seconds: 1.1,
            },
            {
              blend: "#46261a",
              stir: 3,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Ajouter le dernier tiers",
          line: "Haché fin, hors du feu, en remuant sans arrêt.",
          sign: "31 à 32 °C",
          do: [
            {
              add: "chocolat*14",
              seconds: 1,
            },
            {
              blend: "#40221a",
              stir: 4,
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
          step: "Tester le chocolat",
          line: "Une goutte au bout du couteau, cinq minutes au frais.",
          sign: "sec, brillant, sans traces",
          do: [
            {
              pour: "chocolat fondu",
              level: 0.06,
              seconds: 1.8,
            },
            {
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "mendiants*15",
        cols: 5,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Garnir aussitôt",
          line: "Des disques de 4 cm, et les fruits tout de suite, à peine appuyés.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "mendiants*15",
        cols: 5,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "patienter",
          step: "Laisser cristalliser",
          line: "Une heure dans une pièce fraîche. Jamais au réfrigérateur.",
          sign: "ils se décollent tout seuls",
        },
      ],
    },
  ],
});
