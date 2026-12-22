import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuide, guidesOf } from "@/lib/gestures";
import { GuidePage, guideMetadata } from "@/components/gestes/guide-page";

export function generateStaticParams() {
  return guidesOf.poisson.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/outils/decoupe/poisson/[guide]">): Promise<Metadata> {
  const guide = getGuide("poisson", (await params).guide);
  return guide ? guideMetadata(guide) : {};
}

export default async function FishGuidePage({ params }: PageProps<"/outils/decoupe/poisson/[guide]">) {
  const guide = getGuide("poisson", (await params).guide);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
