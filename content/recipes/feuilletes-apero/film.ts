import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "3 pâtes feuilletées",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "chair à saucisse",
          label: "250 g de chair à saucisse",
          at: [0.1, 0.85],
          note: [0.08, 0.21],
          size: 1.1,
          tall: [0.08, 0.3],
        },
        {
          food: "comté",
          label: "80 g de comté",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lardons",
          label: "150 g de lardons fumés",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "œuf",
          label: "1 œuf",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "fromage blanc",
          label: "100 g de fromage frais",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Feuilletés apéritif maison",
          line: "Trois pâtes, trois garnitures, une seule soirée.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Revenir les lardons",
          line: "À sec, sur feu moyen, cinq minutes.",
          sign: "le gras devient translucide",
          do: [
            {
              add: "lardons*44",
              seconds: 1.2,
            },
            {
              cook: 0.7,
              stir: 3,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Assaisonner la saucisse",
          line: "À la fourchette, avec la moutarde et le thym.",
          do: [
            {
              add: "chair à saucisse*34",
              seconds: 1.2,
            },
            {
              add: "moutarde*5",
              seconds: 0.7,
            },
            {
              stir: 2,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f6e6bc",
      fill: "#fdf6e6",
      chapters: [
        {
          act: "roulade",
          step: "Rouler les escargots",
          line: "Le fromage frais, les lardons froids, du poivre. Et on serre.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "torsades*8",
        cols: 2,
        on: "plaque",
        turn: 0,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Torsader au comté",
          line: "Pliée sur le comté et le paprika, coupée en bandes, tournée.",
        },
      ],
    },
    {
      set: "frigo",
      holds: "contenu",
      what: {
        cover: "fournée",
        batch: {
          what: "torsades*8",
          cols: 2,
          on: "plaque",
          turn: 0,
        },
      },
      chapters: [
        {
          step: "Raffermir au froid",
          line: "Trente minutes : la pâte doit redevenir ferme.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "roulés à la saucisse*18",
        cols: 6,
        on: "plaque",
        turn: 1.45,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Couper les roulés",
          line: "Au couteau-scie, en tronçons de 3 cm, entaillés deux fois.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "torsades*8",
          cols: 2,
          on: "plaque",
          turn: 0,
        },
      },
      chapters: [
        {
          step: "Cuire roulés et torsades",
          line: "Quatorze minutes. Les torsades sortent, les roulés restent.",
          sign: "dorées, avec des dentelles de comté",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "escargots feuilletés*12",
          cols: 4,
          on: "plaque",
        },
      },
      chapters: [
        {
          step: "Cuire les escargots",
          line: "Dorés à l’œuf, dix-huit minutes.",
          sign: "gonflés, la spirale bien nette",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "escargots feuilletés*12",
        cols: 4,
        on: "planche",
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          title: "À table",
          line: "Tièdes, tous ensemble, avec les doigts.",
        },
      ],
    },
  ],
});
