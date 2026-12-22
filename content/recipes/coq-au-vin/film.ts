import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin rouge",
          label: "75 cl de vin rouge",
          at: [-2.75, -0.35],
          note: [0.23, -0.02],
          tall: [0.25, -0.09],
        },
        {
          food: "cuisses de poulet",
          label: "1 poulet en morceaux",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "champignons de Paris",
          label: "250 g de champignons",
          at: [0.4, 0.85],
          note: [0.01, 0.24],
          size: 0.9,
          tall: [0.01, 0.3],
        },
        {
          food: "lardons",
          label: "200 g de lardons",
          at: [2, 0.85],
          note: [0.08, 0.21],
          size: 0.9,
          tall: [0.08, 0.205],
        },
        {
          food: "carotte",
          at: [-0.5, -0.5],
        },
        {
          food: "oignons grelots",
          label: "18 oignons grelots",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
          size: 0.85,
        },
      ],
      chapters: [
        {
          title: "Coq au vin",
          line: "Une bouteille de rouge, et deux temps de cuisson.",
        },
      ],
    },
    {
      set: "saladier",
      colour: "#6d1a28",
      chapters: [
        {
          step: "Mariner le poulet",
          line: "Carotte, oignon, ail, vin. Une nuit au frais, si l’on peut.",
          do: [
            {
              add: "cuisses de poulet*4",
              seconds: 1.3,
            },
            {
              add: ["carotte*7", "oignon*9"],
              seconds: 1,
            },
            {
              pour: "vin rouge",
              level: 0.3,
              seconds: 2.5,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer la garniture",
          line: "Les lardons à sec, puis les petits oignons et les champignons.",
          sign: "blonds par endroits",
          do: [
            {
              add: "lardons*24",
              seconds: 1.1,
            },
            {
              cook: 0.6,
              stir: 0.6,
              seconds: 1.8,
            },
            {
              add: ["oignons grelots*12", "champignons de Paris*11"],
              seconds: 1.3,
            },
            {
              cook: 0.95,
              stir: 1.8,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir le poulet",
          line: "Côté peau, cinq minutes sans y toucher. Puis l’autre côté.",
          sign: "la peau se décolle seule",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.4,
            },
            {
              add: "beurre*3",
              seconds: 0.7,
            },
            {
              add: "cuisses de poulet*4",
              seconds: 1.3,
            },
            {
              cook: 1,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Aromates et vin",
          line: "Carotte, oignon et ail, puis le vin, à découvert.",
          sign: "l’odeur d’alcool s’en va",
          do: [
            {
              add: ["oignon*20", "carotte*10", "ail*6"],
              seconds: 1.4,
            },
            {
              cook: 0.5,
              stir: 1.4,
              seconds: 2.4,
            },
            {
              pour: "vin rouge",
              level: 0.38,
              seconds: 2.2,
            },
            {
              reduce: 0.85,
              cook: 0.7,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#6a2226",
      chunky: true,
      holds: [
        {
          pour: "vin rouge",
          level: 0.42,
        },
      ],
      chapters: [
        {
          step: "Mijoter les cuisses",
          line: "Avec le bouillon et le bouquet garni, trente minutes.",
          sign: "quelques bulles lentes",
          do: [
            {
              add: "cuisses de poulet*4",
              seconds: 1.3,
              done: 0.9,
            },
            {
              add: "thym*3",
              seconds: 0.7,
            },
            {
              cook: 0.95,
              seconds: 3,
            },
          ],
        },
        {
          step: "Ajouter blancs et garniture",
          line: "Encore vingt-cinq minutes, à couvert.",
          sign: "la chair quitte l’os",
          do: [
            {
              add: ["champignons de Paris*7", "oignons grelots*8", "lardons*10"],
              seconds: 1.5,
              done: 0.9,
            },
            {
              cook: 1,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#6a2226",
      holds: [
        {
          pour: "vin rouge",
          level: 0.36,
        },
      ],
      chapters: [
        {
          step: "Réduire la sauce",
          line: "Sans la viande, à gros bouillons, huit minutes.",
          sign: "il en reste la moitié",
          do: [
            {
              cook: 0.8,
              reduce: 0.6,
              seconds: 3.8,
            },
          ],
        },
        {
          step: "Lier au beurre manié",
          line: "Beurre et farine, fouettés dedans par petits morceaux.",
          sign: "brillante, elle nappe",
          do: [
            {
              add: "beurre*5",
              seconds: 1,
            },
            {
              blend: "#5a1c1e",
              cook: 0.8,
              stir: 2.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#5a1c1e",
      chunky: true,
      chapters: [
        {
          title: "À table",
          line: "Nappé de sauce, avec du persil.",
          seconds: 7.6,
          do: [
            {
              add: "cuisses de poulet*3",
              seconds: 1,
              done: 1,
            },
            {
              add: ["champignons de Paris*7", "oignons grelots*6", "lardons*9"],
              seconds: 1.3,
              done: 0.95,
            },
            {
              pour: "fond de veau",
              level: 0.2,
              seconds: 2,
            },
            {
              add: "persil*10",
              seconds: 0.9,
            },
          ],
        },
      ],
    },
  ],
});
