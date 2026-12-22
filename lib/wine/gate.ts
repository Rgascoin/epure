import { notFound } from "next/navigation";

/**
 * The wine tool is a mock-up: it exists in development and on preview
 * deployments, and answers 404 on the production site. To publish it, remove
 * this file and its calls, then declare the tool in lib/tools.ts.
 */
export const wineToolHidden = process.env.VERCEL_ENV === "production";

export function previewOnly() {
  if (wineToolHidden) notFound();
}
