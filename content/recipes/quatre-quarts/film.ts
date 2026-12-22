import { defineFilm } from "@/lib/film/script";

const contents = { cover: "cake", colour: "#f6d67c", crust: "#b06a26" } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "œuf", n: 4, label: "4 œufs", at: [-1.1, 0.9], note: [-0.08, 0.2] },
        { food: "beurre", label: "240 g de beurre demi-sel", size: 1.3, at: [1.1, 0.8], note: [0.1, 0.2] },
        { food: "sucre", label: "240 g de sucre", at: [-1.1, -0.4], note: [-0.2, -0.1] },
        { food: "farine", label: "240 g de farine", at: [1.1, -0.4], note: [0.2, -0.1] },
      ],
      chapters: [
        { title: "Quatre-quarts", line: "Le poids des œufs donne celui du beurre, du sucre et de la farine." },
      ],
    },
    {
      set: "moule",
      contents,
      prepare: ["papier"],
      empty: true,
      chapters: [
        { step: "Préchauffer et chemiser", line: "Four à 170 °C. Le papier dépasse : il servira à démouler." },
      ],
    },
    {
      set: "casserole",
      holds: [{ pour: "beurre fondu", level: 0.06 }],
      chapters: [
        {
          step: "Fondre le beurre",
          line: "À feu très doux, puis on le laisse tiédir.",
          sign: "liquide, tiède au doigt",
          do: [
            { add: "beurre*10", seconds: 1.3 },
            { cook: 0.35, stir: 1.4, seconds: 4 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      chapters: [
        {
          step: "Blanchir les jaunes",
          line: "Trois minutes au batteur, avec le sucre.",
          sign: "un ruban épais qui se pose",
          do: [{ add: "œuf*4" }, { add: "sucre" }, { blend: "#fbe9ac", cook: 1, firm: 0.3, seconds: 4 }],
        },
        {
          step: "Ajouter beurre et farine",
          line: "Le beurre en filet, puis la farine tamisée. La pâte est épaisse, c’est normal.",
          do: [
            { pour: "beurre fondu", level: 0.14 },
            { blend: "#f8df90", stir: 2, seconds: 2.4 },
            { add: "farine" },
            { blend: "#f6dc92", stir: 2.2, seconds: 3 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      room: "sky",
      chapters: [
        {
          step: "Monter les blancs",
          line: "Vitesse moyenne, puis rapide, dans un saladier bien propre.",
          sign: "une pointe qui tient",
          do: [
            { pour: "blanc d’œuf", level: 0.16 },
            { blend: "#fffdf8", stir: 8, firm: 1, rise: true, level: 0.48, seconds: 5.4 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#f6dc92",
      holds: [{ pour: "crème", level: 0.34 }],
      chapters: [
        {
          step: "Incorporer les blancs",
          line: "Un tiers pour assouplir, puis le reste, en soulevant la pâte.",
          sign: "plus de traînées blanches",
          do: [
            { add: "blancs en neige*4" },
            { blend: "#f7e09c", stir: 1.8, seconds: 2.8 },
            { add: "blancs en neige*8", seconds: 1.3 },
            { blend: "#f8e4a8", stir: 2.2, firm: 0.3, seconds: 4 },
          ],
        },
      ],
    },
    {
      set: "moule",
      contents,
      chapters: [{ step: "Cuire à 170 °C", line: "La pâte dans le moule, le dessus bien lissé." }],
    },
    {
      set: "four",
      contents,
      chapters: [
        {
          step: "Cuire à 170 °C",
          line: "À mi-hauteur, 50 à 55 minutes, porte fermée.",
          sign: "doré, fendu, la lame sèche",
        },
      ],
    },
    {
      set: "service",
      contents,
      chapters: [
        { step: "Démouler tiède", line: "Dix minutes dans le moule, puis on le soulève par le papier." },
        { step: "Laisser refroidir", line: "Une heure avant de le couper : chaude, la mie se tasse." },
      ],
    },
  ],
});
