import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { videos } from "@/data/watch";
import VideoDetailView from "./VideoDetailView";

export function generateStaticParams() {
  return videos.map((video) => ({ slug: video.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const video = videos.find((item) => item.slug === slug);

  if (!video) return {};

  return {
    title: video.title,
    description: video.description.slice(0, 160),
    alternates: { canonical: `/watch/${video.slug}` },
    openGraph: {
      type: "video.other",
      title: video.title,
      description: video.description.slice(0, 160),
      url: `/watch/${video.slug}`,
    },
  };
}

export default async function VideoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = videos.find((item) => item.slug === slug);

  if (!video) notFound();

  const related = videos.filter((item) => item.slug !== video.slug).slice(0, 3);

  return <VideoDetailView video={video} related={related} />;
}
