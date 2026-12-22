import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin blanc",
          label: "20 cl de vin blanc",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "moules",
          label: "2 kg de moules de bouchot",
          at: [-1, 0.85],
          note: [-0.08, 0.21],
          size: 1.5,
          tall: [-0.08, 0.205],
        },
        {
          food: "échalote",
          label: "3 échalotes",
          at: [1.1, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "persil",
          label: "du persil",
          at: [2.7, 0.85],
          note: [0.08, 0.21],
          size: 0.9,
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "30 g de beurre",
          at: [0.2, -0.5],
          note: [0.03, -0.2],
        },
        {
          food: "thym",
          label: "2 brins de thym",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Moules marinières",
          line: "Des moules vivantes, du vin blanc, et six minutes de feu vif.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e0e8df",
      chapters: [
        {
          step: "Trier les moules",
          line: "Une à une. On jette les cassées et celles qui restent ouvertes.",
          sign: "elles se referment",
          do: [
            {
              add: "moules*34",
              seconds: 1.9,
            },
            {
              seconds: 1.4,
            },
          ],
        },
        {
          step: "Gratter et ébarber",
          line: "Au dos du couteau, puis à grande eau, sans tremper.",
          do: [
            {
              pour: "eau",
              level: 0.24,
              seconds: 2.2,
            },
            {
              stir: 1.6,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer les échalotes",
          line: "Dans le beurre, trois minutes, sans colorer.",
          sign: "translucides",
          do: [
            {
              add: "beurre*7",
              seconds: 0.8,
            },
            {
              pour: "beurre fondu",
              level: 0.03,
              seconds: 1.2,
            },
            {
              add: "échalote*44",
              seconds: 1.2,
            },
            {
              cook: 0.4,
              stir: 1.6,
              seconds: 2.6,
            },
          ],
        },
        {
          step: "Ajouter vin et aromates",
          line: "Thym, laurier, poivre, et deux minutes de bouillon.",
          do: [
            {
              pour: "vin blanc",
              level: 0.18,
              seconds: 1.8,
            },
            {
              add: "thym*3",
              seconds: 0.6,
            },
            {
              sprinkle: "poivre",
              seconds: 0.9,
            },
            {
              cook: 0.5,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "vin blanc",
          level: 0.17,
        },
        {
          add: "échalote*20",
          done: 0.4,
        },
      ],
      chapters: [
        {
          step: "Cuire à couvert",
          line: "Feu au maximum, cinq à six minutes, en secouant le faitout.",
          sign: "elles sont toutes ouvertes",
          do: [
            {
              add: "moules ouvertes*30",
              seconds: 1.9,
            },
            {
              cook: 0.9,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#ecdca4",
      chapters: [
        {
          step: "Écarter les fermées",
          line: "À l’écumoire, dans des assiettes chaudes. Les fermées, on les jette.",
          do: [
            {
              add: "moules ouvertes*20",
              seconds: 1.8,
            },
            {
              seconds: 1,
            },
          ],
        },
        {
          step: "Finir le jus",
          line: "Le persil dans le jus, une ébullition, et on verse sans le fond.",
          do: [
            {
              pour: "bouillon",
              level: 0.24,
              seconds: 2,
            },
            {
              add: ["persil*22", "échalote*8"],
              seconds: 1,
            },
          ],
          seconds: 6.4,
        },
      ],
    },
  ],
});
