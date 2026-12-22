import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "agneau",
          label: "800 g d’agneau",
          at: [-2, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "semoule",
          label: "500 g de semoule",
          at: [-0.1, 0.85],
          note: [0, 0.22],
          size: 1.15,
          tall: [0, 0.3],
        },
        {
          food: "carotte",
          label: "4 carottes",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "cuisses de poulet",
          label: "6 hauts de cuisse",
          at: [-1.5, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "navet",
          label: "4 navets",
          at: [-0.2, -0.5],
          note: [-0.02, -0.21],
        },
        {
          food: "pois chiches",
          label: "250 g de pois chiches",
          at: [1.1, -0.5],
          note: [0.08, -0.17],
        },
        {
          food: "épices",
          at: [2.2, -0.5],
        },
      ],
      chapters: [
        {
          title: "Couscous",
          line: "Un bouillon d’épices, des légumes, une semoule à la vapeur.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Dorer l’agneau",
          line: "Huit minutes sur toutes les faces, puis les oignons.",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.3,
            },
            {
              add: "agneau*14",
              seconds: 1.3,
            },
            {
              cook: 0.9,
              stir: 1,
              seconds: 2.6,
            },
            {
              add: "oignon*24",
              seconds: 1,
            },
            {
              stir: 1.4,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#cf8a42",
      holds: [
        {
          pour: "bouillon",
          level: 0.1,
        },
        {
          add: "agneau*12",
          done: 0.9,
        },
        {
          add: "oignon*14",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Lancer le bouillon",
          line: "Les épices, les tomates, deux litres et demi d’eau.",
          do: [
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              pour: "bouillon",
              level: 0.6,
              seconds: 2.6,
            },
            {
              add: "tomate*6",
              seconds: 0.9,
            },
            {
              cook: 0.95,
              seconds: 2.6,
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
          step: "Huiler la semoule",
          line: "Frottée entre les paumes, puis arrosée petit à petit.",
          sign: "chaque grain est enrobé",
          do: [
            {
              add: "semoule*420",
              seconds: 1.9,
            },
            {
              stir: 2.4,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#cb8238",
      holds: [
        {
          pour: "bouillon",
          level: 0.52,
        },
        {
          add: "agneau*7",
          done: 0.95,
        },
      ],
      chapters: [
        {
          step: "Ajouter poulet et légumes",
          line: "Au bout de quarante minutes, la semoule cuit au-dessus.",
          do: [
            {
              add: "cuisses de poulet*3",
              seconds: 1,
              done: 0.35,
            },
            {
              add: ["tronçons de carotte*9", "navet*7"],
              seconds: 1.2,
            },
            {
              cook: 0.6,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Ajouter les courgettes",
          line: "Avec les pois chiches, un dernier quart d’heure.",
          sign: "74 °C au cœur du poulet",
          do: [
            {
              add: ["dés de courgette*12", "pois chiches*22"],
              seconds: 1.3,
            },
            {
              cook: 0.7,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [
        {
          add: "semoule*420",
        },
      ],
      chapters: [
        {
          step: "Beurrer la semoule",
          line: "À la fourchette, jusqu’à ce que le beurre ait fondu.",
          sign: "légère, sans une motte",
          do: [
            {
              pour: "beurre fondu",
              level: 0.05,
              seconds: 1.6,
            },
            {
              stir: 2.4,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Servir",
          line: "La semoule, puis viandes et légumes. Le bouillon à part.",
          do: [
            {
              add: "semoule*420",
              seconds: 1.7,
            },
            {
              add: ["agneau*6", "tronçons de carotte*6", "navet*4", "dés de courgette*7", "pois chiches*14"],
              seconds: 1.8,
              done: 0.85,
            },
            {
              add: "coriandre*8",
              seconds: 0.6,
            },
          ],
          seconds: 8.2,
        },
      ],
    },
  ],
});
