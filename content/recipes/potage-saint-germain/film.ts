import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pois cassés",
          label: "250 g de pois cassés",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1,
          tall: [-0.08, 0.205],
        },
        {
          food: "lardons",
          label: "120 g de lard fumé",
          at: [0.1, 0.85],
          note: [0, 0.22],
          tall: [0, 0.3],
        },
        {
          food: "pain",
          label: "2 tranches de pain",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "carotte",
          label: "1 carotte",
          at: [-1.1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [0.6, -0.5],
          note: [0.03, -0.2],
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Potage Saint-Germain",
          line: "Des pois cassés, une heure de feu doux, et des croûtons.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e0e8df",
      chapters: [
        {
          step: "Rincer les pois",
          line: "À l’eau froide, à la main. Pas de trempage.",
          sign: "l’eau coule claire",
          do: [
            {
              add: "pois cassés*170",
              seconds: 1.6,
            },
            {
              pour: "eau",
              level: 0.3,
              seconds: 2.2,
            },
            {
              stir: 1.6,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer",
          line: "Oignon, carotte et lard dans le beurre, cinq minutes.",
          sign: "l’oignon devient translucide",
          do: [
            {
              add: "beurre*5",
              seconds: 0.9,
            },
            {
              add: ["oignon*30", "carotte*12", "lardons*12"],
              seconds: 1.4,
            },
            {
              cook: 0.5,
              stir: 1.8,
              seconds: 3.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          add: "oignon*12",
          done: 0.5,
        },
        {
          add: "carotte*9",
          done: 0.5,
        },
      ],
      chapters: [
        {
          step: "Lancer à l’eau froide",
          line: "Les pois, le thym, l’eau. Pas de sel pour l’instant.",
          do: [
            {
              add: ["pois cassés*170", "thym*3"],
              seconds: 1.7,
            },
            {
              pour: "eau",
              level: 0.5,
              seconds: 2.4,
            },
            {
              cook: 0.4,
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Laisser frémir",
          line: "Une petite heure, en raclant le fond toutes les dix minutes.",
          sign: "les pois s’écrasent tout seuls",
          do: [
            {
              blend: "#a3a25e",
              cook: 0.7,
              stir: 1.6,
              seconds: 4.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer les croûtons",
          line: "Au beurre, en les retournant souvent.",
          sign: "blonds, ils sonnent sec",
          do: [
            {
              add: "beurre*4",
              seconds: 0.8,
            },
            {
              cook: 0.2,
              seconds: 0.8,
            },
            {
              add: "pain*24",
              seconds: 1.3,
            },
            {
              cook: 1,
              stir: 2,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      colour: "#9f9f58",
      holds: [
        {
          pour: "crème",
          level: 0.44,
        },
        {
          add: "carotte*6",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Mixer",
          line: "Sans le thym ni le lard, deux minutes.",
          sign: "lisse et brillant",
          do: [
            {
              blend: "#a1a15a",
              stir: 5,
              seconds: 5,
              cook: 0.4,
            },
          ],
        },
        {
          step: "Ajuster et saler",
          line: "De l’eau chaude s’il est épais. Le sel, seulement maintenant.",
          do: [
            {
              sprinkle: "sel",
              seconds: 1.2,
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
      set: "assiette",
      colour: "#a1a15a",
      chapters: [
        {
          step: "Servir",
          line: "Le lard en petits dés, et les croûtons à table seulement.",
          do: [
            {
              pour: "crème",
              level: 0.64,
              seconds: 2.6,
            },
            {
              add: "lardons*9",
              seconds: 1,
              done: 0.9,
            },
            {
              add: "croûtons*12",
              seconds: 1,
            },
          ],
          seconds: 7.8,
        },
      ],
    },
  ],
});
