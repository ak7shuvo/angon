import type { Metadata } from "next";

import { videos } from "@/data/watch";
import VideoCard from "@/components/watch/VideoCard";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/ui/Reveal";
import ArchiveCounts from "@/components/content/ArchiveCounts";

export const metadata: Metadata = {
  title: "দেখুন",
  description:
    "আঙনের প্রামাণ্যচিত্র, সাক্ষাৎকার ও মাঠের ভিডিও সংগ্রহ।",
  alternates: { canonical: "/watch" },
};

export default function WatchPage() {
  return (
    <main className="angon-editorial-page">
      <PageHeader
        breadcrumb={[{ label: { bn: "দেখুন", en: "Watch" } }]}
        label="Moving archive · Film · Field recording"
        title={{ bn: "দেখুন", en: "Watch" }}
        lead={{
          bn: "কিছু গল্প পড়িতে হয়। কিছু গল্পের কাছে চুপ করিয়া বসিয়া থাকিতে হয়।",
          en: "Some stories have to be read. Some ask you to sit quietly beside them.",
        }}
      />

      <div className="angon-container pb-[var(--block-y)]">
        <ArchiveCounts counts={[{ value: videos.length, key: "counts.films" }]} />
      </div>

      <section className="angon-band">
        <div className="angon-container angon-section">
          <div className="angon-grid-loose md:grid-cols-2">
            {videos.map((video, index) => (
              <Reveal key={video.slug} delay={index * 70}>
                <VideoCard video={video} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
