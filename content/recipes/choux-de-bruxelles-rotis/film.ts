import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "choux de Bruxelles",
          label: "600 g de choux de Bruxelles",
          at: [-0.7, 0.85],
          note: [-0.08, 0.21],
          size: 1.5,
        },
        {
          food: "huile",
          label: "3 c. à soupe d’huile",
          at: [-1, -1],
          note: [-0.24, -0.1],
          tall: [0.02, -0.3],
        },
        {
          food: "sel",
          label: "½ c. à café de sel",
          at: [0.6, -0.5],
          note: [0.2, -0.1],
        },
        {
          food: "poivre",
          at: [1.6, -0.5],
        },
      ],
      chapters: [
        {
          title: "Choux de Bruxelles rôtis",
          line: "Un four très chaud, et la face coupée contre le métal.",
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: [],
        cover: "nu",
      },
      chapters: [
        {
          step: "Chauffer four et plaque",
          line: "À 220 °C, un quart d’heure, le plat vide à l’intérieur.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Couper en deux",
          line: "Par le pied, pour que les feuilles restent attachées.",
          do: [
            {
              add: "choux de Bruxelles*30",
              seconds: 1.8,
            },
            {
              seconds: 1,
            },
          ],
        },
        {
          step: "Enrober d’huile",
          line: "Avec le sel et le poivre, en les retournant.",
          sign: "chaque face coupée brille",
          do: [
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              sprinkle: "poivre",
              seconds: 0.9,
            },
            {
              stir: 2.4,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["choux de Bruxelles*34"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Poser face coupée",
          line: "Vingt minutes, sans ouvrir la porte et sans remuer.",
          sign: "brun profond, presque noir au bord",
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Décoller et servir",
          line: "À la spatule fine, avec les feuilles croustillantes.",
          do: [
            {
              add: "choux de Bruxelles*24",
              seconds: 1.7,
              done: 0.95,
            },
            {
              sprinkle: "sel",
              seconds: 1,
            },
          ],
          seconds: 7,
        },
      ],
    },
  ],
});
