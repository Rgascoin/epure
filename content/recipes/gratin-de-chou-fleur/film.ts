import { defineFilm } from "@/lib/film/script";

const contents = { under: ["chou-fleur*48"], cover: "gratin", colour: "#fae8b6" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "plat",
      items: [
        {
          food: "chou-fleur",
          label: "1 gros chou-fleur",
          at: [-1.7, 0.7],
          size: 1.3,
          note: [-0.02, 0.25],
        },
        {
          food: "comté",
          label: "100 g de comté",
          at: [0.35, 0.95],
          note: [0, 0.2],
        },
        {
          food: "farine",
          label: "40 g de farine",
          at: [2.1, 0.85],
          note: [0.04, 0.22],
        },
        {
          food: "lait",
          label: "50 cl de lait",
          at: [-3, -0.9],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "beurre",
          label: "50 g de beurre",
          at: [2.6, -0.3],
          note: [0.08, -0.15],
          tall: [0, -0.31],
        },
      ],
      chapters: [
        {
          title: "Gratin de chou-fleur",
          line: "Tout se joue avant le four : des bouquets bien secs.",
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "eau",
          level: 0.66,
        },
      ],
      chapters: [
        {
          step: "Blanchir les bouquets",
          line: "Eau bouillante bien salée. Cinq à six minutes, pas plus.",
          sign: "la tige résiste encore un peu",
          do: [
            {
              add: "chou-fleur*17",
              seconds: 1.5,
            },
            {
              cook: 0.66,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.06,
        },
      ],
      chapters: [
        {
          step: "Cuire le roux",
          line: "Beurre et farine, deux minutes au fouet, sans couleur.",
          do: [
            {
              add: "farine",
              seconds: 1.3,
            },
            {
              blend: "#f3dc9c",
              cook: 0.5,
              stir: 2,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.08,
        },
      ],
      chapters: [
        {
          step: "Monter la béchamel",
          line: "Le lait froid d’un coup, au fouet, puis cinq minutes à feu doux.",
          sign: "elle nappe la cuillère",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 2.6,
              blend: "#fbf1d6",
            },
            {
              cook: 0.62,
              stir: 2.4,
              seconds: 4.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#fbf1d6",
      holds: [
        {
          pour: "crème",
          level: 0.42,
        },
      ],
      chapters: [
        {
          step: "Assaisonner la sauce",
          line: "Hors du feu : comté, sel, poivre, muscade.",
          do: [
            {
              add: "comté*50",
              seconds: 1.4,
            },
            {
              blend: "#fae8b6",
              stir: 1.8,
              seconds: 2.8,
            },
            {
              sprinkle: "poivre",
              seconds: 1.4,
            },
          ],
        },
      ],
    },
    {
      set: "plat",
      prepare: ["beurre"],
      contents: contents,
      chapters: [
        {
          step: "Monter le gratin",
          line: "Les bouquets tête en haut, la sauce entre eux, le reste de comté.",
        },
      ],
    },
    {
      set: "four",
      contents: contents,
      chapters: [
        {
          step: "Gratiner",
          line: "Vingt-cinq minutes à 200 °C, à mi-hauteur.",
          sign: "doré, brun par endroits",
        },
      ],
    },
    {
      set: "service",
      contents: contents,
      chapters: [
        {
          step: "Laisser reposer",
          line: "Cinq minutes : la sauce se tient à la cuillère.",
        },
        {
          title: "À table",
          line: "Seul avec une salade, ou à côté d’un rôti.",
        },
      ],
    },
  ],
});
