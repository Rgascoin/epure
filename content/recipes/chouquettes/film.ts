import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "110 g de farine",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "4 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre perlé",
          label: "100 g de sucre perlé",
          at: [1.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "80 g de beurre",
          at: [-0.5, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "1 c. à café de sucre",
          at: [0.8, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Chouquettes",
          line: "Des petits choux creux, et du sucre qui craque.",
        },
      ],
    },
    {
      set: "casserole",
      tool: "spatule",
      chapters: [
        {
          step: "Faire la panade",
          line: "L’eau et le beurre bouillent, puis la farine d’un coup, hors du feu.",
          sign: "une boule, un film au fond",
          do: [
            {
              pour: "eau",
              level: 0.14,
              seconds: 0.9,
            },
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              cook: 0.6,
              seconds: 1.6,
            },
            {
              add: "farine*44",
              seconds: 0.9,
            },
            {
              blend: "#f6e2a8",
              stir: 4,
              seconds: 2.6,
              firm: 0.9,
              cook: 0.7,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6e2a8",
      holds: [
        {
          pour: "œufs battus",
          level: 0.2,
        },
      ],
      chapters: [
        {
          step: "Ajouter les œufs",
          line: "Battus, en trois fois. La pâte doit tout boire avant la suite.",
          sign: "elle retombe en ruban",
          do: [
            {
              pour: "œufs battus",
              level: 0.28,
              seconds: 1.6,
            },
            {
              stir: 4,
              firm: 0.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pâte à choux*24",
        cols: 6,
        on: "plaque",
      },
      cold: true,
      chapters: [
        {
          act: "pocher",
          step: "Pocher petit",
          line: "La poche bien droite, des boules grosses comme une noix.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pâte à choux*24",
        cols: 6,
        on: "plaque",
        top: "sucre perlé*12",
        topReach: 0.15,
        crest: 0.27,
      },
      cold: true,
      chapters: [
        {
          act: "parsemer",
          step: "Dorer et sucrer",
          line: "Un pinceau d’œuf battu, et du sucre perlé, généreusement.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "pâte à choux*24",
          cols: 6,
          on: "plaque",
          top: "sucre perlé*12",
          topReach: 0.15,
          crest: 0.27,
        },
      },
      chapters: [
        {
          step: "Cuire porte fermée",
          line: "Vingt minutes à 190 °C, et on ne touche à rien.",
          sign: "dorées partout, légères en main",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pâte à choux*24",
        cols: 6,
        on: "grille",
        top: "sucre perlé*12",
        topReach: 0.15,
        crest: 0.27,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Laisser tiédir",
          line: "Cinq minutes four entrouvert, dix sur une grille. Et on les croque.",
        },
      ],
    },
  ],
});
