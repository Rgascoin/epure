import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin blanc",
          label: "10 cl de vin blanc",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "filet mignon",
          label: "800 g de filet mignon",
          at: [-1.1, 0.85],
          note: [-0.08, 0.21],
          size: 1.25,
          tall: [-0.08, 0.205],
        },
        {
          food: "crème",
          label: "20 cl de crème",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "échalote",
          label: "2 échalotes",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.205],
        },
        {
          food: "moutarde",
          label: "de la moutarde",
          at: [-0.2, -0.5],
          note: [0.04, -0.2],
        },
        {
          food: "beurre",
          label: "20 g de beurre",
          at: [0.9, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "ciboulette",
          at: [2, -0.5],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Filet mignon à la moutarde",
          line: "Doré, fini au four, et une sauce faite dans la même poêle.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer sur toutes les faces",
          line: "Huile et beurre mousseux, deux minutes par face.",
          sign: "une croûte dorée partout",
          do: [
            {
              pour: "huile",
              level: 0.04,
              seconds: 1.5,
            },
            {
              add: "filet mignon*2",
              seconds: 1,
            },
            {
              cook: 1,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["filet mignon doré*2"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Finir au four",
          line: "À 180 °C, un quart d’heure, la sonde au centre.",
          sign: "63 °C à cœur",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire fondre les échalotes",
          line: "Dans la même sauteuse, deux minutes.",
          sign: "translucides",
          do: [
            {
              pour: "beurre fondu",
              level: 0.04,
              seconds: 1.4,
            },
            {
              add: "échalote*36",
              seconds: 1.2,
            },
            {
              cook: 0.5,
              stir: 1.6,
              seconds: 2.4,
            },
          ],
        },
        {
          step: "Déglacer au vin blanc",
          line: "On gratte les sucs bruns, et on réduit de moitié.",
          do: [
            {
              pour: "vin blanc",
              level: 0.36,
              seconds: 1.7,
            },
            {
              cook: 0.55,
              reduce: 0.45,
              stir: 1.4,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#f3dfb4",
      holds: [
        {
          pour: "crème",
          level: 0.16,
        },
        {
          add: "échalote*20",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Ajouter la crème",
          line: "Avec le jus de la viande, trois minutes de frémissement.",
          sign: "un trait au doigt reste net",
          do: [
            {
              pour: "crème",
              level: 0.62,
              seconds: 2.2,
            },
            {
              cook: 0.6,
              reduce: 0.85,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      colour: "#eed08a",
      holds: [
        {
          pour: "crème",
          level: 0.46,
        },
        {
          add: "échalote*20",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Incorporer la moutarde",
          line: "Hors du feu. Ensuite, la sauce ne bout plus.",
          do: [
            {
              off: true,
            },
            {
              pour: "sauce moutarde",
              level: 0.56,
              seconds: 2,
            },
            {
              stir: 2.6,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#eecf82",
      chapters: [
        {
          step: "Trancher et servir",
          line: "En biais, un centimètre et demi, la sauce et la ciboulette.",
          do: [
            {
              add: "filet mignon tranché*8",
              seconds: 1.4,
              done: 0,
            },
            {
              pour: "crème",
              level: 0.26,
              seconds: 1.9,
            },
            {
              add: "ciboulette*24",
              seconds: 0.9,
            },
          ],
          seconds: 7.8,
        },
      ],
    },
  ],
});
