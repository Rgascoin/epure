import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poireaux entiers",
          label: "8 poireaux fins",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "2 œufs",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "moutarde",
          label: "1 c. à soupe de moutarde",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "huile",
          label: "4 c. à soupe d’huile",
          at: [-1.4, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "échalote",
          label: "1 échalote",
          at: [0, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "ciboulette",
          label: "10 brins de ciboulette",
          at: [1.5, -0.5],
          note: [0.05, -0.21],
        },
      ],
      chapters: [
        {
          title: "Poireaux vinaigrette",
          line: "Bien cuits, bien égouttés, assaisonnés encore tièdes.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "poireaux entiers*8",
        cols: 2,
        on: "planche",
        turn: 0,
      },
      chapters: [
        {
          act: "deposer",
          step: "Parer les poireaux",
          line: "Les racines au ras, le vert foncé coupé.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "eau",
          level: 0.5,
        },
      ],
      chapters: [
        {
          step: "Cuire les poireaux",
          line: "À petits bouillons, douze à quinze minutes.",
          sign: "la lame entre sans résistance",
          do: [
            {
              add: "poireaux entiers*5",
              seconds: 1.3,
            },
            {
              cook: 0.5,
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
          pour: "eau",
          level: 0.55,
        },
      ],
      chapters: [
        {
          step: "Cuire les œufs",
          line: "Dix minutes dans l’eau bouillante, puis sous l’eau froide.",
          do: [
            {
              add: "œuf entier*2",
              seconds: 0.9,
            },
            {
              cook: 0.5,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "poireaux entiers*8",
        cols: 2,
        on: "grille",
        turn: 0,
      },
      baked: 0.5,
      chapters: [
        {
          act: "patienter",
          step: "Égoutter longuement",
          line: "Inclinés, dix minutes, puis pressés dans un torchon.",
          sign: "l’eau ne diluera pas la sauce",
        },
      ],
    },
    {
      set: "saladier",
      scale: 1.2,
      chapters: [
        {
          step: "Monter la vinaigrette",
          line: "Moutarde, vinaigre et sel, puis l’huile en filet.",
          sign: "elle épaissit et nappe",
          do: [
            {
              add: "moutarde*6",
              seconds: 0.8,
            },
            {
              pour: "vinaigre de vin",
              level: 0.05,
              seconds: 0.9,
            },
            {
              pour: "huile",
              level: 0.17,
              seconds: 2.6,
              blend: "#ddbe62",
              stir: 4,
            },
            {
              add: "échalote*22",
              seconds: 0.8,
            },
            {
              stir: 1,
              seconds: 1,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Assaisonner tièdes",
          line: "Rangés, nappés, retournés une fois. Dix minutes à s’imprégner.",
          do: [
            {
              add: "poireaux entiers*4",
              done: 0.5,
              seconds: 1.5,
            },
            {
              pour: "huile",
              level: 0.06,
              seconds: 1.3,
            },
          ],
        },
        {
          step: "Finir en mimosa",
          line: "Le blanc puis le jaune râpés, et la ciboulette.",
          do: [
            {
              add: "œuf râpé*60",
              seconds: 1.1,
            },
            {
              add: "ciboulette*24",
              seconds: 0.9,
            },
            {
              seconds: 2,
            },
          ],
        },
      ],
    },
  ],
});
