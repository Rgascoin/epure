import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "lardons",
          label: "200 g de lardons fumés",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.1,
          tall: [-0.08, 0.205],
        },
        {
          food: "œuf",
          label: "5 œufs",
          at: [0.2, 0.85],
          note: [0.08, 0.21],
          n: 4,
          tall: [0.08, 0.3],
        },
        {
          food: "farine",
          label: "250 g de farine",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "crème",
          label: "40 cl de crème",
          at: [-0.6, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "beurre",
          label: "125 g de beurre",
          at: [0.5, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "muscade",
          label: "De la muscade",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Quiche lorraine",
          line: "Des œufs, de la crème, des lardons. Pas de fromage.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Sabler la pâte",
          line: "Le beurre froid du bout des doigts : un sable fin, puis une boule.",
          sign: "plus un morceau de beurre",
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
          step: "Rassembler et laisser reposer",
          line: "Un jaune, un peu d’eau glacée, une boule. Trente minutes au frais.",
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
          line: "À 3 mm, bien poussée dans l’angle, puis au froid.",
        },
        {
          act: "lester",
          step: "Cuire à blanc",
          line: "Quinze minutes sous les billes, puis cinq à découvert.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer les lardons",
          line: "À sec, à feu moyen, cinq à six minutes.",
          sign: "dorés, encore moelleux",
          do: [
            {
              add: "lardons*46",
              seconds: 1.2,
            },
            {
              cook: 0.75,
              stir: 3,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Préparer l’appareil",
          line: "Œufs, crème, muscade et poivre. Juste mélangés.",
          do: [
            {
              add: "œuf*4",
              seconds: 0.9,
            },
            {
              pour: "crème",
              level: 0.3,
              seconds: 1.5,
            },
            {
              sprinkle: "poivre",
              seconds: 0.7,
            },
            {
              blend: "#fae8ae",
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
        fill: "#f9e8b0",
        baked: "#ecb95a",
        level: 0.9,
        swell: 0.07,
        spots: 0.5,
        shine: 0.35,
        heart: "#f8e4a0",
        under: "lardons*40",
      },
      baked: 0.6,
      cooked: 0,
      chapters: [
        {
          act: "verser",
          step: "Garnir le fond",
          line: "Les lardons sur le fond chaud, puis l’appareil, sans dépasser le bord.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.4,
          fill: "#f9e8b0",
          baked: "#ecb95a",
          level: 0.9,
          swell: 0.07,
          spots: 0.5,
          shine: 0.35,
          heart: "#f8e4a0",
          under: "lardons*40",
        },
        before: 0.3,
      },
      chapters: [
        {
          step: "Cuire la quiche",
          line: "À 180 °C, trente à trente-cinq minutes.",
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
          fill: "#f9e8b0",
          baked: "#ecb95a",
          level: 0.9,
          swell: 0.07,
          spots: 0.5,
          shine: 0.35,
          heart: "#f8e4a0",
          under: "lardons*40",
        },
      },
      chapters: [
        {
          step: "Laisser reposer",
          line: "Dix minutes avant de la couper.",
        },
        {
          title: "À table",
          line: "Tiède, avec une salade verte.",
        },
      ],
    },
  ],
});
