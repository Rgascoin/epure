import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "volaille",
          label: "1 poulet fermier",
          at: [-0.2, -0.75],
          note: [-0.27, -0.16],
          tall: [-0.02, -0.27],
        },
        {
          food: "beurre",
          label: "40 g de beurre",
          at: [-1.6, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.205],
        },
        {
          food: "citron",
          label: "1 citron",
          at: [-0.5, 0.85],
          note: [-0.08, 0.21],
          tall: [-0.08, 0.3],
        },
        {
          food: "ail",
          label: "6 gousses d’ail",
          at: [0.6, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "oignon",
          label: "1 oignon",
          at: [1.7, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "thym",
          label: "4 brins de thym",
          at: [2.1, -0.5],
          note: [0.1, -0.21],
        },
      ],
      chapters: [
        {
          title: "Poulet rôti au four",
          line: "Une peau sèche, du beurre, et une heure dix de patience.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      stuffing: "aromates",
      chapters: [
        {
          act: "sortir",
          step: "Sécher le poulet",
          line: "Partout, au papier absorbant. Jamais sous l’eau.",
        },
        {
          act: "farcir",
          step: "Garnir l’intérieur",
          line: "Sel, citron, ail écrasé, thym et laurier.",
        },
        {
          act: "beurrer",
          step: "Beurrer et assaisonner",
          line: "Toute la peau, les cuisses, le dessous des ailes. Puis du sel.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      chapters: [
        {
          act: "dos",
          step: "Installer dans le plat",
          line: "Sur l’oignon et l’ail, un fond d’eau dans le plat.",
        },
      ],
    },
    {
      set: "volaille",
      bird: "chapon",
      roast: 0.3,
      chapters: [
        {
          act: "dorer",
          step: "Rôtir en arrosant",
          line: "À 210 °C, 1 h 10. Arrosé deux fois, puis laissé tranquille.",
          sign: "la peau est brune et craque",
          seconds: 7.4,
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
          step: "Vérifier à cœur",
          line: "Au plus épais de la cuisse, sans toucher l’os.",
          sign: "74 °C, et un jus clair",
        },
        {
          act: "reposer",
          step: "Laisser reposer",
          line: "Quinze minutes sous l’aluminium, sans serrer.",
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        {
          pour: "bouillon",
          level: 0.12,
        },
      ],
      chapters: [
        {
          step: "Déglacer et réduire",
          line: "De l’eau chaude, on gratte les sucs, on réduit de moitié.",
          sign: "il nappe la cuillère",
          do: [
            {
              add: "oignons caramélisés*16",
              seconds: 0.9,
            },
            {
              cook: 0.8,
              stir: 3,
              seconds: 3.4,
              reduce: 0.55,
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
          step: "Découper le poulet",
          line: "Les cuisses d’abord, puis les filets le long du bréchet.",
        },
      ],
    },
  ],
});
