import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "patate douce",
          label: "500 g de patate douce",
          at: [-1.8, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "chou-fleur",
          label: "500 g de chou-fleur",
          at: [-0.1, 0.85],
          note: [0, 0.23],
          tall: [0, 0.3],
        },
        {
          food: "pois chiches",
          label: "240 g de pois chiches",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "lait de coco",
          label: "40 cl de lait de coco",
          at: [-1.6, -0.5],
          note: [-0.2, -0.1],
          size: 1.2,
        },
        {
          food: "épinard",
          label: "100 g d’épinards",
          at: [0, -0.5],
          note: [0, -0.21],
        },
        {
          food: "épices",
          label: "coriandre, curcuma, piment",
          at: [1.6, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Curry de légumes au lait de coco",
          line: "Une cocotte, et chaque légume qui entre à son heure.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre les oignons",
          line: "Le cumin grésille d’abord. Puis les oignons, dix minutes.",
          sign: "dorés sur les bords",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "graines d’épices*40",
              seconds: 0.9,
            },
            {
              add: "oignon*46",
              seconds: 1.3,
            },
            {
              cook: 0.66,
              stir: 2,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Griller les épices",
          line: "Ail, gingembre, poudres et concentré : deux minutes.",
          sign: "l’huile devient orange",
          do: [
            {
              add: ["ail*9", "gingembre*10", "concentré de tomate*4"],
              seconds: 1,
            },
            {
              sprinkle: "épices",
              seconds: 1,
            },
            {
              cook: 0.74,
              stir: 1.8,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#ecc070",
      chunky: true,
      holds: [
        {
          pour: "lait de coco",
          level: 0.36,
        },
        {
          add: "oignon*16",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Mijoter la patate douce",
          line: "Lait de coco, un peu d’eau. Dix minutes à couvert.",
          do: [
            {
              pour: "eau",
              level: 0.38,
              seconds: 2,
            },
            {
              add: "patate douce*22",
              seconds: 1.4,
            },
            {
              cook: 0.5,
              stir: 1,
              seconds: 3,
            },
          ],
        },
        {
          step: "Ajouter chou-fleur et pois chiches",
          line: "Encore un quart d’heure, en remuant une ou deux fois.",
          sign: "la sauce nappe la cuillère",
          do: [
            {
              add: ["chou-fleur*9", "pois chiches*30"],
              seconds: 1.6,
            },
            {
              cook: 0.75,
              stir: 1.2,
              seconds: 3.6,
            },
          ],
        },
        {
          step: "Finir aux épinards",
          line: "Par poignées, deux minutes. Garam masala et citron vert.",
          sign: "tombés, mais vert vif",
          do: [
            {
              add: "jeunes épinards*26",
              seconds: 1.4,
            },
            {
              cook: 0.8,
              stir: 2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#ecc070",
      chunky: true,
      chapters: [
        {
          step: "Servir",
          line: "Avec le riz basmati, de la coriandre et du citron vert.",
          do: [
            {
              add: ["patate douce*13", "chou-fleur*6", "pois chiches*22"],
              seconds: 1.6,
              done: 0.7,
            },
            {
              pour: "lait de coco",
              level: 0.24,
              seconds: 2,
            },
            {
              add: "jeunes épinards*8",
              seconds: 0.9,
              done: 0.5,
            },
            {
              add: ["persil*8", "citron vert*2"],
              seconds: 1,
            },
          ],
          seconds: 8.2,
        },
      ],
    },
  ],
});
