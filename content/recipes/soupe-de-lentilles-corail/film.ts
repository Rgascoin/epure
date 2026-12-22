import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "lentilles corail",
          label: "250 g de lentilles corail",
          at: [-1.4, 0.85],
          note: [-0.08, 0.21],
          size: 1.05,
        },
        {
          food: "carotte",
          at: [0.75, 0.85],
        },
        {
          food: "citron",
          label: "½ citron",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          n: 1,
        },
        {
          food: "lait de coco",
          label: "20 cl de lait de coco",
          at: [-1.35, -0.5],
          note: [-0.2, -0.1],
          size: 1.15,
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [0, -0.5],
          note: [0.02, -0.2],
        },
        {
          food: "épices",
          label: "2 c. à café de cumin",
          at: [1.35, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Soupe de lentilles corail",
          line: "Pas de trempage, vingt minutes, et une huile rouge pour finir.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre l’oignon",
          line: "Avec la carotte et une pincée de sel, huit minutes.",
          sign: "l’oignon blondit au bord",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.6,
            },
            {
              add: ["oignon*32", "carotte*14"],
              seconds: 1.3,
            },
            {
              cook: 0.64,
              stir: 1.8,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Chauffer les épices",
          line: "Ail, gingembre, cumin. Puis la tomate, écrasée contre le fond.",
          sign: "une couleur brique",
          do: [
            {
              add: ["ail*10", "gingembre*10"],
              seconds: 0.9,
            },
            {
              sprinkle: "cacao",
              seconds: 0.9,
            },
            {
              add: "concentré de tomate*7",
              seconds: 0.9,
            },
            {
              cook: 0.72,
              stir: 1.8,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "bouillon",
          level: 0.46,
        },
        {
          add: "carotte*12",
          done: 0.6,
        },
        {
          add: "oignon*14",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Cuire les lentilles",
          line: "Lentilles et eau. On écume, puis vingt minutes à demi couvert.",
          sign: "elles ont perdu leur forme",
          do: [
            {
              add: "lentilles corail*190",
              seconds: 1.8,
            },
            {
              cook: 0.72,
              stir: 1.6,
              seconds: 4.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "mixeur",
      colour: "#dc9546",
      holds: [
        {
          pour: "bouillon",
          level: 0.44,
        },
      ],
      chapters: [
        {
          step: "Mixer",
          line: "Hors du feu, avec le lait de coco.",
          sign: "lisse, comme une crème épaisse",
          do: [
            {
              pour: "lait de coco",
              level: 0.52,
              seconds: 2,
            },
            {
              blend: "#e6a95c",
              cook: 0.4,
              stir: 5,
              seconds: 5,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "huile",
          level: 0.07,
        },
      ],
      chapters: [
        {
          step: "Préparer l’huile au paprika",
          line: "L’huile à peine chaude, puis le paprika et le piment, hors du feu.",
          sign: "rouge orangé en quelques secondes",
          do: [
            {
              cook: 0.3,
              seconds: 1.8,
            },
            {
              off: true,
            },
            {
              sprinkle: "cacao",
              seconds: 1,
            },
            {
              blend: "#cc5a24",
              stir: 1.4,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#e6a95c",
      chapters: [
        {
          step: "Finir au citron",
          line: "Le jus de citron, un filet d’huile rouge, de la coriandre.",
          do: [
            {
              pour: "bouillon",
              level: 0.66,
              seconds: 2.6,
            },
            {
              pour: "huile au paprika",
              level: 0.7,
              seconds: 2.3,
              swirl: true,
            },
            {
              add: "persil*10",
              seconds: 1,
            },
          ],
          seconds: 8.4,
        },
      ],
    },
  ],
});
