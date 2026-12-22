import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "chou-fleur",
          label: "900 g de chou-fleur",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "dés de pomme de terre",
          label: "1 pomme de terre",
          at: [0.35, 0.85],
          note: [0, 0.23],
          tall: [0, 0.3],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "crème",
          label: "10 cl de crème",
          at: [-1.1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "noisettes",
          label: "30 g de noisettes",
          at: [0.4, -0.5],
          note: [0.03, -0.2],
        },
        {
          food: "beurre",
          at: [1.6, -0.5],
        },
      ],
      chapters: [
        {
          title: "Velouté de chou-fleur",
          line: "Un chou-fleur deux fois : fondu dedans, rôti dessus.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer l’oignon",
          line: "Dans le beurre, à couvert, huit minutes.",
          sign: "fondant, sans une trace de doré",
          do: [
            {
              add: "beurre*5",
              seconds: 0.9,
            },
            {
              cook: 0.2,
              seconds: 0.9,
            },
            {
              add: "oignon*38",
              seconds: 1.2,
            },
            {
              cook: 0.4,
              stir: 1.6,
              seconds: 3,
            },
          ],
        },
        {
          step: "Ajouter les légumes",
          line: "Chou-fleur, pomme de terre, sel. L’eau juste à hauteur.",
          do: [
            {
              add: ["chou-fleur*15", "dés de pomme de terre*9"],
              seconds: 1.6,
            },
            {
              pour: "eau de cuisson",
              level: 0.36,
              seconds: 2.2,
            },
            {
              stir: 1,
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Cuire juste à point",
          line: "Vingt minutes à petit frémissement.",
          sign: "la tige ne résiste plus",
          do: [
            {
              cook: 0.7,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Griller les noisettes",
          line: "À sec, cinq minutes, en secouant.",
          sign: "la peau se fendille",
          do: [
            {
              add: "noisettes*42",
              seconds: 1.4,
            },
            {
              cook: 0.8,
              stir: 2,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      colour: "#f3e8c4",
      holds: [
        {
          pour: "crème",
          level: 0.42,
        },
        {
          add: "chou-fleur*10",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Mixer longtemps",
          line: "Trois minutes au blender, cinq au mixeur plongeant.",
          sign: "sans un grain sous la langue",
          do: [
            {
              blend: "#f6ecca",
              stir: 5,
              seconds: 5,
              cook: 0.4,
            },
          ],
        },
        {
          step: "Assaisonner et ajuster",
          line: "La crème, la muscade, le poivre blanc. Plus de gros bouillon.",
          do: [
            {
              pour: "crème",
              level: 0.46,
              seconds: 1.9,
            },
            {
              blend: "#f9f0d4",
              stir: 2,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#f9f0d4",
      chapters: [
        {
          step: "Servir bien chaud",
          line: "Les bouquets rôtis au centre, les noisettes, un filet d’huile.",
          do: [
            {
              pour: "crème",
              level: 0.62,
              seconds: 2.6,
            },
            {
              add: "chou-fleur rôti*5",
              seconds: 1.2,
            },
            {
              add: "noisettes*12",
              seconds: 1,
            },
            {
              pour: "huile",
              level: 0.65,
              seconds: 1.8,
              swirl: true,
            },
          ],
          seconds: 8.8,
        },
      ],
    },
  ],
});
