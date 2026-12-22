import { defineFilm } from "@/lib/film/script";

const amber = "#a8500f";
const sauce = "#b5661f";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        { food: "sucre", label: "200 g de sucre", size: 1.2, at: [-1.1, 0.7], note: [-0.13, 0.2] },
        { food: "crème", label: "20 cl de crème entière", at: [0.95, -0.6], size: 1.2, note: [0.22, -0.15] },
        { food: "beurre", label: "80 g de beurre demi-sel", at: [-0.65, -0.6], size: 1.3, note: [-0.22, -0.16] },
        { food: "gros sel", label: "1 pincée de fleur de sel", size: 0.7, at: [1, 0.75], note: [0.12, 0.2] },
      ],
      chapters: [
        {
          step: "Tout préparer",
          line: "Tout à portée de main, les enfants loin du feu : le sucre va monter à 175 °C.",
        },
      ],
    },
    {
      set: "casserole",
      room: "sky",
      holds: [{ pour: "crème", level: 0.3 }],
      chapters: [
        {
          step: "Chauffer la crème",
          line: "Jusqu’aux premières bulles, puis on la garde au chaud, hors du feu.",
          sign: "de petites bulles au bord",
          do: [{ cook: 0.5, seconds: 3.2 }],
        },
      ],
    },
    {
      set: "casserole",
      holds: [{ pour: "sirop", level: 0.13 }],
      chapters: [
        {
          step: "Dissoudre le sucre",
          line: "L’eau, le sucre en tas au centre, feu moyen. On ne remue pas.",
          sign: "le sirop devient limpide",
          do: [
            { add: "sucre", seconds: 1.7 },
            { cook: 0.8, seconds: 3.8 },
          ],
        },
        {
          step: "Cuire jusqu’à l’ambré",
          line: "Toujours sans remuer. Dès qu’il blondit, une goutte sur l’assiette toutes les 20 secondes.",
          sign: "la couleur d’un thé fort",
          do: [
            { cook: 0.9, blend: "#e2a640", seconds: 2.8 },
            { cook: 1, blend: amber, seconds: 3 },
          ],
        },
        {
          step: "Verser la crème chaude",
          line: "Hors du feu, en trois ou quatre fois, le bras tendu : ça monte et ça crache.",
          do: [
            { off: true },
            { pour: "crème", level: 0.24, foam: true, seconds: 3 },
            { blend: "#a9591c", stir: 2, seconds: 3 },
          ],
        },
        {
          step: "Ajouter le beurre",
          line: "Toujours hors du feu, avec la pincée de fleur de sel.",
          sign: "opaque et brillante",
          do: [{ add: "beurre*9" }, { blend: sauce, stir: 2.4, seconds: 3.6 }],
        },
        {
          step: "Lisser sur le feu",
          line: "Feu doux, une à deux minutes, en remuant.",
          sign: "la sauce nappe le dos de la cuillère",
          do: [{ cook: 1, stir: 2, seconds: 3.8 }],
        },
      ],
    },
    {
      set: "bocal",
      colour: "#c4700f",
      chapters: [
        {
          step: "Mettre en pot",
          act: "empoter",
          line: "Dix minutes de repos, puis dans un pot propre et sec. Au frais une fois froid.",
        },
      ],
    },
  ],
});
