import { fr } from "@/lib/format";
import { HEALTH_NOTICE } from "@/lib/wine/card";

/** The drink without alcohol. On every surface where a wine is named. */
export function ZeroProof({ name, why, className = "" }: { name: string; why: string; className?: string }) {
  return (
    <div className={`rounded-[14px] border-[1.5px] border-dashed border-line-strong p-5 ${className}`}>
      <p className="text-eyebrow text-ink">Sans alcool</p>
      <p className="mt-2 text-[1.0625rem] leading-relaxed text-fg-2">
        <span className="font-semibold text-fg">{fr(name)}</span>&nbsp;: {fr(why)}.
      </p>
    </div>
  );
}

/** The health notice. Keep it, word for word, on every page and block that names a wine. */
export function Moderation({ long = false, className = "" }: { long?: boolean; className?: string }) {
  return (
    <p className={`text-[0.9375rem] leading-relaxed text-fg-2 ${className}`}>
      <strong className="font-semibold text-fg">{HEALTH_NOTICE}</strong>
      {long && (
        <>
          {" "}
          Repères de{" "}
          <a
            href="https://www.santepubliquefrance.fr/alcool/comment-reduire-les-risques-de-la-consommation-dalcool"
            rel="noopener"
            className="underline decoration-line-strong underline-offset-4 hover:decoration-accent"
          >
            Santé publique France
          </a>
          &nbsp;: pas plus de 10 verres standards par semaine, pas plus de 2 par jour, des jours sans alcool, et aucun
          alcool pendant la grossesse. Ce guide s’adresse aux adultes. Il parle de goût, il n’invite pas à boire, et il
          n’est lié à aucune marque ni à aucun vendeur.
        </>
      )}
    </p>
  );
}
