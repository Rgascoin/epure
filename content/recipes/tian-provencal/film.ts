import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "tomate",
          label: "6 tomates",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          n: 4,
          tall: [-0.08, 0.205],
        },
        {
          food: "courgette",
          label: "3 courgettes",
          at: [0.9, 0.85],
          note: [0.08, 0.21],
          n: 2,
          tall: [0.08, 0.3],
        },
        {
          food: "aubergine",
          label: "2 aubergines",
          at: [2.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "oignon",
          label: "3 oignons",
          at: [-0.8, -0.5],
          note: [-0.2, -0.1],
          n: 3,
        },
        {
          food: "ail",
          label: "2 gousses d’ail",
          at: [0.6, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "thym",
          label: "Thym et romarin",
          at: [1.6, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "huile",
          label: "7 c. à soupe d’huile",
          at: [-2.4, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Tian provençal",
          line: "Trois légumes, un lit d’oignons, et beaucoup de temps.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "huile",
          level: 0.03,
        },
      ],
      chapters: [
        {
          step: "Confire les oignons",
          line: "À feu doux avec l’ail et le thym, un quart d’heure.",
          sign: "fondants, à peine blonds",
          do: [
            {
              add: ["oignon*44", "ail*8"],
              seconds: 1.3,
            },
            {
              cook: 0.5,
              stir: 3,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "planche",
      food: "courgette",
      chapters: [
        {
          step: "Trancher les légumes",
          line: "En rondelles de 3 mm, toutes pareilles. La mandoline aide.",
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["oignons caramélisés*60"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Étaler le lit d’oignons",
          line: "En couche régulière. Ils boiront le jus des légumes.",
        },
      ],
    },
    {
      set: "plat",
      contents: {
        under: ["rondelles de tomate*20", "courgette*30", "rondelles d’aubergine*12", "rondelles de tomate*7"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Monter la spirale",
          line: "Presque debout, tomate, courgette, aubergine, bien serrées.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["rondelles de tomate*20", "courgette*30", "rondelles d’aubergine*12", "rondelles de tomate*7"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Cuire à couvert",
          line: "De l’huile, du thym, une feuille par-dessus. Quarante-cinq minutes.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["rondelles de tomate*20", "courgette*30", "rondelles d’aubergine*12", "rondelles de tomate*7"],
        cover: "nu",
        before: 0.5,
      },
      chapters: [
        {
          step: "Finir à découvert",
          line: "Trente minutes encore.",
          sign: "fondants, les bords caramélisent",
        },
      ],
    },
    {
      set: "service",
      contents: {
        under: ["rondelles de tomate*20", "courgette*30", "rondelles d’aubergine*12", "rondelles de tomate*7"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Laisser reposer",
          line: "Dix minutes hors du four.",
        },
        {
          title: "À table",
          line: "Avec un filet d’huile d’olive crue, chaud ou froid.",
        },
      ],
    },
  ],
});
