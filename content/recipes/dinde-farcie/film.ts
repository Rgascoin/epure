import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      room: "cream",
      items: [
        {
          food: "volaille",
          label: "une dinde fermière",
          at: [-0.2, -0.75],
          note: [-0.29, -0.16],
          tall: [-0.02, -0.28],
        },
        { food: "chair à saucisse", label: "400 g de chair", at: [-1.75, 0.95], note: [-0.08, 0.17], tall: [0, 0.17] },
        { food: "marron", label: "300 g de marrons", at: [-0.6, 1.05], note: [-0.04, 0.23], tall: [0, 0.25] },
        { food: "pain", label: "100 g de pain rassis", at: [0.6, 1.05], note: [0.03, 0.19], tall: [0.02, 0.17] },
        {
          food: "échalote",
          label: "2 échalotes",
          n: 2,
          size: 0.65,
          at: [1.7, 0.95],
          note: [0.12, 0.19],
          tall: [0, 0.24],
        },
        { food: "beurre", label: "80 g de beurre", at: [1.95, -0.35], note: [0.17, -0.12], tall: [-0.01, -0.19] },
      ],
      chapters: [
        { title: "Dinde farcie aux marrons", line: "Une farce au pain et aux marrons, trois heures de four doux." },
      ],
    },
    {
      set: "saladier",
      room: "sky",
      chapters: [
        {
          step: "Tremper le pain",
          line: "La mie gonfle dix minutes dans le lait tiède, puis se presse.",
          do: [{ add: "pain*26" }, { pour: "lait", level: 0.14 }, { cook: 0.1, seconds: 1.6 }],
        },
      ],
    },
    {
      set: "sauteuse",
      room: "ochre",
      chapters: [
        {
          step: "Faire suer les échalotes",
          line: "Cinq minutes dans le beurre, à feu moyen, sans les colorer.",
          sign: "translucides, pas dorées",
          do: [
            { pour: "beurre fondu", level: 0.09, seconds: 1.6 },
            { add: "échalote*46" },
            { cook: 0.42, stir: 1.4, seconds: 3.8 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      room: "sky",
      tool: "spatule",
      chapters: [
        {
          step: "Mélanger la farce",
          line: "La chair, le pain, les échalotes, l’œuf. Les marrons en dernier.",
          do: [
            { add: ["chair à saucisse*26", "pain*12"] },
            { add: ["échalote*14", "œuf*1"] },
            { sprinkle: "persil" },
            { stir: 1.3, seconds: 2.2 },
            { add: "marron*12" },
            { stir: 0.6, seconds: 1.5 },
          ],
        },
      ],
    },
    {
      set: "volaille",
      bird: "dinde",
      stuffing: "farce",
      room: "sage",
      chapters: [
        {
          step: "Farcir sans tasser",
          act: "farcir",
          line: "Au dernier moment, et aux trois quarts seulement : la farce gonfle.",
        },
        {
          step: "Brider la dinde",
          act: "brider",
          line: "Les pilons attachés ensemble, les ailerons repliés sous le dos.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "dinde",
      chapters: [
        {
          step: "Beurrer et enfourner",
          act: "couvert",
          line: "À 170 °C, la poitrine sous l’aluminium, un verre d’eau au fond.",
        },
        {
          step: "Dorer en arrosant",
          act: "dorer",
          line: "Sans l’aluminium. Une cuillère de jus toutes les demi-heures.",
          sign: "brun doré, tendue et brillante",
        },
      ],
    },
    {
      set: "volaille",
      bird: "dinde",
      stuffing: "farce",
      roast: 1,
      room: "cream",
      chapters: [
        {
          step: "Vérifier à 74 °C",
          act: "sonder",
          line: "Au plus épais de la cuisse, puis au centre de la farce.",
          sign: "74 °C aux deux endroits",
        },
        {
          step: "Laisser reposer",
          act: "reposer",
          line: "Une demi-heure sous l’aluminium, avant de la découper.",
        },
      ],
    },
    {
      set: "casserole",
      room: "ochre",
      chapters: [
        {
          step: "Déglacer",
          line: "Le bouillon décolle les sucs du plat. Cinq minutes de frémissement.",
          do: [
            { pour: "bouillon", level: 0.42 },
            { blend: "#8a4a1c", stir: 1.6, cook: 0.7, seconds: 3 },
          ],
        },
        {
          step: "Lier le jus",
          line: "La fécule délayée dans l’eau froide, et une minute d’ébullition.",
          sign: "il nappe la cuillère",
          do: [
            { pour: "eau", level: 0.02, seconds: 1.8 },
            { stir: 1.4, cook: 0.8, blend: "#7a3f18", seconds: 2.6 },
          ],
        },
      ],
    },
    {
      set: "volaille",
      bird: "dinde",
      roast: 1,
      room: "rose",
      chapters: [
        {
          step: "Découper et servir",
          act: "decouper",
          line: "Les cuisses, puis les blancs en tranches d’un centimètre.",
        },
      ],
    },
  ],
});
