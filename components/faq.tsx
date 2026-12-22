import type { ReactNode } from "react";
import { fr } from "@/lib/format";
import { Plus } from "./icons";

/** Questions and answers, the first one open. Pair it with the FAQPage JSON-LD of the page. */
export function FaqSection({
  faq,
  eyebrow = "Questions fréquentes",
  heading = "Les doutes classiques.",
  answer = fr,
}: {
  faq: Array<{ q: string; a: string }>;
  eyebrow?: string;
  heading?: string;
  /** How an answer is shown: a recipe turns the dishes it names into links. */
  answer?: (text: string) => ReactNode;
}) {
  return (
    <section aria-labelledby="faq-title" className="container-page grid gap-10 md:grid-cols-12">
      <div className="md:col-span-4">
        <p className="text-eyebrow text-fg-3">{eyebrow}</p>
        <h2 id="faq-title" className="mt-3 text-headline">
          {heading}
        </h2>
      </div>
      <div className="border-t-2 border-fg md:col-span-8">
        {faq.map((f, i) => (
          <details key={f.q} className="faq group border-b border-line-strong" open={i === 0}>
            <summary className="flex cursor-pointer items-start justify-between gap-6 py-6">
              <h3 className="font-display text-[1.375rem] leading-snug [font-weight:calc(440+var(--dw))] tracking-[-0.01em] transition-colors group-hover:text-ink">
                {fr(f.q)}
              </h3>
              <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border-[1.5px] border-fg transition-transform duration-500 ease-[var(--ease-out)] group-open:rotate-45">
                <Plus size={16} strokeWidth={2.2} />
              </span>
            </summary>
            <p className="max-w-[44rem] pr-12 pb-7 text-[1.0625rem] leading-relaxed text-fg-2">{answer(f.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
