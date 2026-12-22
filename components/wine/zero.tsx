import { fr } from "@/lib/format";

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

/** The health notice. Its wording is the one of the public health code; keep it on every page about wine. */
export function Moderation({ long = false, className = "" }: { long?: boolean; className?: string }) {
  return (
    <p className={`text-[0.9375rem] leading-relaxed text-fg-2 ${className}`}>
      <strong className="font-semibold text-fg">
        L’abus d’alcool est dangereux pour la santé, à consommer avec modération.
      </strong>
      {long && (
        <>
          {" "}
          Santé publique France donne un repère&nbsp;: au plus deux verres par jour, et pas tous les jours. Ce guide
          parle de goût, il n’invite pas à boire, et chaque plat a une proposition sans alcool.
        </>
      )}
    </p>
  );
}
