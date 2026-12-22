import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin rouge",
          label: "75 cl de bourgogne",
          at: [-2.75, -0.35],
          note: [0.23, 0],
          tall: [0.26, -0.09],
        },
        {
          food: "bœuf",
          label: "1,5 kg de bœuf à braiser",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
        },
        {
          food: "champignons de Paris",
          label: "250 g de champignons",
          at: [0.35, 0.85],
          note: [0.01, 0.24],
          size: 0.9,
        },
        {
          food: "lardons",
          label: "200 g de lardons",
          at: [1.95, 0.85],
          note: [0.08, 0.21],
          size: 0.9,
          tall: [0.02, 0.27],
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
          title: "Bœuf bourguignon",
          line: "Une nuit dans le vin, trois heures au four, et rien à surveiller.",
        },
      ],
    },
    {
      set: "saladier",
      colour: "#6d1a28",
      chapters: [
        {
          step: "Mariner la viande",
          line: "Avec carotte, oignon et bouquet garni. Douze heures au frais.",
          do: [
            {
              add: "bœuf*14",
              seconds: 1.4,
            },
            {
              add: ["carotte*8", "oignon*10"],
              seconds: 1.1,
            },
            {
              pour: "vin rouge",
              level: 0.3,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Dorer la viande",
          line: "Bien épongée, en trois ou quatre fois, sans tasser.",
          sign: "une croûte brun foncé",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.6,
            },
            {
              cook: 0.2,
              seconds: 0.6,
            },
            {
              add: "bœuf*15",
              seconds: 1.3,
            },
            {
              cook: 0.8,
              seconds: 2.2,
            },
            {
              cook: 1,
              stir: 1,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer les aromates",
          line: "Beurre, carotte, oignon. L’ail et la tomate pour la dernière minute.",
          do: [
            {
              add: "beurre*5",
              seconds: 0.9,
            },
            {
              cook: 0.25,
              seconds: 0.9,
            },
            {
              add: ["oignon*26", "carotte*12"],
              seconds: 1.2,
            },
            {
              cook: 0.6,
              stir: 1.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          add: "bœuf*15",
          done: 1,
        },
        {
          add: "oignon*14",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Fariner et déglacer",
          line: "Deux minutes avec la farine, puis le vin, en grattant le fond.",
          do: [
            {
              add: "farine",
              seconds: 1.2,
            },
            {
              cook: 1,
              stir: 1.4,
              seconds: 2.4,
            },
            {
              pour: "vin rouge",
              level: 0.3,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#6a2a26",
      chunky: true,
      holds: [
        {
          pour: "vin rouge",
          level: 0.42,
        },
        {
          add: "bœuf*18",
          done: 1,
        },
        {
          add: "carotte*8",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Mouiller et enfourner",
          line: "Le bouillon, le bouquet garni, puis trois heures au four, couvert.",
          do: [
            {
              pour: "bouillon",
              level: 0.46,
              seconds: 2.2,
            },
            {
              add: "thym*3",
              seconds: 0.8,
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
      set: "sauteuse",
      chapters: [
        {
          step: "Glacer les oignons",
          line: "Beurre, sucre, eau à mi-hauteur : elle s’évapore, puis le jus caramélise.",
          sign: "brillants et blonds",
          do: [
            {
              add: "oignons grelots*18",
              seconds: 1.2,
            },
            {
              add: "beurre*4",
              seconds: 0.7,
            },
            {
              pour: "eau",
              level: 0.5,
              seconds: 1.9,
            },
            {
              cook: 0.75,
              reduce: 0.05,
              seconds: 3.2,
            },
            {
              stir: 1.4,
              cook: 0.95,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer lardons et champignons",
          line: "Les lardons à sec, puis le beurre et les champignons, à feu vif.",
          sign: "bien dorés",
          do: [
            {
              add: "lardons*26",
              seconds: 1.1,
            },
            {
              cook: 0.7,
              stir: 0.6,
              seconds: 2.2,
            },
            {
              add: "champignons de Paris*15",
              seconds: 1.2,
            },
            {
              cook: 1,
              stir: 1.6,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#5e2420",
      chunky: true,
      holds: [
        {
          pour: "vin rouge",
          level: 0.46,
        },
        {
          add: "bœuf*16",
          done: 1,
        },
      ],
      chapters: [
        {
          step: "Assembler",
          line: "Toute la garniture dans la cocotte, dix minutes à petit feu.",
          do: [
            {
              add: ["champignons de Paris*8", "oignons grelots*9", "lardons*12"],
              seconds: 1.5,
              done: 0.95,
            },
            {
              cook: 1,
              reduce: 0.86,
              stir: 1,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#5a221e",
      chapters: [
        {
          title: "À table",
          line: "Le persil au dernier moment.",
          seconds: 7.6,
          do: [
            {
              pour: "bouillon",
              level: 0.4,
              seconds: 2.4,
            },
            {
              add: "bœuf*9",
              seconds: 1,
            },
            {
              add: ["champignons de Paris*4", "oignons grelots*4", "lardons*6"],
              seconds: 1.1,
            },
            {
              add: "persil*10",
            },
          ],
        },
      ],
    },
  ],
});
