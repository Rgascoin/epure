import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "tomate",
          label: "1,2 kg de tomates",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          n: 3,
          tall: [-0.08, 0.205],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [0.75, 0.85],
          note: [0.03, 0.2],
          tall: [0.03, 0.3],
        },
        {
          food: "basilic",
          label: "20 g de basilic",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "4 c. à soupe d’huile",
          at: [-1.3, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "ail",
          label: "2 gousses d’ail",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Soupe à la tomate",
          line: "Des tomates compotées, un peu d’eau, et rien pour masquer.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre l’oignon",
          line: "Dix minutes, feu moyen-doux, une pincée de sel.",
          sign: "tendre, sans couleur",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.6,
            },
            {
              add: "oignon*40",
              seconds: 1.3,
            },
            {
              cook: 0.4,
              stir: 1.8,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Ajouter l’ail",
          line: "Juste le temps qu’il sente bon : brun, il serait amer.",
          do: [
            {
              add: "ail*14",
              seconds: 1,
            },
            {
              cook: 0.45,
              stir: 1.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#cc3f24",
      holds: [
        {
          add: "oignon*18",
          done: 0.5,
        },
      ],
      chapters: [
        {
          step: "Faire compoter les tomates",
          line: "Dix minutes à découvert, avec les tiges de basilic.",
          sign: "une compote épaisse",
          do: [
            {
              add: "tomate*20",
              seconds: 1.6,
            },
            {
              pour: "tomates concassées",
              level: 0.24,
              seconds: 2,
            },
            {
              cook: 0.9,
              stir: 2,
              seconds: 4,
            },
          ],
        },
        {
          step: "Mouiller et frémir",
          line: "L’eau, puis vingt minutes, couvercle entrouvert.",
          sign: "la surface bouge à peine",
          do: [
            {
              pour: "eau",
              level: 0.42,
              seconds: 2,
            },
            {
              cook: 1,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      colour: "#c93c22",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.42,
        },
        {
          add: "tomate*8",
          done: 1,
        },
      ],
      chapters: [
        {
          step: "Mixer",
          line: "Hors du feu, la tête du mixeur bien au fond.",
          sign: "lisse, un peu brillante",
          do: [
            {
              blend: "#d24a28",
              stir: 5,
              seconds: 5,
              cook: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#d6502c",
      chapters: [
        {
          step: "Passer au tamis",
          line: "Les peaux et les pépins restent derrière.",
          do: [
            {
              pour: "tomates concassées",
              level: 0.34,
              seconds: 3,
            },
            {
              stir: 2,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#d6502c",
      chapters: [
        {
          step: "Servir",
          line: "Le basilic déchiré au dernier moment, un filet d’huile.",
          do: [
            {
              pour: "tomates concassées",
              level: 0.66,
              seconds: 2.8,
            },
            {
              pour: "huile",
              level: 0.7,
              seconds: 2,
              swirl: true,
            },
            {
              add: "basilic*7",
              seconds: 1.1,
            },
          ],
          seconds: 8.4,
        },
      ],
    },
  ],
});
