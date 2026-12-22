import { defineFilm } from "@/lib/film/script";

const contents = { under: ["pomme de terre*96"], cover: "gratin", cheese: false, brimming: 0.04 } as const;

export default defineFilm({
  scenes: [
    {
      set: "table",
      dish: "plat",
      items: [
        { food: "pomme de terre", label: "1,2 kg de pommes de terre", at: [-2.05, 0.45, 0.16], note: [-0.02, 0.24] },
        { food: "lait", label: "50 cl de lait entier", at: [-3.2, -0.95], note: [-0.27, -0.12], tall: [0.16, -0.26] },
        { food: "crème", label: "30 cl de crème entière", at: [2.55, 0.05], note: [0.06, -0.18], tall: [0, -0.27] },
        { food: "ail", n: 1, label: "3 gousses d’ail", at: [0.75, 0.9], note: [0.02, 0.2] },
        { food: "beurre", label: "15 g de beurre", at: [2.5, 1.3, 0.2], note: [0.04, 0.2] },
      ],
      chapters: [
        { title: "Gratin dauphinois", line: "Six personnes. Pas de fromage : la crème et l’amidon suffisent." },
      ],
    },
    {
      set: "planche",
      food: "pomme de terre",
      chapters: [
        {
          step: "Trancher les pommes de terre",
          line: "Épluchées, et surtout pas rincées : leur amidon va épaissir la crème.",
          notes: [{ on: "rondelle", text: "rondelles de 3 mm", from: 3, to: 6.2, dx: 0.14, dy: 0.2 }],
        },
      ],
    },
    {
      set: "casserole",
      holds: [{ pour: "lait", level: 0.6 }],
      chapters: [
        {
          step: "Frémir dans le lait",
          line: "Lait, crème, ail, sel, muscade. Remuez doucement, que rien n’attache.",
          sign: "rondelles souples, fermes au centre",
          do: [
            { pour: "crème", level: 0.64 },
            { add: ["ail*14", "pomme de terre*44"], seconds: 1.7 },
            { sprinkle: "sel", seconds: 0.9 },
            { cook: 0.6, reduce: 0.64, stir: 1.8, seconds: 5.4 },
          ],
        },
      ],
    },
    {
      set: "plat",
      prepare: ["ail", "beurre"],
      contents,
      chapters: [
        {
          step: "Remplir le plat",
          line: "Un plat frotté d’ail et beurré. La crème arrive juste en haut des pommes de terre.",
        },
      ],
    },
    {
      set: "four",
      contents,
      chapters: [
        { step: "Cuire au four", line: "Une heure à 170 °C, à mi-hauteur.", sign: "doré, et tendre jusqu’au fond" },
      ],
    },
    {
      set: "service",
      contents,
      chapters: [
        { step: "Laisser reposer", line: "Un quart d’heure : la crème finit d’épaissir, les parts se tiennent." },
        { title: "À table", line: "Avec un rôti, ou simplement une salade verte." },
      ],
    },
  ],
});
