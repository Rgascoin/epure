import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "poireaux entiers",
          label: "800 g de poireaux",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [0.8, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "œuf",
          label: "3 œufs",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.205],
        },
        {
          food: "beurre",
          label: "140 g de beurre",
          at: [-1, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "crème",
          label: "20 cl de crème",
          at: [0.2, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "lait",
          label: "15 cl de lait",
          at: [1.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Quiche aux poireaux",
          line: "Des poireaux fondants, une crème qui tremble.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Pincer le beurre",
          line: "Froid, entre le pouce et l’index, sans traîner.",
          sign: "des miettes et des pétales",
          do: [
            {
              add: ["farine*50"],
              seconds: 1.2,
            },
            {
              add: "beurre*18",
              seconds: 1,
            },
            {
              blend: "#f4e4bb",
              stir: 4,
              seconds: 3,
              firm: 0.9,
            },
          ],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#f4e4bb",
      chapters: [
        {
          step: "Fraiser et laisser reposer",
          line: "L’eau glacée, deux coups de paume, puis trente minutes au frais.",
        },
      ],
    },
    {
      set: "fournée",
      batch: { what: "poireaux entiers*6", cols: 2, on: "planche", turn: 0 },
      cold: true,
      chapters: [
        {
          act: "deposer",
          step: "Laver et émincer",
          line: "Fendus, rincés sous l’eau, puis en fines demi-lunes.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire fondre les poireaux",
          line: "Au beurre, à couvert, puis à découvert pour sécher.",
          sign: "fondants, plus une goutte d’eau",
          do: [
            {
              add: "beurre*6",
              seconds: 0.7,
            },
            {
              add: "poireau*90",
              seconds: 1.3,
            },
            {
              cook: 0.45,
              stir: 3,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.4,
        baked: "#ecb95a",
        level: 0.9,
        swell: 0.07,
        spots: 0.5,
        shine: 0.35,
        heart: "#f8e4a0",
      },
      chapters: [
        {
          act: "foncer",
          step: "Foncer le moule",
          line: "À 3 mm, l’angle bien appuyé, puis quinze minutes au froid.",
        },
        {
          act: "lester",
          step: "Cuire à blanc",
          line: "Quinze minutes sous les billes, puis huit à découvert.",
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Préparer l’appareil",
          line: "Œufs, crème, lait, muscade et poivre. Sans faire mousser.",
          do: [
            {
              add: "œuf*3",
              seconds: 0.8,
            },
            {
              pour: "crème",
              level: 0.28,
              seconds: 1.4,
            },
            {
              blend: "#f9e6a2",
              stir: 3,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "tarte",
      tart: {
        height: 0.4,
        fill: "#f8e6a4",
        baked: "#ecb95a",
        level: 0.9,
        swell: 0.07,
        spots: 0.5,
        shine: 0.35,
        heart: "#f8e4a0",
        under: "poireau*60",
      },
      baked: 0.6,
      cooked: 0,
      chapters: [
        {
          act: "verser",
          step: "Garnir et cuire",
          line: "Les poireaux d’abord, puis l’appareil, doucement.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.4,
          fill: "#f8e6a4",
          baked: "#ecb95a",
          level: 0.9,
          swell: 0.07,
          spots: 0.5,
          shine: 0.35,
          heart: "#f8e4a0",
          under: "poireau*60",
        },
        before: 0.3,
      },
      chapters: [
        {
          title: "Au four",
          line: "À 170 °C, trente-cinq à trente-huit minutes.",
          sign: "dorée par endroits, le centre tremble",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.4,
          fill: "#f8e6a4",
          baked: "#ecb95a",
          level: 0.9,
          swell: 0.07,
          spots: 0.5,
          shine: 0.35,
          heart: "#f8e4a0",
          under: "poireau*60",
        },
      },
      chapters: [
        {
          step: "Laisser tiédir",
          line: "Quinze minutes sur une grille : les parts sortiront nettes.",
        },
        {
          title: "À table",
          line: "Tiède, avec une salade.",
        },
      ],
    },
  ],
});
