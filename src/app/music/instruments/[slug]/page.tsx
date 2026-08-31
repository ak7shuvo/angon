import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { instruments } from "@/data/music";
import InstrumentPageClient from "./InstrumentPageClient";

export function generateStaticParams() {
  return instruments.map((instrument) => ({
    slug: instrument.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const instrument = instruments.find((entry) => entry.slug === slug);

  if (!instrument) return {};

  return {
    title: instrument.name.bn,
    description: instrument.description.bn,
    alternates: { canonical: `/music/instruments/${instrument.slug}` },
    openGraph: {
      type: "article",
      title: instrument.name.bn,
      description: instrument.description.bn,
      url: `/music/instruments/${instrument.slug}`,
    },
  };
}

export default async function InstrumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const instrument = instruments.find((item) => item.slug === slug);

  if (!instrument) {
    notFound();
  }

  return <InstrumentPageClient instrument={instrument} />;
}
