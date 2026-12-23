import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "volaille",
          label: "1 pintade fermière",
          at: [-0.2, -0.75],
          note: [-0.27, -0.16],
          tall: [-0.02, -0.27],
        },
        {
          food: "marron",
          label: "400 g de marrons",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "échalote",
          label: "6 échalotes",
          at: [-0.1, 0.85],
          note: [-0.08, 0.21],
          n: 3,
          tall: [-0.08, 0.3],
        },
        {
          food: "beurre",
          label: "60 g de beurre",
          at: [1.5, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "vin blanc",
          label: "10 cl de vin blanc",
          at: [2.4, -0.8],
          note: [0.16, -0.2],
          tall: [-0.02, -0.3],
        },
      ],
      chapters: [
        {
          title: "Pintade aux marrons",
          line: "Du beurre sous la peau, des marrons dans le jus.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      chapters: [
        {
          act: "beurrer",
          step: "Beurrer sous la peau",
          line: "Beurre et thym poussés sous les blancs, puis étalés du dehors.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      roast: 0.35,
      chapters: [
        {
          act: "couvert",
          step: "Enfourner avec les échalotes",
          line: "Dorée en cocotte, puis au four à 190 °C, sur le dos.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      roast: 0.6,
      chapters: [
        {
          act: "dorer",
          step: "Ajouter les marrons",
          line: "Autour d’elle, roulés dans le jus. Vingt à vingt-cinq minutes encore.",
          sign: "dorée, elle grésille",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      roast: 1,
      chapters: [
        {
          act: "sonder",
          step: "Contrôler à 74 °C",
          line: "Au plus épais de la cuisse, sans toucher l’os.",
          sign: "le jus perle, bien clair",
        },
        {
          act: "reposer",
          step: "Laisser reposer",
          line: "Dix minutes sous l’aluminium.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Glacer les marrons",
          line: "Au beurre, avec les échalotes, dans les sucs de la cocotte.",
          sign: "brillants",
          do: [
            {
              add: "beurre*6",
              seconds: 0.7,
            },
            {
              add: ["marron*26", "échalote*14"],
              seconds: 1.2,
            },
            {
              cook: 0.8,
              stir: 3,
              seconds: 3,
            },
          ],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "bouillon",
          level: 0.1,
        },
        {
          add: "marron*12",
          done: 0.8,
        },
      ],
      chapters: [
        {
          step: "Déglacer le jus",
          line: "Le vin blanc réduit de moitié, puis le reste du bouillon.",
          do: [
            {
              cook: 0.8,
              stir: 2,
              seconds: 3,
              reduce: 0.6,
            },
          ],
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      roast: 1,
      chapters: [
        {
          act: "decouper",
          step: "Découper en six morceaux",
          line: "Les cuisses, les pilons, puis les blancs le long du bréchet.",
        },
      ],
    },
  ],
});
