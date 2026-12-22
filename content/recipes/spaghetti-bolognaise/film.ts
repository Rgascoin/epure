import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin rouge",
          label: "10 cl de vin rouge",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "bœuf haché",
          label: "500 g de bœuf haché",
          at: [-1.3, 0.85],
          note: [-0.08, 0.21],
          size: 1.2,
          tall: [-0.08, 0.205],
        },
        {
          food: "carotte",
          label: "1 carotte",
          at: [0.4, 0.85],
          note: [0.02, 0.2],
          size: 0.85,
          tall: [0.02, 0.3],
        },
        {
          food: "spaghetti",
          label: "400 g de spaghetti",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          size: 1.1,
          tall: [0.08, 0.205],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
          tall: [0, -0.16],
        },
        {
          food: "tomates concassées",
          label: "400 g de tomates",
          at: [0.5, -0.5],
          note: [0.03, -0.21],
        },
        {
          food: "céleri",
          label: "1 branche de céleri",
          at: [1.7, -0.5],
          note: [0.2, -0.1],
          size: 0.85,
        },
      ],
      chapters: [
        {
          title: "Spaghetti à la bolognaise",
          line: "Une viande bien saisie, et une heure à feu très doux.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Faire revenir les légumes",
          line: "Oignon, carotte, céleri, douze à quinze minutes.",
          sign: "ils s’écrasent sous la cuillère",
          do: [
            {
              pour: "huile",
              level: 0.04,
              seconds: 1.4,
            },
            {
              add: ["oignon*24", "carotte*12", "céleri*22"],
              seconds: 1.4,
            },
            {
              cook: 0.6,
              stir: 1.8,
              seconds: 3,
            },
          ],
        },
        {
          step: "Saisir la viande",
          line: "À feu vif, trois minutes sans y toucher, puis on émiette.",
          sign: "bien brune dessous",
          do: [
            {
              add: "bœuf haché*36",
              seconds: 1.4,
            },
            {
              cook: 1,
              stir: 1.6,
              seconds: 3.2,
            },
          ],
        },
        {
          step: "Déglacer au vin rouge",
          line: "On gratte les sucs, on réduit, puis le concentré.",
          do: [
            {
              pour: "vin rouge",
              level: 0.3,
              seconds: 1.7,
            },
            {
              add: "concentré de tomate*5",
              seconds: 0.7,
            },
            {
              reduce: 0.4,
              stir: 1.6,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      colour: "#b8442a",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.12,
        },
        {
          add: "bœuf haché*32",
          done: 0.95,
        },
        {
          add: "carotte*8",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Mijoter à feu doux",
          line: "Tomates, laurier, et près d’une heure à demi couvert.",
          sign: "épaisse, presque confite",
          do: [
            {
              pour: "tomates concassées",
              level: 0.68,
              seconds: 2.4,
            },
            {
              add: "thym*2",
              seconds: 0.6,
            },
            {
              cook: 1,
              reduce: 0.8,
              stir: 1.2,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.58,
        },
      ],
      chapters: [
        {
          step: "Cuire les spaghetti",
          line: "Une minute de moins que sur le paquet.",
          do: [
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              add: "spaghetti*44",
              seconds: 1.5,
            },
            {
              cook: 0.7,
              stir: 1.4,
              seconds: 2.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      colour: "#963018",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.4,
        },
        {
          add: "bœuf haché*22",
          done: 1,
        },
      ],
      chapters: [
        {
          step: "Lier pâtes et sauce",
          line: "Une minute, avec un peu d’eau de cuisson et du parmesan.",
          sign: "les pâtes brillent",
          do: [
            {
              add: "spaghetti*40",
              seconds: 1.5,
              done: 1,
            },
            {
              add: "parmesan*20",
              seconds: 0.8,
            },
            {
              cook: 1,
              stir: 2.4,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#963018",
      chapters: [
        {
          step: "Servir",
          line: "Le reste du parmesan, et un tour de poivre.",
          do: [
            {
              add: "spaghetti*34",
              seconds: 1.4,
              done: 1,
            },
            {
              pour: "tomates concassées",
              level: 0.16,
              seconds: 1.5,
            },
            {
              add: "bœuf haché*20",
              seconds: 1,
              done: 1,
            },
            {
              add: ["parmesan*30", "basilic*5"],
              seconds: 1,
            },
          ],
          seconds: 7.8,
        },
      ],
    },
  ],
});
