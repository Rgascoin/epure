import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "riz rond",
          label: "300 g de riz jasmin",
          at: [-1.9, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "crevettes",
          label: "150 g de crevettes",
          at: [0, 0.85],
          note: [0, 0.21],
          tall: [0, 0.3],
        },
        {
          food: "petits pois",
          label: "150 g de petits pois",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "sauce soja",
          label: "2 c. à soupe de sauce soja",
          at: [-1.7, -0.9],
          note: [-0.2, -0.12],
          tall: [0.06, -0.3],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [-0.2, -0.5],
          note: [-0.02, -0.2],
          n: 3,
        },
        {
          food: "dés de jambon",
          label: "150 g de jambon",
          at: [1.1, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "oignon nouveau",
          at: [2.2, -0.5],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Riz cantonais",
          line: "Un riz de la veille, un feu vif, et chacun son tour.",
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "eau",
          level: 0.38,
        },
      ],
      chapters: [
        {
          step: "Cuire le riz",
          line: "Douze minutes à couvert, à feu très doux, puis dix de repos.",
          do: [
            {
              add: "riz rond*220",
              seconds: 1.5,
            },
            {
              cook: 0.5,
              reduce: 0.3,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f8f1de",
      chapters: [
        {
          step: "Réfrigérer",
          line: "Six heures au moins, mieux la nuit : froid, le riz ne colle plus.",
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#f4c94e",
      chapters: [
        {
          step: "Faire l’omelette fine",
          line: "Une à deux minutes, sans coloration. Puis en lanières.",
          sign: "le dessus ne brille plus",
          do: [
            {
              pour: "jaunes d’œufs",
              level: 0.18,
              seconds: 2,
            },
            {
              cook: 0.4,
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
          step: "Saisir carotte et crevettes",
          line: "À feu vif, deux minutes chacune, puis on réserve.",
          sign: "roses et fermes",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.3,
            },
            {
              add: "carotte*18",
              seconds: 1,
            },
            {
              add: "crevettes*11",
              seconds: 1.1,
            },
            {
              cook: 0.8,
              stir: 1.8,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire sauter le riz",
          line: "Plaqué contre la paroi, puis retourné, quatre à cinq minutes.",
          sign: "les grains crépitent",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.2,
            },
            {
              add: "riz rond*230",
              seconds: 1.6,
            },
            {
              cook: 0.5,
              stir: 2.6,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Réunir la garniture",
          line: "Jambon, petits pois, carotte, crevettes : deux à trois minutes.",
          do: [
            {
              add: ["dés de jambon*16", "petits pois*26", "carotte*9", "crevettes*6"],
              seconds: 1.6,
              done: 0.8,
            },
            {
              stir: 2,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Assaisonner et servir",
          line: "La sauce soja sur la paroi, l’omelette, les verts d’oignon.",
          do: [
            {
              add: ["omelette*14", "oignon nouveau*18"],
              seconds: 1.2,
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
      set: "assiette",
      chapters: [
        {
          title: "À table",
          line: "Tout de suite, brûlant.",
          seconds: 7.6,
          do: [
            {
              add: "riz rond*200",
              seconds: 1.5,
            },
            {
              add: ["dés de jambon*9", "petits pois*18", "carotte*7", "crevettes*5", "omelette*8", "oignon nouveau*12"],
              seconds: 1.5,
              done: 0.8,
            },
          ],
        },
      ],
    },
  ],
});
