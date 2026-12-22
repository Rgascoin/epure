import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "veau",
          label: "1,5 kg de veau",
          at: [-1.5, 0.85],
          note: [-0.08, 0.21],
          size: 1.15,
        },
        {
          food: "carotte",
          label: "2 carottes",
          at: [0.75, 0.85],
          note: [0.08, 0.21],
          n: 2,
        },
        {
          food: "crème",
          label: "20 cl de crème épaisse",
          at: [-1.35, -0.5],
          note: [-0.16, -0.12],
        },
        {
          food: "oignons grelots",
          at: [-0.1, -0.5],
          size: 0.8,
        },
        {
          food: "champignons de Paris",
          label: "250 g de champignons",
          at: [1.35, -0.5],
          note: [0.2, -0.1],
          size: 0.9,
        },
        {
          food: "œuf",
          n: 2,
          label: "2 jaunes d’œufs",
          at: [2.5, 0.75],
          note: [0.02, 0.2],
        },
      ],
      chapters: [
        {
          title: "Blanquette de veau",
          line: "Rien ne dore ici : tout reste blanc, tendre et nappé.",
        },
      ],
    },
    {
      set: "casserole",
      holds: [
        {
          pour: "eau",
          level: 0.62,
        },
      ],
      chapters: [
        {
          step: "Blanchir le veau",
          line: "Départ à l’eau froide. Deux bouillons, puis on égoutte et on rince.",
          do: [
            {
              add: "veau*18",
              seconds: 1.5,
            },
            {
              cook: 0.66,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      holds: [
        {
          pour: "eau de cuisson",
          level: 0.6,
        },
        {
          add: "veau*14",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Lancer le bouillon",
          line: "Carottes, poireau, céleri, oignon. Une heure et demie, tout doucement.",
          sign: "le couteau entre sans forcer",
          do: [
            {
              add: ["tronçons de carotte*9", "poireau*8"],
              seconds: 1.3,
            },
            {
              add: "thym*3",
              seconds: 0.7,
            },
            {
              cook: 0.7,
              stir: 1,
              seconds: 4.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Cuire la garniture",
          line: "Grelots et champignons, avec du beurre et une louche de bouillon.",
          sign: "brillants, sans couleur",
          do: [
            {
              add: "beurre*4",
              seconds: 0.8,
            },
            {
              add: "oignons grelots*16",
              seconds: 1.1,
            },
            {
              pour: "bouillon",
              level: 0.45,
              seconds: 1.9,
            },
            {
              add: "champignons de Paris*11",
              seconds: 1,
            },
            {
              cook: 0.5,
              reduce: 0.1,
              stir: 1,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.06,
        },
      ],
      chapters: [
        {
          step: "Faire un roux blanc",
          line: "Deux minutes au fouet : il mousse, mais reste pâle.",
          do: [
            {
              add: "farine",
              seconds: 1.2,
            },
            {
              blend: "#f6e4ae",
              cook: 0.5,
              stir: 2,
              seconds: 3.8,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      tool: "fouet",
      colour: "#f4e3b0",
      holds: [
        {
          pour: "beurre fondu",
          level: 0.08,
        },
      ],
      chapters: [
        {
          step: "Mouiller au bouillon",
          line: "Petit à petit, en fouettant. Puis dix minutes à frémir.",
          sign: "elle nappe la cuillère",
          do: [
            {
              pour: "eau de cuisson",
              level: 0.42,
              seconds: 2.6,
              blend: "#f3e2b2",
            },
            {
              cook: 0.6,
              stir: 2,
              seconds: 4,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      colour: "#f3e2b2",
      chunky: true,
      holds: [
        {
          pour: "crème",
          level: 0.44,
        },
      ],
      chapters: [
        {
          step: "Réunir le tout",
          line: "Viande, carottes et garniture, juste sous le frémissement.",
          do: [
            {
              add: "veau*15",
              seconds: 1.2,
              done: 0.8,
            },
            {
              add: ["tronçons de carotte*9", "champignons de Paris*7", "oignons grelots*8"],
              seconds: 1.3,
              done: 0.3,
            },
            {
              cook: 0.5,
              reduce: 0.84,
              stir: 1,
              seconds: 3.4,
            },
          ],
        },
        {
          step: "Lier hors du feu",
          line: "Crème, jaunes et citron, détendus d’un peu de sauce. Plus de bouillon.",
          sign: "épaisse et brillante",
          do: [
            {
              off: true,
            },
            {
              pour: "crème",
              level: 0.42,
              seconds: 2.1,
              blend: "#f8ecc6",
            },
            {
              stir: 1.4,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#f8ecc6",
      chapters: [
        {
          title: "À table",
          line: "Avec un riz blanc, tout simplement.",
          seconds: 7.6,
          do: [
            {
              pour: "crème",
              level: 0.42,
              seconds: 2.4,
            },
            {
              add: "veau*9",
              seconds: 1,
            },
            {
              add: ["tronçons de carotte*7", "champignons de Paris*4", "oignons grelots*4"],
              seconds: 1.1,
              done: 0.3,
            },
            {
              add: "persil*8",
            },
          ],
        },
      ],
    },
  ],
});
