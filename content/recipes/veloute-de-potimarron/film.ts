import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "potimarron",
          label: "1,2 kg de potimarron",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [0.35, 0.85],
          note: [0.02, 0.2],
          tall: [0.02, 0.3],
        },
        {
          food: "graines de courge",
          label: "30 g de graines de courge",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          size: 0.9,
          tall: [0.08, 0.205],
        },
        {
          food: "bouillon",
          label: "90 cl de bouillon",
          at: [-1.25, -0.5],
          note: [-0.2, -0.1],
          size: 1.2,
        },
        {
          food: "crème",
          label: "15 cl de crème",
          at: [1.3, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "beurre",
          at: [0.1, -0.5],
        },
      ],
      chapters: [
        {
          title: "Velouté de potimarron",
          line: "On garde la peau : elle fond, et elle fait la couleur.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer l’oignon",
          line: "Dans le beurre, cinq minutes, une pincée de sel.",
          sign: "translucide, sans couleur",
          do: [
            {
              add: "beurre*6",
              seconds: 0.9,
            },
            {
              cook: 0.25,
              seconds: 1,
            },
            {
              add: "oignon*38",
              seconds: 1.3,
            },
            {
              cook: 0.5,
              stir: 1.8,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Cuire le potimarron",
          line: "Enrobé de beurre, puis le bouillon, tout juste à hauteur.",
          sign: "la pointe traverse la peau",
          do: [
            {
              add: "potimarron*36",
              seconds: 1.6,
            },
            {
              cook: 0.4,
              stir: 1.4,
              seconds: 1.8,
            },
            {
              pour: "bouillon",
              level: 0.38,
              seconds: 2.2,
            },
            {
              cook: 0.72,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      colour: "#e2902c",
      holds: [
        {
          pour: "bouillon",
          level: 0.44,
        },
        {
          add: "potimarron*30",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Mixer longuement",
          line: "Avec la crème et la muscade, deux minutes au moins.",
          sign: "plus un éclat de peau",
          do: [
            {
              pour: "crème",
              level: 0.48,
              seconds: 1.8,
            },
            {
              blend: "#e8952e",
              stir: 5,
              seconds: 5,
              cook: 0.4,
            },
          ],
        },
        {
          step: "Rectifier la texture",
          line: "Trop épais, un peu d’eau chaude. Trop liquide, il réduit à découvert.",
          sign: "il nappe la cuillère",
          do: [
            {
              sprinkle: "poivre",
              seconds: 1.4,
            },
            {
              stir: 2,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les graines",
          line: "À sec, trois à quatre minutes, en secouant la poêle.",
          sign: "elles gonflent et crépitent",
          do: [
            {
              add: "graines de courge*90",
              seconds: 1.4,
            },
            {
              cook: 0.7,
              stir: 2,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#e8952e",
      chapters: [
        {
          step: "Servir bien chaud",
          line: "Un filet de crème, les graines, un tour de poivre.",
          do: [
            {
              pour: "bouillon",
              level: 0.66,
              seconds: 2.6,
            },
            {
              pour: "crème",
              level: 0.7,
              seconds: 2.4,
              swirl: true,
            },
            {
              add: "graines de courge*20",
              seconds: 1,
            },
          ],
          seconds: 8.4,
        },
      ],
    },
  ],
});
