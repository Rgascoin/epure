import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "bœuf haché",
          label: "600 g de bœuf haché",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "250 g de farine",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "cheddar",
          label: "4 tranches de cheddar",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "salade",
          label: "4 feuilles de laitue",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "tomate",
          label: "1 tomate",
          at: [0, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "cornichons",
          label: "2 cornichons",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "lait",
          label: "12,5 cl de lait",
          at: [2, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Burger maison",
          line: "Le pain, la sauce, le steak. Tout est fait ici.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f6e4b6",
      chapters: [
        {
          act: "petrir",
          step: "Pétrir la pâte",
          line: "Farine, levure, lait tiède, œuf, puis le beurre.",
        },
        {
          act: "gonfler",
          step: "Laisser pousser",
          line: "Une heure et demie, sous un torchon.",
          sign: "elle double de volume",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pâtons*4",
        cols: 2,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Façonner les pains",
          line: "Quatre boules bien tendues, un peu aplaties.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "pains à cuire*4",
          cols: 2,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Cuire les pains",
          line: "Dorés à l’œuf, un peu de sésame, quinze minutes à 190 °C.",
          sign: "bien dorés, ils sonnent creux",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Préparer sauce et garniture",
          line: "Mayonnaise, ketchup, moutarde et cornichons hachés.",
          do: [
            {
              pour: "sauce cocktail",
              level: 0.14,
              seconds: 1.3,
            },
            {
              add: "cornichons*16",
              seconds: 0.9,
            },
            {
              stir: 2,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "steaks hachés*4",
        cols: 2,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Former les steaks",
          line: "À peine tassés, 1 cm plus larges que les pains.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "huile",
          level: 0.03,
        },
      ],
      chapters: [
        {
          step: "Cuire les steaks",
          line: "Quatre minutes par face, à feu moyen-vif. On n’appuie pas dessus.",
          sign: "une croûte brune",
          do: [
            {
              add: "steaks hachés*3",
              seconds: 1,
            },
            {
              cook: 0.55,
              seconds: 2.4,
            },
            {
              flip: true,
            },
            {
              cook: 0.9,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "steaks hachés*4",
        cols: 2,
        on: "planche",
        done: 1,
        top: "cheddar*1",
        topReach: 0,
        crest: 0.22,
      },
      chapters: [
        {
          act: "parsemer",
          step: "Faire fondre le cheddar",
          line: "Une tranche sur chacun, une goutte d’eau dans la poêle, on couvre.",
        },
      ],
    },
    {
      set: "assiette",
      stack: true,
      chapters: [
        {
          step: "Monter les burgers",
          line: "Sauce, laitue, steak et cheddar, tomate, oignon. Et on referme.",
          do: [
            {
              add: "pain du dessous*1",
              seconds: 0.8,
            },
            {
              add: "steaks hachés*1",
              done: 1,
              seconds: 0.8,
            },
            {
              add: "cheddar*1",
              seconds: 0.7,
            },
            {
              add: "rondelles de tomate*1",
              seconds: 0.7,
            },
            {
              add: "pain à burger*1",
              seconds: 1,
            },
            {
              seconds: 2.2,
            },
          ],
        },
      ],
    },
  ],
});
