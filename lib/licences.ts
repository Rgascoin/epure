/**
 * Photo licences the site accepts, and what each one asks of us.
 *
 * Épure is a personal site with no advertising, no affiliate links and nothing
 * for sale. That is what allows the « non commercial » Creative Commons
 * licences: the day the site earns money, every photo of the `nc` family has
 * to be replaced (`pnpm recipes:licences` lists them).
 */

export type LicenceFamily =
  /** No condition, or attribution and share-alike only: fine for any use. */
  | "free"
  /** Creative Commons « NonCommercial »: allowed only while the site stays non-commercial. */
  | "nc"
  /** Creative Commons « NoDerivatives »: refused, because every photo is cropped. */
  | "nd"
  | "unknown";

type Parsed = { family: LicenceFamily; url?: string };

function parse(licence: string): Parsed {
  const text = licence.trim();
  if (/^(public domain|domaine public|pdm)\b/i.test(text))
    return { family: "free", url: "https://creativecommons.org/publicdomain/mark/1.0/deed.fr" };
  if (/^cc0\b/i.test(text)) return { family: "free", url: "https://creativecommons.org/publicdomain/zero/1.0/deed.fr" };
  const cc = text.match(/^cc (by(?:-(?:nc|sa|nd))*)(?: (\d\.\d))?$/i);
  if (!cc) return { family: "unknown" };
  const terms = cc[1].toLowerCase();
  const version = cc[2];
  const url = version ? `https://creativecommons.org/licenses/${terms}/${version}/deed.fr` : undefined;
  if (terms.includes("-nd")) return { family: "nd", url };
  if (terms.includes("-nc")) return { family: "nc", url };
  return { family: "free", url };
}

export const licenceFamily = (licence: string): LicenceFamily => parse(licence).family;

/** The licence deed to link to, as Creative Commons licences ask. */
export const licenceUrl = (licence: string): string | undefined => parse(licence).url;
