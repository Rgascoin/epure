import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "farine",
          label: "250 g de farine",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "beurre",
          label: "200 g de beurre demi-sel",
          at: [0.3, 0.85],
          note: [0.08, 0.21],
          size: 1.3,
          tall: [0.08, 0.3],
        },
        {
          food: "sucre",
          label: "200 g de sucre",
          at: [2, 0.85],
          note: [0.08, 0.21],
          size: 1.1,
          tall: [0.08, 0.205],
        },
        {
          food: "levure de boulanger",
          label: "5 g de levure sèche",
          at: [0.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Kouign-amann",
          line: "De la pâte à pain, du beurre salé, du sucre. Beaucoup.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f4e6c4",
      chapters: [
        {
          act: "petrir",
          step: "Pétrir la pâte",
          line: "L’eau tiède, dix minutes, à la main ou au robot.",
          sign: "lisse et souple",
        },
        {
          act: "gonfler",
          step: "Laisser pousser",
          line: "Une heure sous un torchon.",
          sign: "elle double de volume",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f4e6c4",
      fill: "#f6dc82",
      chapters: [
        {
          act: "plier",
          step: "Enfermer le beurre",
          line: "Aplati au rouleau, bien froid, la pâte rabattue dessus.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f4e6c4",
      fill: "#fffaf0",
      chapters: [
        {
          act: "plier",
          step: "Premier tour",
          line: "En long rectangle, un tiers du sucre, et on plie en trois. Au froid.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f4e2b4",
      fill: "#fffaf0",
      chapters: [
        {
          act: "plier",
          step: "Deuxième tour",
          line: "La pliure à gauche, encore du sucre, encore en trois. Au froid.",
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f3deaa",
      fill: "#fffaf0",
      chapters: [
        {
          act: "plier",
          step: "Troisième tour",
          line: "Le dernier tiers. La pâte colle un peu, c’est le sucre qui fond.",
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        kind: "galette",
        height: 0.4,
        tin: true,
        crust: "#c07a2c",
        fill: "#d98f38",
        heart: "#f0d08c",
      },
      chapters: [
        {
          act: "patienter",
          step: "Laisser lever",
          line: "Les coins rabattus, dans un moule très beurré. Trente minutes.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          kind: "galette",
          height: 0.4,
          tin: true,
          crust: "#c07a2c",
          fill: "#d98f38",
          heart: "#f0d08c",
        },
      },
      chapters: [
        {
          step: "Cuire",
          line: "Trente-cinq à quarante minutes à 200 °C, sur une plaque.",
          sign: "brun caramel, le beurre bouillonne au bord",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          kind: "galette",
          height: 0.4,
          crust: "#c07a2c",
          fill: "#d98f38",
          heart: "#f0d08c",
        },
      },
      chapters: [
        {
          step: "Démouler tiède",
          line: "Dix minutes, pas plus : après, le caramel colle au moule.",
        },
        {
          title: "À table",
          line: "Tiède, en parts. On voit les couches.",
        },
      ],
    },
  ],
});
