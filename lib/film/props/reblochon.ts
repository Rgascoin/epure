/** Sizes and places of the cheese, shared by what lies on it and under it. */

/** A reblochon: 13.6 cm across, 3.6 cm thick. */
export const CHEESE = { r: 0.68, h: 0.36 };
/** Where the two halves lie in the dish. */
export const HALVES: Array<[number, number]> = [
  [-0.71, 0.02],
  [0.71, -0.02],
];
/** Height at which the cut face rests on the filling. */
export const REST = 0.5;
