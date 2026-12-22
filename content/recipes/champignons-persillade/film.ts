import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "champignons de Paris",
          label: "600 g de champignons",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
        },
        {
          food: "ail",
          label: "2 gousses d’ail",
          at: [0.55, 0.85],
          note: [0.08, 0.21],
        },
        {
          food: "persil",
          label: "15 g de persil",
          at: [1.8, 0.85],
          note: [0.08, 0.21],
          size: 0.8,
          tall: [0.01, 0.27],
        },
        {
          food: "graisse de canard",
          label: "30 g de graisse de canard",
          at: [-0.7, -0.5],
          note: [-0.2, -0.12],
        },
        {
          food: "beurre",
          label: "15 g de beurre",
          at: [1, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Champignons en persillade",
          line: "Une poêle très chaude, de la place, et une minute de persillade.",
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Hacher la persillade",
          line: "L’ail et le persil ensemble, bien secs. À la fin, tout va très vite.",
          do: [
            {
              add: "persil*60",
              seconds: 1.5,
            },
            {
              add: "ail*26",
              seconds: 1.2,
            },
            {
              stir: 1.4,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir la première fournée",
          line: "La moitié seulement, en une couche. Trois minutes sans y toucher.",
          sign: "dorés de partout",
          do: [
            {
              pour: "graisse de canard",
              level: 0.03,
              seconds: 1.7,
            },
            {
              cook: 0.2,
              seconds: 0.7,
            },
            {
              add: "champignons de Paris*18",
              seconds: 1.4,
            },
            {
              cook: 0.75,
              seconds: 2.4,
            },
            {
              cook: 1,
              stir: 1.8,
              seconds: 3.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Saisir la seconde fournée",
          line: "Même poêle, même feu. Le sel seulement à la fin.",
          do: [
            {
              pour: "graisse de canard",
              level: 0.03,
              seconds: 1.6,
            },
            {
              add: "champignons de Paris*18",
              seconds: 1.3,
            },
            {
              cook: 1,
              stir: 1.6,
              seconds: 4,
            },
            {
              sprinkle: "sel",
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          add: "champignons de Paris*27",
          done: 0.98,
        },
      ],
      chapters: [
        {
          step: "Finir à la persillade",
          line: "Le beurre mousse, la persillade tombe. Une minute, pas plus.",
          sign: "l’ail sent bon, sans colorer",
          do: [
            {
              add: "beurre*4",
              seconds: 0.9,
            },
            {
              cook: 1,
              seconds: 1.1,
            },
            {
              add: ["persil*44", "ail*16"],
              seconds: 1.2,
            },
            {
              cook: 1,
              stir: 2,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          title: "À table",
          line: "Aussitôt, avec un magret ou une omelette.",
          seconds: 7.6,
          do: [
            {
              add: "champignons de Paris*22",
              seconds: 1.6,
            },
            {
              add: ["persil*16", "ail*5"],
              seconds: 1.1,
            },
            {
              sprinkle: "poivre",
              seconds: 1.4,
            },
          ],
        },
      ],
    },
  ],
});
