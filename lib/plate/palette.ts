/** What every plate is drawn with, whatever lies on it. It follows the site's light or dark theme. */
export interface PlatePalette {
  /** Background of the plate. */
  paper: string;
  /** Contours and details. */
  ink: string;
  accent: string;
  board: string;
  boardRim: string;
  steel: string;
  grip: string;
  rivet: string;
  /** Opacity of the shadow on the board. */
  shadow: number;
}

export function platePalette(base: { paper: string; accent: string; dark: boolean }): PlatePalette {
  const shared = { paper: base.paper, accent: base.accent, ink: "#1b1712", steel: "#e9eef0", rivet: "#e2bd77" };
  return base.dark
    ? { ...shared, board: "#3f3229", boardRim: "#63503f", grip: "#8a4f33", shadow: 0.5 }
    : { ...shared, board: "#ecd9b8", boardRim: "#cfb489", grip: "#7a432b", shadow: 0.3 };
}
