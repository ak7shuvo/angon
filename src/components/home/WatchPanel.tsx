"use client";

import { homePanels } from "@/data/home";
import { featuredVideos } from "@/data/watch";
import Reveal from "@/components/ui/Reveal";
import VideoCard from "@/components/watch/VideoCard";
import HomeSection from "./HomeSection";

export default function WatchPanel() {
  const panel = homePanels.watch;
  const featured = featuredVideos.slice(0, 2);

  return (
    <HomeSection
      label={panel.label}
      title={panel.title}
      description={panel.description}
      href="/watch"
      tone="band"
    >
      <div className="angon-grid-loose md:grid-cols-2">
        {featured.map((video, index) => (
          <Reveal key={video.slug} delay={index * 80}>
            <VideoCard video={video} />
          </Reveal>
        ))}
      </div>
    </HomeSection>
  );
}
