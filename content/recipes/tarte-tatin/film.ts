import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "pomme",
          label: "8 grosses pommes",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          n: 5,
          tall: [-0.08, 0.205],
        },
        {
          food: "sucre",
          label: "165 g de sucre",
          at: [0.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "190 g de beurre",
          at: [2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "farine",
          label: "200 g de farine",
          at: [0.3, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Tarte tatin",
          line: "Des pommes confites au caramel, et le grand retournement.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Sabler la pâte",
          line: "Farine, sucre, et le beurre froid du bout des doigts. Puis au frais.",
          sign: "un sable grossier",
          do: [
            {
              add: ["farine*50", "sucre*10"],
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
      set: "sauteuse",
      chapters: [
        {
          step: "Cuire le caramel",
          line: "Le sucre à sec, sans remuer. Puis le beurre, hors du feu.",
          sign: "ambré, et on arrête",
          do: [
            {
              pour: "caramel",
              level: 0.08,
              seconds: 1.5,
            },
            {
              cook: 0.6,
              seconds: 1.8,
            },
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              stir: 1.4,
              seconds: 1.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "caramel",
          level: 0.1,
        },
      ],
      chapters: [
        {
          step: "Ranger les pommes",
          line: "Debout, serrées les unes contre les autres. On force un peu.",
          do: [
            {
              add: "demi-pommes caramélisées*13",
              seconds: 2,
            },
            {
              seconds: 1.6,
            },
          ],
        },
        {
          step: "Confire sur le feu",
          line: "Vingt à vingt-cinq minutes. Le jus se dilue, puis réduit.",
          sign: "épais, il nappe les pommes",
          do: [
            {
              cook: 0.8,
              seconds: 4,
              reduce: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "pâte",
      colour: "#f4e4bb",
      shape: "rond",
      wide: 1.35,
      chapters: [
        {
          act: "abaisser",
          step: "Couvrir de pâte",
          line: "Un disque de 28 cm, posé sur les pommes tièdes, les bords rentrés.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        cover: "tarte",
        tart: {
          kind: "galette",
          tin: true,
          height: 0.36,
          fill: "#c4782c",
          heart: "#dca04c",
        },
      },
      chapters: [
        {
          step: "Cuire au four",
          line: "Vingt-cinq à trente minutes, à 200 °C.",
          sign: "la pâte est dorée, le caramel bouillonne",
        },
      ],
    },
    {
      set: "service",
      contents: {
        cover: "tarte",
        tart: {
          height: 0.3,
          fill: "#c4782c",
          baked: "#b5641e",
          dough: "#d9a257",
          crust: "#c68a40",
          level: 0.75,
          swell: 0,
          shine: 1,
          heart: "#dca04c",
          pieces: "demi-pommes caramélisées*19",
          pattern: "couronnes",
          gap: 0.5,
        },
      },
      chapters: [
        {
          step: "Retourner la tarte",
          line: "Dix minutes de repos, pas plus. Le plat dessus, et d’un seul geste.",
        },
        {
          title: "À table",
          line: "Tiède, avec de la crème épaisse.",
        },
      ],
    },
  ],
});
