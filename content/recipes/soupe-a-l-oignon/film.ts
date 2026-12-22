import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin blanc",
          label: "15 cl de vin blanc",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "oignon",
          label: "1 kg d’oignons",
          at: [-1, 0.85],
          note: [-0.08, 0.21],
          n: 3,
          tall: [-0.08, 0.205],
        },
        {
          food: "baguette",
          label: "12 tranches de pain",
          at: [1, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [2.7, 0.85],
          note: [0.08, 0.21],
          size: 0.85,
          tall: [0.08, 0.205],
        },
        {
          food: "bouillon",
          label: "1,2 l de bouillon",
          at: [-0.7, -0.5],
          note: [-0.2, -0.1],
          tall: [-0.02, -0.15],
        },
        {
          food: "comté",
          label: "200 g de comté",
          at: [0.8, -0.5],
          note: [0.05, -0.2],
          tall: [0.05, -0.22],
        },
        {
          food: "thym",
          at: [2, -0.5],
        },
      ],
      chapters: [
        {
          title: "Soupe à l’oignon gratinée",
          line: "Un kilo d’oignons, et trois quarts d’heure de patience.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire fondre à couvert",
          line: "Beurre, huile, sel : dix minutes sous le couvercle.",
          sign: "ils s’affaissent",
          do: [
            {
              add: "beurre*8",
              seconds: 0.8,
            },
            {
              pour: "beurre fondu",
              level: 0.03,
              seconds: 1.2,
            },
            {
              add: "oignon*80",
              seconds: 1.6,
            },
            {
              cook: 0.35,
              stir: 1.4,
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
          add: "oignons caramélisés*80",
        },
      ],
      chapters: [
        {
          step: "Caraméliser lentement",
          line: "Trois quarts d’heure, en grattant le fond toutes les cinq minutes.",
          sign: "brun doré, presque confits",
          do: [
            {
              cook: 1,
              stir: 3,
              seconds: 4.8,
            },
          ],
        },
        {
          step: "Singer et déglacer",
          line: "La farine, deux minutes, puis le vin blanc.",
          sign: "il s’est presque évaporé",
          do: [
            {
              sprinkle: "farine",
              seconds: 1,
            },
            {
              pour: "vin blanc",
              level: 0.13,
              seconds: 1.7,
            },
            {
              reduce: 0.35,
              stir: 1.6,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#b0713a",
      chunky: true,
      holds: [
        {
          pour: "bouillon",
          level: 0.1,
        },
        {
          add: "oignons caramélisés*90",
          done: 0.9,
        },
      ],
      chapters: [
        {
          step: "Mijoter le bouillon",
          line: "Avec le thym et le laurier, vingt-cinq minutes.",
          do: [
            {
              pour: "bouillon",
              level: 0.5,
              seconds: 2.6,
            },
            {
              add: "thym*3",
              seconds: 0.7,
            },
            {
              cook: 1,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["baguette*15"],
        cover: "nu",
      },
      chapters: [
        {
          step: "Griller le pain",
          line: "À 200 °C, dix minutes, puis frottées d’ail.",
          sign: "dorées et dures",
        },
      ],
    },
    {
      set: "assiette",
      colour: "#a9682f",
      chapters: [
        {
          step: "Remplir les bols",
          line: "La soupe bien chaude, trois tranches de pain, et du comté par-dessus.",
          do: [
            {
              pour: "bouillon",
              level: 0.6,
              seconds: 2.3,
            },
            {
              add: "oignons caramélisés*24",
              seconds: 0.8,
            },
            {
              add: "baguette*4",
              seconds: 0.8,
              done: 0.7,
            },
            {
              add: "comté*90",
              seconds: 1.2,
              done: 0.4,
            },
            {
              seconds: 1,
            },
          ],
        },
      ],
    },
    {
      set: "four",
      contents: {
        under: ["baguette*14"],
        cover: "gratin",
        colour: "#ecc987",
      },
      chapters: [
        {
          step: "Gratiner sous le gril",
          line: "À quinze centimètres du gril, sans quitter la porte des yeux.",
          sign: "ça bouillonne, brun par endroits",
        },
      ],
    },
  ],
});
