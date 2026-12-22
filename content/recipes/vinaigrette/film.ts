import { defineFilm } from "@/lib/film/script";

export default defineFilm({
  scenes: [
    {
      set: "table",
      items: [
        {
          food: "huile",
          label: "3 c. à soupe d’huile de colza",
          at: [-1.5, -0.5],
          note: [-0.22, -0.1],
          tall: [0.14, -0.24],
        },
        {
          food: "vinaigre de vin",
          label: "1 c. à soupe de vinaigre",
          at: [1.5, -0.5],
          size: 0.9,
          note: [0.22, -0.1],
          tall: [-0.02, -0.2],
        },
        { food: "moutarde", label: "1 c. à café de moutarde", at: [-0.8, 0.85], note: [-0.08, 0.2] },
        { food: "sel", label: "2 pincées de sel", at: [0.9, 0.85], note: [0.1, 0.2] },
      ],
      chapters: [
        {
          title: "Vinaigrette à la moutarde",
          line: "Cinq minutes, et l’ordre compte : le sel, le vinaigre, la moutarde, l’huile.",
        },
      ],
    },
    {
      set: "saladier",
      scale: 1.35,
      chapters: [
        {
          step: "Faire fondre le sel",
          line: "Le sel dans le vinaigre, vingt secondes au fouet : l’huile ne le dissout pas.",
          sign: "plus un grain ne crisse",
          do: [
            { pour: "vinaigre de vin", level: 0.05 },
            { sprinkle: "sel" },
            { blend: "#a4604a", stir: 2.4, seconds: 3 },
          ],
        },
        {
          step: "Délayer la moutarde",
          line: "C’est elle qui retient l’huile. Autant bien la délayer maintenant.",
          sign: "une crème lisse, sans grumeau",
          do: [{ add: "moutarde*3" }, { blend: "#d3a350", stir: 3, seconds: 3.4 }],
        },
        {
          step: "Verser l’huile en fouettant",
          line: "En filet, sans arrêter de fouetter. Trop vite, et elle flotte.",
          sign: "opaque, elle nappe la cuillère",
          do: [
            { pour: "huile", level: 0.16, blend: "#e6bf62", stir: 5, firm: 0.2, seconds: 5.4 },
            { stir: 1.6, seconds: 2 },
          ],
        },
        {
          step: "Poivrer et goûter",
          line: "Goûtez-la sur une feuille de salade : seule, elle paraît toujours trop forte.",
          do: [
            { sprinkle: "poivre", seconds: 1.6 },
            { stir: 1.6, seconds: 2.2 },
          ],
        },
      ],
    },
    {
      set: "saladier",
      tool: "spatule",
      colour: "#e6bf62",
      holds: [{ pour: "huile", level: 0.1 }],
      chapters: [
        {
          step: "Assaisonner au dernier moment",
          line: "Une salade bien essorée, retournée jusqu’à ce que chaque feuille brille.",
          sign: "aucune flaque au fond",
          do: [
            { add: "salade*44", seconds: 1.5 },
            { coat: "#9dbb52", stir: 2.4, seconds: 4.4 },
          ],
        },
      ],
    },
  ],
});
