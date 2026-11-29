import { licenceUrl } from "@/lib/licences";

/** A licence name, linked to its deed when it has one (Creative Commons asks for the link). */
export function LicenceName({ licence }: { licence: string }) {
  const url = licenceUrl(licence);
  if (!url) return <>{licence}</>;
  return (
    <a href={url} rel="license noopener" className="underline underline-offset-2">
      {licence}
    </a>
  );
}
