import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "saumon",
          label: "300 g de saumon frais",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "saumon fumé",
          label: "150 g de saumon fumé",
          at: [0.4, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "crème",
          label: "120 g de crème épaisse",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "échalote",
          label: "1 échalote",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "ciboulette",
          label: "½ botte de ciboulette",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Rillettes de saumon",
          line: "Deux saumons, de la crème, du citron, et du froid.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "eau",
          level: 0.45,
        },
      ],
      chapters: [
        {
          step: "Pocher doucement",
          line: "Huit minutes dans une eau qui frémit, avec laurier et poivre.",
          sign: "opaque jusqu’au centre",
          do: [
            {
              add: "pavés de saumon*2",
              seconds: 1.2,
            },
            {
              add: "graines d’épices*12",
              seconds: 0.7,
            },
            {
              cook: 0.35,
              seconds: 3,
            },
          ],
        },
        {
          step: "Laisser refroidir",
          line: "Égoutté, vingt minutes sur une assiette, puis au frais.",
          do: [
            {
              off: true,
              seconds: 1.6,
            },
            {
              seconds: 2,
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
          step: "Préparer l’assaisonnement",
          line: "Crème, zeste et jus de citron, échalote, câpres et herbes.",
          do: [
            {
              pour: "crème",
              level: 0.16,
              seconds: 1.2,
            },
            {
              add: ["échalote*16", "câpres*16"],
              seconds: 0.9,
            },
            {
              add: "ciboulette*30",
              seconds: 0.8,
            },
            {
              stir: 2,
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Écraser à la fourchette",
          line: "Le saumon poché émietté, et les dés de saumon fumé.",
          sign: "des morceaux, pas une pâte",
          do: [
            {
              add: "saumon émietté*46",
              seconds: 1.3,
            },
            {
              add: "dés de saumon*26",
              seconds: 1,
            },
            {
              stir: 2.4,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "bocal",
      colour: "#f3b296",
      chapters: [
        {
          step: "Tasser et raffermir",
          line: "En terrine ou en bocal, deux heures au réfrigérateur.",
        },
      ],
    },
    {
      set: "assiette",
      cold: true,
      chapters: [
        {
          title: "À table",
          line: "Sur du pain grillé, avec un tour de poivre.",
          seconds: 7.6,
          do: [
            {
              add: "tranches de pain*2",
              seconds: 1,
            },
            {
              add: "saumon émietté*24",
              seconds: 1.1,
            },
            {
              add: "aneth*8",
              seconds: 0.8,
            },
            {
              seconds: 1.8,
            },
          ],
        },
      ],
    },
  ],
});
