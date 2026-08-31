import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artists } from "@/data/music";
import ArtistPageClient from "./ArtistPageClient";

export function generateStaticParams() {
  return artists.map((artist) => ({
    slug: artist.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = artists.find((entry) => entry.slug === slug);

  if (!artist) return {};

  return {
    title: artist.name.bn,
    description: artist.shortBio.bn,
    alternates: { canonical: `/music/artists/${artist.slug}` },
    openGraph: {
      type: "article",
      title: artist.name.bn,
      description: artist.shortBio.bn,
      url: `/music/artists/${artist.slug}`,
    },
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = artists.find((item) => item.slug === slug);

  if (!artist) {
    notFound();
  }

  return <ArtistPageClient artist={artist} />;
}
