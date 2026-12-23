import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "magret",
          label: "2 magrets de canard",
          at: [-1.1, 0.85],
          note: [-0.08, 0.21],
          size: 1.35,
          tall: [-0.08, 0.205],
        },
        {
          food: "miel",
          label: "2 c. à soupe de miel",
          at: [0.9, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.3],
        },
        {
          food: "sel",
          label: "Du sel fin",
          at: [2.2, 0.85],
          note: [0.08, 0.21],
          tall: [0.08, 0.205],
        },
        {
          food: "vinaigre de vin",
          label: "3 c. à soupe de Xérès",
          at: [0.4, -0.5],
          note: [0.2, -0.1],
        },
      ],
      chapters: [
        {
          title: "Magret de canard à la poêle",
          line: "Une poêle froide, de la patience, et une peau croustillante.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "magret*2",
        cols: 2,
        on: "planche",
        turn: 0.25,
      },
      chapters: [
        {
          act: "deposer",
          step: "Parer les magrets",
          line: "Le gras qui déborde, le petit nerf blanc. Puis on éponge.",
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "magret*2",
        cols: 2,
        on: "planche",
        turn: 0.25,
        dust: "#fff6e6",
      },
      chapters: [
        {
          act: "saupoudrer",
          step: "Quadriller la peau",
          line: "Un trait tous les centimètres, sans toucher la chair. Et du sel.",
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Cuire côté peau",
          line: "Départ à froid, sans matière grasse. On vide la graisse.",
          sign: "la peau est fine et dorée",
          do: [
            {
              add: "magret*2",
              seconds: 1,
            },
            {
              cook: 0.6,
              seconds: 4,
            },
          ],
        },
        {
          step: "Saisir côté chair",
          line: "On retourne, trois minutes à feu moyen.",
          sign: "50 à 52 °C à cœur",
          do: [
            {
              flip: true,
            },
            {
              cook: 0.8,
              seconds: 2,
            },
          ],
        },
      ],
    },
    {
      set: "fournée",
      batch: {
        what: "magret*2",
        cols: 2,
        on: "planche",
        turn: 0.25,
      },
      baked: 0.75,
      chapters: [
        {
          act: "patienter",
          step: "Laisser reposer",
          line: "Peau dessus, sous une feuille d’aluminium. Autant que la cuisson.",
        },
      ],
    },
    {
      set: "casserole",
      chapters: [
        {
          step: "Faire la sauce",
          line: "Le miel bulle une minute, puis le vinaigre et l’eau.",
          sign: "sirupeuse",
          do: [
            {
              pour: "miel tiède",
              level: 0.08,
              seconds: 1.1,
            },
            {
              cook: 0.4,
              stir: 1,
              seconds: 1.6,
            },
            {
              pour: "vinaigre de vin",
              level: 0.16,
              seconds: 1.1,
            },
            {
              cook: 0.7,
              stir: 2,
              seconds: 2.6,
              reduce: 0.6,
              blend: "#8f4e1c",
            },
          ],
        },
      ],
    },
    {
      set: "assiette",
      chapters: [
        {
          step: "Trancher et servir",
          line: "En biais, peau contre la planche, en tranches de 1 cm.",
          do: [
            {
              add: "tranches de magret*9",
              seconds: 1.7,
            },
            {
              add: "jeunes épinards*12",
              seconds: 0.8,
            },
            {
              sprinkle: "sel",
              seconds: 0.9,
            },
            {
              seconds: 1.8,
            },
          ],
        },
      ],
    },
  ],
});
