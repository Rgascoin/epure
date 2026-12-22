import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "céleri-rave",
          label: "1 kg de céleri-rave",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "dés de pomme de terre",
          label: "1 pomme de terre",
          at: [0.5, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "50 g de beurre",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "40 cl de lait",
          at: [-1.4, -1],
          note: [-0.24, -0.12],
          tall: [0.14, -0.26],
        },
        {
          food: "muscade",
          at: [0.8, -0.5],
        },
      ],
      chapters: [
        {
          title: "Purée de céleri",
          line: "Cuit dans le lait, séché, puis mixé. La pomme de terre reste à part.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Couper en cubes",
          line: "Réguliers, et tout de suite dans le lait : à l’air, il brunit.",
          do: [
            {
              pour: "lait",
              level: 0.42,
              seconds: 2.2,
            },
            {
              add: ["céleri-rave*24", "dés de pomme de terre*7"],
              seconds: 1.8,
            },
          ],
        },
        {
          step: "Cuire au lait",
          line: "Vingt-cinq minutes à petits frémissements, à demi couvert.",
          sign: "un cube s’écrase contre la paroi",
          do: [
            {
              cook: 0.6,
              stir: 1,
              seconds: 4.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Égoutter et sécher",
          line: "Deux à trois minutes à sec, à feu doux.",
          sign: "les cubes deviennent mats",
          do: [
            {
              add: "céleri-rave*28",
              seconds: 1.4,
              done: 0.7,
            },
            {
              cook: 0.72,
              stir: 1.8,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "mixeur",
      colour: "#f1e4c0",
      chapters: [
        {
          step: "Mixer avec le beurre",
          line: "Encore chaud, deux minutes. Le jus de cuisson seulement à la fin.",
          sign: "lisse et brillant",
          do: [
            {
              add: "céleri-rave*24",
              seconds: 1.3,
            },
            {
              add: "beurre*6",
              seconds: 0.8,
            },
            {
              blend: "#f3e6c0",
              stir: 5,
              seconds: 4.4,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f3e6c0",
      holds: [
        {
          pour: "crème",
          level: 0.24,
        },
      ],
      chapters: [
        {
          step: "Ajouter la pomme de terre",
          line: "Écrasée à part, puis mêlée à la spatule. Jamais au mixeur.",
          do: [
            {
              add: "dés de pomme de terre*10",
              seconds: 1.2,
            },
            {
              blend: "#f4e6b8",
              stir: 2,
              seconds: 3,
              firm: 0.6,
            },
          ],
        },
        {
          step: "Assaisonner",
          line: "Muscade, poivre blanc, du sel s’il en manque.",
          sign: "elle tient sur la cuillère",
          do: [
            {
              sprinkle: "poivre",
              seconds: 1.3,
            },
            {
              stir: 2,
              firm: 0.65,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f4e6b8",
      holds: [
        {
          pour: "crème",
          level: 0.34,
        },
      ],
      chapters: [
        {
          title: "À table",
          line: "Avec un rôti, un gibier ou des noix de saint-jacques.",
          seconds: 5.4,
          do: [
            {
              stir: 1.2,
              firm: 0.7,
              seconds: 1.8,
            },
            {
              add: "beurre*3",
              seconds: 1,
            },
          ],
        },
      ],
    },
  ],
});
