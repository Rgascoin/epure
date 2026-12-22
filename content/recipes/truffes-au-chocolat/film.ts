import { defineFilm } from "@/lib/film/script";

const ganache = "#43230f";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "chocolat", label: "250 g de chocolat noir", at: [-1.05, 0.7, 0.2], size: 1.25, note: [-0.12, 0.2] },
        { food: "crème", label: "12,5 cl de crème entière", at: [0.75, -0.65], size: 1.2, note: [0.24, -0.14] },
        { food: "beurre", label: "25 g de beurre doux", at: [-0.75, -0.55], size: 1.2, note: [-0.22, -0.16] },
        { food: "cacao", label: "40 g de cacao non sucré", at: [1.05, 0.75], note: [0.12, 0.2] },
      ],
      chapters: [
        { title: "Truffes au chocolat", line: "Trente truffes, quatre ingrédients, et surtout de la patience." },
      ],
    },
    {
      set: "planche",
      food: "chocolat",
      chop: true,
      chapters: [
        { step: "Hacher le chocolat", line: "Au couteau, en morceaux réguliers : ils fondront tous ensemble." },
      ],
    },
    {
      set: "casserole",
      holds: [{ pour: "crème", level: 0.42 }],
      chapters: [
        {
          step: "Chauffer la crème",
          line: "Sur feu moyen, et hors du feu avant l’ébullition.",
          sign: "de petites bulles au bord",
          do: [{ cook: 0.5, seconds: 3.6 }],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      holds: [{ add: "chocolat*90" }],
      chapters: [
        {
          step: "Émulsionner",
          line: "La crème en trois fois, à la spatule, en petits cercles depuis le centre.",
          sign: "lisse, brillante, un peu élastique",
          do: [
            { pour: "crème", level: 0.42 },
            { blend: ganache, stir: 3, seconds: 4.4 },
          ],
        },
        {
          step: "Lier au beurre",
          line: "Quand la ganache est juste tiède, le beurre mou.",
          sign: "le beurre a disparu",
          do: [{ add: "beurre*5" }, { blend: "#3a1e0d", stir: 2.4, seconds: 3.6 }],
        },
      ],
    },
    {
      set: "frigo",
      holds: "saladier",
      colour: "#4a2814",
      chapters: [
        {
          step: "Faire prendre au frais",
          line: "Deux heures au réfrigérateur, après une demi-heure sur la table.",
          sign: "souple comme une pâte à modeler",
        },
      ],
    },
    {
      set: "plaque",
      what: "truffe",
      chapters: [
        { step: "Prélever les portions", act: "poser", line: "Des noix de ganache de 13 g, à la cuillère à café." },
        {
          step: "Rouler les truffes",
          act: "rouler",
          line: "Mains froides et sèches, quelques secondes entre les paumes.",
        },
        {
          step: "Enrober de cacao",
          act: "enrober",
          line: "Quelques-unes à la fois, puis une passoire pour retirer l’excès.",
        },
        { title: "À table", act: "servir", line: "Sorties du frais un quart d’heure avant." },
      ],
    },
  ],
});
