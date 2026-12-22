import Link from "next/link";
import { hub, tools } from "@/lib/tools";
import { ArrowRight } from "../icons";
import { ToolCard } from "./tool-card";

/**
 * Home page block: the tools, after the table of contents of the recipes. The
 * wine tool stays out: dishes come first here, and alcohol is never pushed.
 */
export function ToolsBand() {
  return (
    <section className="container-page pb-[clamp(5rem,14vh,10rem)]" aria-labelledby="outils-title">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
        <div>
          <p className="text-eyebrow text-fg-3">À côté des recettes</p>
          <h2 id="outils-title" className="mt-3 text-headline">
            Les outils du carnet.
          </h2>
        </div>
        <Link href={hub.path} className="link-arrow">
          Tous les outils <ArrowRight size={18} />
        </Link>
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {tools
          .filter((tool) => tool.slug !== "vins")
          .map((tool, i) => (
            <li key={tool.slug}>
              <ToolCard tool={tool} number={i + 1} headingLevel={3} />
            </li>
          ))}
      </ul>
    </section>
  );
}
