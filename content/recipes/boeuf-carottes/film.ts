import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "bœuf",
          label: "1,2 kg de bœuf à braiser",
          at: [-1.35, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
        },
        {
          food: "carotte",
          label: "1,2 kg de carottes",
          at: [0.95, 0.85],
          note: [0.08, 0.21],
          n: 3,
        },
        {
          food: "bouillon",
          label: "1 litre de bouillon",
          at: [-1.25, -0.5],
          note: [-0.2, -0.1],
          size: 1.2,
        },
        {
          food: "oignon",
          label: "2 oignons",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
          n: 2,
        },
        {
          food: "concentré de tomate",
          label: "1 c. de concentré",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Bœuf carottes",
          line: "Trois heures à peine frémissantes, et la viande se défait seule.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Saisir en trois fois",
          line: "Feu vif, sans y toucher deux minutes : elle se décolle seule.",
          sign: "une croûte bien brune",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.7,
            },
            {
              cook: 0.2,
              seconds: 0.7,
            },
            {
              add: "bœuf*15",
              seconds: 1.4,
            },
            {
              cook: 0.8,
              seconds: 2.4,
            },
            {
              cook: 1,
              stir: 1,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre les oignons",
          line: "Dans la graisse qui reste, en grattant le fond. Puis l’ail et la tomate.",
          sign: "tendres et blonds",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "oignon*46",
              seconds: 1.3,
            },
            {
              cook: 0.5,
              stir: 1.4,
              seconds: 2.8,
            },
            {
              add: ["ail*10", "concentré de tomate*4"],
              seconds: 1.1,
            },
            {
              cook: 0.66,
              stir: 1.2,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#a4663a",
      holds: [
        {
          add: "bœuf*15",
          done: 0.95,
        },
        {
          add: "oignon*18",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Singer et mouiller",
          line: "Deux minutes avec la farine, puis le bouillon chaud, presque à hauteur.",
          do: [
            {
              add: "farine",
              seconds: 1.3,
            },
            {
              cook: 0.95,
              stir: 1.6,
              seconds: 2.8,
            },
            {
              pour: "bouillon",
              level: 0.3,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#a4663a",
      chunky: true,
      holds: [
        {
          pour: "bouillon",
          level: 0.44,
        },
        {
          add: "bœuf*18",
          done: 0.95,
        },
      ],
      chapters: [
        {
          step: "Laisser frémir",
          line: "Une heure à couvert, au plus doux : la surface tremble à peine.",
          do: [
            {
              add: "thym*3",
              seconds: 0.9,
            },
            {
              cook: 0.95,
              seconds: 4,
            },
          ],
        },
        {
          step: "Ajouter les carottes",
          line: "Enfoncées dans la sauce, pour une heure et demie de plus.",
          sign: "la viande cède à la fourchette",
          do: [
            {
              add: "tronçons de carotte*18",
              seconds: 1.4,
            },
            {
              cook: 1,
              stir: 1,
              seconds: 4.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#94562e",
      chunky: true,
      holds: [
        {
          pour: "bouillon",
          level: 0.46,
        },
        {
          add: "bœuf*15",
          done: 1,
        },
        {
          add: "tronçons de carotte*14",
          done: 0.9,
        },
      ],
      chapters: [
        {
          step: "Réduire la sauce",
          line: "À découvert, dix minutes, jusqu’à ce qu’elle nappe la cuillère.",
          sign: "elle nappe la cuillère",
          do: [
            {
              cook: 1,
              reduce: 0.82,
              stir: 1,
              seconds: 4.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#8a4e2a",
      chapters: [
        {
          title: "À table",
          line: "Du persil, et une purée pour la sauce.",
          seconds: 7.6,
          do: [
            {
              pour: "bouillon",
              level: 0.4,
              seconds: 2.5,
            },
            {
              add: "bœuf*9",
              seconds: 1.1,
            },
            {
              add: "tronçons de carotte*11",
              seconds: 1.1,
            },
            {
              add: "persil*12",
            },
          ],
        },
      ],
    },
  ],
});
