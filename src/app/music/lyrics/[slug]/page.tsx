import { notFound } from "next/navigation";
import { songs } from "@/data/music";
import SongPageClient from "./SongPageClient";

export function generateStaticParams() {
  return songs.map((song) => ({
    slug: song.slug,
  }));
}

export default async function SongPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const song = songs.find((item) => item.slug === slug);

  if (!song) {
    notFound();
  }

  return <SongPageClient song={song} />;
}
