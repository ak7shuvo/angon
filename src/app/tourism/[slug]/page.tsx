import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { places } from "@/data/editorial";
import PlaceDetail from "./PlaceDetail";

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = places.find((entry) => entry.slug === slug);

  if (!place) return {};

  return {
    title: place.name.bn,
    description: place.excerpt.bn,
    alternates: { canonical: `/tourism/${place.slug}` },
    openGraph: {
      type: "article",
      title: place.name.bn,
      description: place.excerpt.bn,
      url: `/tourism/${place.slug}`,
    },
  };
}

export default async function PlacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = places.find((entry) => entry.slug === slug);

  if (!place) notFound();

  const related = places.filter((entry) => entry.slug !== place.slug);

  return <PlaceDetail place={place} related={related} />;
}
