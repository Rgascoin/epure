import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "œuf",
          label: "3 œufs",
          at: [-0.9, 0.85],
          note: [-0.08, 0.21],
          n: 3,
        },
        {
          food: "beurre",
          label: "15 g de beurre",
          at: [1, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "sel",
          label: "1 pincée de sel",
          at: [-0.2, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "poivre",
          label: "1 tour de poivre",
          at: [1.3, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Omelette baveuse",
          line: "Trois œufs, du beurre, et moins de deux minutes.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Battre sans faire mousser",
          line: "Trente secondes à la fourchette, juste assez pour les mêler.",
          sign: "encore un peu marbré",
          do: [
            {
              add: "œuf*3",
              seconds: 1,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              blend: "#f3c14a",
              stir: 3,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire mousser le beurre",
          line: "Sur feu moyen. Il fond, il chante, puis il mousse.",
          sign: "la mousse commence à retomber",
          do: [
            {
              add: "beurre*6",
              seconds: 0.9,
            },
            {
              cook: 0.2,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Remuer en secouant",
          line: "De petits cercles, pendant que l’autre main secoue la poêle.",
          sign: "des grains crémeux",
          do: [
            {
              pour: "œufs battus",
              level: 0.14,
              seconds: 1.2,
            },
            {
              cook: 0.3,
              stir: 6,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Lisser et arrêter",
          line: "On lisse, et on laisse prendre 10 à 20 secondes.",
          sign: "le dessous glisse d’un bloc",
          do: [
            {
              cook: 0.4,
              stir: 1,
              seconds: 3,
            },
            {
              seconds: 1.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Plier et rouler",
          line: "Un tiers rabattu vers le centre, puis on roule jusqu’au bord.",
          do: [
            {
              add: "omelette roulée*1",
              seconds: 1.2,
            },
            {
              cook: 0.15,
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
          step: "Servir tout de suite",
          line: "Un tour de poivre. Le cœur continue de prendre dans l’assiette.",
          do: [
            {
              add: "omelette roulée*1",
              seconds: 1.1,
            },
            {
              sprinkle: "poivre",
              seconds: 0.9,
            },
            {
              add: "ciboulette*12",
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
