/** What a voice has to say in full: « 180 °C », « 80 g », « 2 h 30 ». */
const SPOKEN: Array<[RegExp, string]> = [
  [/(\d)\s*°C/g, "$1 degrés"],
  [/(\d)\s*kg\b/g, "$1 kilos"],
  [/(\d)\s*g\b/g, "$1 grammes"],
  [/(\d)\s*ml\b/g, "$1 millilitres"],
  [/(\d)\s*cl\b/g, "$1 centilitres"],
  [/(\d)\s*l\b(?!’)/g, "$1 litres"],
  [/(\d)\s*mm\b/g, "$1 millimètres"],
  [/(\d)\s*cm\b/g, "$1 centimètres"],
  [/(\d)\s*min\b/g, "$1 minutes"],
  [/(\d)\s*h\b/g, "$1 heures"],
  [/\bc\. à s\./g, "cuillère à soupe"],
  [/\bc\. à c\./g, "cuillère à café"],
];

export const spoken = (text: string) =>
  SPOKEN.reduce((t, [from, to]) => t.replace(from, to), text.replace(/[\u00a0\u202f]/g, " ")).replace(
    /\b1 (degré|gramme|litre|heure|minute|centimètre|millimètre|centilitre|millilitre|kilo)s\b/g,
    "1 $1",
  );
