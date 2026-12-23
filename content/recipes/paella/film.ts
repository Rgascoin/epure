import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "riz rond",
          label: "320 g de riz bomba",
          at: [-1.8, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "gambas",
          label: "8 gambas",
          at: [-0.2, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.3],
        },
        {
          food: "moules",
          label: "500 g de moules",
          at: [1.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "encornets",
          label: "300 g d’encornets",
          at: [-1.4, -0.5],
          note: [-0.2, -0.1],
        },
        {
          food: "poivron",
          label: "1 poivron rouge",
          at: [-0.1, -0.5],
          note: [0, -0.2],
        },
        {
          food: "fumet safrané",
          label: "1,4 litre de fumet",
          at: [1.1, -0.5],
          note: [0.06, -0.21],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [2.3, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Paella aux fruits de mer",
          line: "Un bon fumet, un riz qu’on ne remue pas, une croûte au fond.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Infuser le safran",
          line: "Émietté dans le fumet frémissant. Dix minutes, tout doucement.",
          do: [
            {
              pour: "fumet safrané",
              level: 0.45,
              seconds: 1.6,
            },
            {
              cook: 0.4,
              stir: 1,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Ouvrir les moules",
          line: "À feu vif, à couvert. Hors du feu dès qu’elles s’ouvrent.",
          do: [
            {
              pour: "eau",
              level: 0.06,
              seconds: 0.7,
            },
            {
              add: "moules*22",
              seconds: 1,
            },
            {
              cook: 0.7,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      chapters: [
        {
          step: "Saisir les crustacés",
          line: "Une minute par face, et on les garde de côté.",
          sign: "tout juste roses",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 0.7,
            },
            {
              add: "gambas*8",
              seconds: 1,
            },
            {
              cook: 0.7,
              seconds: 2.4,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      chapters: [
        {
          step: "Faire revenir l’encornet",
          line: "Dans la même huile, puis le poivron.",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 0.6,
            },
            {
              add: "encornets*20",
              seconds: 0.8,
            },
            {
              add: "poivron*18",
              seconds: 0.8,
            },
            {
              cook: 0.5,
              stir: 2,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      holds: [
        {
          add: "encornets*16",
          done: 0.5,
        },
        {
          add: "poivron*16",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Préparer le sofrito",
          line: "L’ail, la tomate râpée, le paprika. On laisse concentrer.",
          sign: "la tomate fonce et l’huile ressort",
          do: [
            {
              pour: "tomates concassées",
              level: 0.14,
              seconds: 1.1,
            },
            {
              add: "ail*12",
              seconds: 0.6,
            },
            {
              cook: 0.8,
              stir: 3,
              seconds: 2.4,
              reduce: 0.4,
            },
          ],
        },
        {
          step: "Nacrer le riz",
          line: "Une à deux minutes, enrobé de sofrito.",
          sign: "les grains brillent",
          do: [
            {
              add: "riz safrané*200",
              seconds: 1.3,
            },
            {
              cook: 0.85,
              stir: 2,
              seconds: 1.8,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      holds: [
        {
          add: "riz safrané*200",
          done: 0.5,
        },
        {
          add: "encornets*14",
          done: 0.5,
        },
        {
          add: "poivron*14",
          done: 0.6,
        },
      ],
      chapters: [
        {
          step: "Mouiller et étaler",
          line: "Le fumet bouillant d’un coup. On étale, et on n’y touche plus.",
          do: [
            {
              pour: "fumet safrané",
              level: 0.36,
              seconds: 1.7,
            },
            {
              stir: 1,
              seconds: 1.6,
            },
            {
              seconds: 0.8,
            },
          ],
        },
        {
          step: "Cuire sans remuer",
          line: "Dix minutes à feu vif, franchement.",
          do: [
            {
              cook: 0.9,
              seconds: 3.8,
              reduce: 0.45,
            },
          ],
        },
        {
          step: "Poser les fruits de mer",
          line: "Enfoncés à moitié, huit minutes à feu doux.",
          sign: "de petits trous dans le riz",
          do: [
            {
              add: ["gambas*7", "moules ouvertes*10"],
              done: 0.7,
              seconds: 1.4,
            },
            {
              cook: 0.95,
              seconds: 2.8,
              reduce: 0.2,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      chunky: true,
      holds: [
        {
          add: "riz safrané*260",
          done: 0.8,
        },
        {
          add: "encornets*12",
          done: 0.5,
        },
        {
          add: "poivron*12",
          done: 0.6,
        },
        {
          add: "gambas*7",
          done: 0.75,
        },
        {
          add: "moules ouvertes*10",
          done: 0.7,
        },
      ],
      chapters: [
        {
          step: "Laisser reposer",
          line: "Sous un torchon, cinq minutes hors du feu. Puis dans la poêle.",
          do: [
            {
              off: true,
              seconds: 1.4,
            },
            {
              add: "citron*4",
              seconds: 0.9,
            },
            {
              seconds: 2.6,
            },
          ],
        },
      ],
    },
  ],
});
