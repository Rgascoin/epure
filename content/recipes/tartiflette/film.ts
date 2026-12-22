import { defineFilm } from "@/lib/film/script";

const contents = {
  under: ["pomme de terre*78", "lardons*52", "oignon*40"],
  cover: "reblochon",
} as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "plat",
      items: [
        { food: "pomme de terre", label: "1,5 kg de pommes de terre", at: [-2.05, 0.45, 0.16], note: [-0.02, 0.24] },
        {
          food: "vin blanc",
          label: "15 cl de vin blanc",
          at: [-3.35, -0.95],
          note: [-0.27, -0.12],
          tall: [0.16, -0.26],
        },
        { food: "reblochon", label: "1 reblochon", at: [1.05, 0.75, 0.3], note: [-0.04, 0.19] },
        { food: "lardons", label: "200 g de lardons", at: [2.55, 0.05], note: [0.06, -0.18], tall: [0, -0.27] },
        { food: "oignon", n: 2, label: "2 oignons", at: [2.75, 1.25, 0.2], note: [0.04, 0.2] },
        { food: "ail", at: [-0.35, 1] },
        { food: "beurre", at: [-0.25, 0.2] },
      ],
      chapters: [
        { title: "Tartiflette au reblochon", line: "Six personnes, une heure et demie, un reblochon entier." },
      ],
    },
    {
      set: "casserole",
      holds: [{ pour: "eau", level: 0.88 }],
      chapters: [
        {
          step: "Cuire les pommes de terre",
          line: "Entières, dans leur peau, départ à l’eau froide salée.",
          sign: "la pointe entre, le centre résiste encore",
          do: [
            { add: "pomme de terre entière*9", seconds: 1.3 },
            { sprinkle: "sel", seconds: 0.8 },
            { cook: 0.6, seconds: 2.9 },
            { poke: true },
          ],
          notes: [{ on: "sel", text: "gros sel", from: 2, to: 3.3, dx: 0.2, dy: -0.04 }],
        },
      ],
    },
    {
      set: "sauteuse",
      chapters: [
        {
          step: "Dorer les lardons",
          line: "À sec, sur feu moyen : ils rendent leur gras tout seuls.",
          do: [{ add: "lardons*34" }, { cook: 0.95 }],
          notes: [{ on: "gras", text: "le gras fond", from: 3.2, to: 5.5, dx: 0.16, dy: 0.17, tall: [-0.22, 0.29] }],
        },
        {
          step: "Fondre les oignons",
          line: "Dans la graisse des lardons, en remuant de temps en temps.",
          sign: "tendres, translucides et blonds",
          do: [
            { add: "oignon*40", seconds: 1.4 },
            { cook: 1, stir: 1.7, seconds: 4.4 },
          ],
        },
      ],
    },
    {
      set: "planche",
      food: "pomme de terre",
      peel: true,
      chapters: [
        {
          step: "Éplucher et couper",
          line: "Encore tièdes, la peau vient toute seule. Four à 200 °C.",
          notes: [{ on: "rondelle", text: "rondelles de 1 cm", from: 7, to: 10, dx: 0.14, dy: 0.2 }],
        },
      ],
    },
    {
      set: "sauteuse",
      holds: [
        { add: "lardons*34", done: 0.95, seed: 3 },
        { add: "oignon*40", done: 1, seed: 4 },
      ],
      chapters: [
        {
          step: "Déglacer au vin blanc",
          line: "Feu vif, on gratte le fond. Poivrez, ne salez presque pas.",
          sign: "le vin est presque tout absorbé",
          do: [
            { add: "pomme de terre*27" },
            { pour: "vin blanc", level: 0.9 },
            { reduce: 0.04, cook: 1, stir: 1.5, seconds: 3.4 },
            { sprinkle: "poivre" },
          ],
          notes: [{ on: "vin blanc", text: "15 cl de vin blanc", from: 2.6, to: 3.9, dx: 0.24, dy: -0.12 }],
        },
      ],
    },
    {
      set: "plat",
      prepare: ["ail", "beurre"],
      contents,
      chapters: [
        {
          step: "Monter le plat",
          line: "Ail, beurre, garniture. Puis le reblochon, coupé en deux dans l’épaisseur.",
          sign: "croûte vers le haut",
          notes: [
            { on: "ail", text: "l’ail, partout", from: 1, to: 2.1, dx: 0.14, dy: -0.18 },
            { on: "gratter", text: "on gratte la croûte, sans l’enlever", from: 6.1, to: 7.2, dx: -0.12, dy: -0.32 },
          ],
        },
      ],
    },
    {
      set: "four",
      contents,
      chapters: [
        { step: "Enfourner", line: "Au milieu du four, à 200 °C.", sign: "croûte dorée, bords qui bouillonnent" },
      ],
    },
    {
      set: "service",
      contents,
      beside: ["salade", "vin"],
      chapters: [
        { step: "Laisser reposer", line: "Le fromage se raffermit : il se sert sans couler partout." },
        { title: "À table", line: "Avec une salade verte bien vinaigrée." },
      ],
    },
  ],
});
