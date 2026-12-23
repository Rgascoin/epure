import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "500 g de farine",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [0, 0.85],
          note: [0.08, 0.21],
          n: 3,
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "80 g de beurre",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait",
          label: "20 cl de lait",
          at: [-0.9, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "sucre",
          label: "70 g de sucre",
          at: [0.3, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "fruits secs",
          label: "30 g de raisins secs",
          at: [1.5, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Manalas",
          line: "Des petits bonshommes de brioche, pour la Saint-Nicolas.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Délayer la levure",
          line: "Dans le lait à peine tiède, 35 °C au plus.",
          do: [
            {
              pour: "lait",
              level: 0.18,
              seconds: 1.3,
            },
            {
              add: "levure de boulanger*10",
              seconds: 0.9,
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
      colour: "#f7e3a8",
      chapters: [
        {
          act: "petrir",
          step: "Incorporer le beurre",
          line: "Mou, en trois fois, puis cinq minutes encore.",
          sign: "elle se décolle du bol",
        },
        {
          act: "gonfler",
          step: "Laisser pousser",
          line: "Une heure et demie à deux heures.",
          sign: "elle double de volume",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "pâtons*8",
        cols: 4,
        on: "planche",
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Diviser en pâtons",
          line: "Huit, de 120 g, roulés puis reposés dix minutes.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "manalas*8",
        cols: 4,
        on: "plaque",
        turn: 0,
      },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Couper bras et jambes",
          line: "Le cou marqué du tranchant de la main, puis cinq coups de ciseaux.",
        },
        {
          act: "lustrer",
          step: "Poser les yeux, dorer",
          line: "Des raisins bien enfoncés, puis jaune et lait au pinceau.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "manalas*8",
        cols: 4,
        on: "plaque",
        turn: 0,
      },
      cold: true,
      chapters: [
        {
          act: "patienter",
          step: "Deuxième pousse",
          line: "Quarante-cinq minutes à une heure, à découvert.",
          sign: "gonflés de moitié",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "manalas*8",
        cols: 4,
        on: "plaque",
        turn: 0,
        top: "sucre perlé*14",
        topReach: 0.13,
      },
      cold: true,
      chapters: [
        {
          act: "parsemer",
          step: "Dorer et sucrer",
          line: "Une couche légère encore, et du sucre perlé sur le ventre.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "fournée",
        batch: {
          what: "manalas*8",
          cols: 4,
          on: "plaque",
          turn: 0,
          top: "sucre perlé*14",
          topReach: 0.13,
        },
      },
      chapters: [
        {
          step: "Cuire",
          line: "Seize à dix-huit minutes.",
          sign: "brun doré, même dessous",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "manalas*8",
        cols: 4,
        on: "grille",
        turn: 0,
        top: "sucre perlé*14",
        topReach: 0.13,
      },
      baked: 1,
      chapters: [
        {
          act: "patienter",
          step: "Laisser tiédir",
          line: "Sur une grille, avant de croquer la tête.",
        },
      ],
    },
  ],
});
