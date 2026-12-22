import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuide, guidesOf } from "@/lib/gestures";
import { GuidePage, guideMetadata } from "@/components/gestes/guide-page";

export function generateStaticParams() {
  return guidesOf.volaille.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/outils/decoupe/volaille/[guide]">): Promise<Metadata> {
  const guide = getGuide("volaille", (await params).guide);
  return guide ? guideMetadata(guide) : {};
}

export default async function PoultryGuidePage({ params }: PageProps<"/outils/decoupe/volaille/[guide]">) {
  const guide = getGuide("volaille", (await params).guide);
  if (!guide) notFound();
  return <GuidePage guide={guide} />;
}
