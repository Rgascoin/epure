import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "carotte",
          label: "250 g de carottes",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "panais",
          label: "150 g de panais",
          at: [0.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "brocoli",
          label: "250 g de brocoli",
          at: [2.3, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "poireau",
          label: "150 g de poireau",
          at: [-1.2, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "15 g de beurre",
          at: [0.5, -0.5],
          note: [0.04, -0.2],
        },
        {
          food: "persil",
          label: "du persil",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Poêlée de légumes",
          line: "Une seule poêle, et chaque légume à son tour.",
        },
      ],
    },
    {
      set: "planche",
      food: "carotte",
      chapters: [
        {
          step: "Tailler à taille égale",
          line: "Cinq millimètres pour les racines, en tas séparés, dans l’ordre de cuisson.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer les racines",
          line: "Feu vif, une seule couche, trois minutes sans remuer.",
          sign: "le dessous bien doré",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: ["carotte*20", "panais*14"],
              seconds: 1.5,
            },
            {
              cook: 0.8,
              seconds: 3,
            },
          ],
        },
        {
          step: "Étuver à couvert",
          line: "Un peu d’eau qui grésille, un couvercle, cinq minutes.",
          sign: "une petite résistance encore",
          do: [
            {
              pour: "eau",
              level: 0.34,
              seconds: 1.7,
            },
            {
              cook: 0.85,
              reduce: 0.2,
              seconds: 3,
            },
          ],
        },
        {
          step: "Ajouter le brocoli",
          line: "Le reste de l’eau, et trois minutes à couvert.",
          sign: "vert vif, pas kaki",
          do: [
            {
              add: "brocoli*10",
              seconds: 1.2,
            },
            {
              pour: "eau",
              level: 0.3,
              seconds: 1.5,
            },
            {
              cook: 0.88,
              reduce: 0.3,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Finir à découvert",
          line: "Feu vif, trois minutes : l’eau s’en va.",
          sign: "la poêle chante de nouveau",
          do: [
            {
              cook: 0.92,
              reduce: 0.02,
              stir: 2,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          add: "carotte*18",
          done: 0.92,
        },
        {
          add: "panais*12",
          done: 0.92,
        },
        {
          add: "brocoli*9",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Ajouter le poireau",
          line: "Deux à trois minutes, juste pour l’assouplir.",
          sign: "il reste vert",
          do: [
            {
              add: "poireau*20",
              seconds: 1.3,
            },
            {
              cook: 0.94,
              stir: 2,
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
          step: "Assaisonner et servir",
          line: "Beurre, ail et persil hors du feu, puis la fleur de sel.",
          do: [
            {
              add: ["carotte*15", "panais*10", "brocoli*7"],
              seconds: 1.6,
              done: 0.9,
            },
            {
              add: "poireau*10",
              seconds: 0.9,
              done: 0.6,
            },
            {
              add: ["persil*12", "ail*5"],
              seconds: 0.9,
            },
          ],
          seconds: 7,
        },
      ],
    },
  ],
});
