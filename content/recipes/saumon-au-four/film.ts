import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pavés de saumon",
          label: "4 pavés de saumon",
          at: [-1.1, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "moutarde",
          label: "2 c. à soupe de moutarde",
          at: [0.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "miel",
          label: "1 c. à café de miel",
          at: [2.1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [0, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "aneth",
          label: "4 brins d’aneth",
          at: [1.4, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "huile",
          label: "2 c. à soupe d’huile",
          at: [-2.2, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Pavé de saumon au four",
          line: "De la moutarde, du miel, douze minutes.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pavés de saumon*4",
        cols: 2,
        on: "planche",
        turn: 0.1,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Saler les pavés",
          line: "Épongés, salés partout, puis quinze minutes d’attente.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      scale: 1.2,
      chapters: [
        {
          step: "Mélanger la moutarde",
          line: "Moutarde à l’ancienne, miel, huile, zeste et poivre.",
          sign: "elle tient sur la cuillère",
          do: [
            {
              add: "moutarde*8",
              seconds: 0.8,
            },
            {
              pour: "miel",
              level: 0.06,
              seconds: 0.8,
            },
            {
              pour: "huile",
              level: 0.09,
              seconds: 0.8,
            },
            {
              sprinkle: "poivre",
              seconds: 0.7,
            },
            {
              blend: "#d9a838",
              stir: 3,
              seconds: 2.2,
              firm: 0.4,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pavés de saumon*4",
        cols: 2,
        on: "planche",
        turn: 0.1,
      },
      cold: true,
      chapters: [
        {
          act: "lustrer",
          step: "Badigeonner le saumon",
          line: "La peau dessous, une couche épaisse sur le dessus.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["pavés de saumon*4"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Enfourner",
          line: "À mi-hauteur, dix à quatorze minutes.",
          sign: "rose pâle sur les côtés, le centre encore vif",
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Reposer et servir",
          line: "Deux minutes, puis l’aneth et un quartier de citron.",
          do: [
            {
              add: "pavés de saumon*1",
              done: 0.8,
              seconds: 1.2,
            },
            {
              add: "citron*2",
              seconds: 0.8,
            },
            {
              add: "aneth*5",
              seconds: 0.8,
            },
            {
              seconds: 2.4,
            },
          ],
        },
      ],
    },
  ],
});
