import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "vin blanc",
          label: "20 cl de vin blanc",
          at: [-2.75, -0.45],
          note: [0.23, -0.02],
          tall: [0.02, -0.27],
        },
        {
          food: "jarret",
          label: "4 tranches de jarret",
          at: [-1.2, 0.85],
          note: [-0.08, 0.21],
          size: 1.3,
          tall: [-0.08, 0.205],
        },
        {
          food: "tomates concassées",
          label: "400 g de tomates",
          at: [0.7, 0.85],
          note: [0.03, 0.21],
          tall: [0.03, 0.3],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [2, 0.85],
          note: [0.08, 0.21],
          n: 1,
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
          food: "céleri",
          label: "1 branche de céleri",
          at: [0.6, -0.5],
          note: [0.05, -0.21],
        },
        {
          food: "persil",
          label: "du persil",
          at: [1.8, -0.5],
          note: [0.2, -0.1],
          size: 0.8,
        },
      ],
      chapters: [
        {
          title: "Osso buco à la milanaise",
          line: "Du jarret, un braisage lent, et une gremolata vive.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Saisir la viande",
          line: "Farinée, dans l’huile et le beurre : quatre minutes par face.",
          sign: "une croûte bien brune",
          do: [
            {
              pour: "huile",
              level: 0.03,
              seconds: 1.5,
            },
            {
              add: "jarret*5",
              seconds: 1.2,
            },
            {
              cook: 1,
              seconds: 3.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire suer les légumes",
          line: "Oignon, carotte, céleri, dans la même cocotte.",
          sign: "l’oignon est translucide",
          do: [
            {
              pour: "huile",
              level: 0.02,
              seconds: 1.3,
            },
            {
              add: ["oignon*26", "carotte*12", "céleri*20"],
              seconds: 1.4,
            },
            {
              cook: 0.5,
              stir: 1.8,
              seconds: 3,
            },
          ],
        },
        {
          step: "Déglacer au vin blanc",
          line: "On gratte les sucs, et on laisse réduire de moitié.",
          do: [
            {
              pour: "vin blanc",
              level: 0.16,
              seconds: 1.8,
            },
            {
              cook: 0.55,
              reduce: 0.5,
              stir: 1.4,
              seconds: 2.6,
            },
          ],
        },
      ],
    },
    {
      set: "casserole",
      chunky: true,
      colour: "#cf5f38",
      holds: [
        {
          pour: "tomates concassées",
          level: 0.08,
        },
        {
          add: "oignon*16",
          done: 0.6,
        },
        {
          add: "carotte*8",
          done: 0.5,
        },
      ],
      chapters: [
        {
          step: "Mouiller et ranger",
          line: "Tomates, bouillon, laurier, puis la viande à plat.",
          sign: "le liquide aux deux tiers",
          do: [
            {
              pour: "tomates concassées",
              level: 0.3,
              seconds: 2.2,
            },
            {
              add: "jarret*4",
              seconds: 1.2,
              done: 0.9,
            },
            {
              seconds: 1.4,
            },
          ],
        },
        {
          step: "Braiser au four",
          line: "À couvert, à 160 °C, près de deux heures.",
          sign: "elle se détache de l’os",
          do: [
            {
              cook: 1,
              blend: "#b9532e",
              reduce: 0.85,
              seconds: 4.4,
            },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      chapters: [
        {
          step: "Hacher la gremolata",
          line: "Le zeste, l’ail et le persil, hachés ensemble.",
          do: [
            {
              add: ["persil*50", "zeste*34", "ail*14"],
              seconds: 1.6,
            },
            {
              stir: 1.4,
              seconds: 2.2,
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      colour: "#b9532e",
      chapters: [
        {
          step: "Parsemer et servir",
          line: "La viande dans sa sauce, la gremolata dessus.",
          do: [
            {
              add: "jarret*3",
              seconds: 1,
              done: 1,
            },
            {
              pour: "tomates concassées",
              level: 0.3,
              seconds: 2,
            },
            {
              add: ["persil*16", "zeste*14", "ail*5"],
              seconds: 1,
            },
          ],
          seconds: 7.8,
        },
      ],
    },
  ],
});
