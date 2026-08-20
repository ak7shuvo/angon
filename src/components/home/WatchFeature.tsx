import Link from "next/link";
import VideoCard from "@/components/watch/VideoCard";
import { featuredVideos } from "@/data/watch";

export default function WatchFeature() {
  const featured = featuredVideos.slice(0, 2);

  return (
    <section className="angon-feature angon-home-section border-t border-[var(--line)] bg-[var(--paper-dark)]">

      <div className="angon-container py-24 md:py-36">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div className="max-w-3xl">

            <p className="angon-typewriter text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
              Moving Archive
            </p>

            <h2 className="angon-bangla mt-4 text-4xl md:text-6xl">
              চোখের সামনে যে গল্প
            </h2>

            <p className="angon-serif mt-5 max-w-2xl text-xl leading-9 text-[var(--ink-faded)]">
              মানুষের কথা কখনো কাগজে ধরা পড়ে,
              কখনো আবার ধরা পড়ে মুখের ভাঁজে,
              গানের সুরে কিংবা বৃষ্টির শব্দে।
            </p>

          </div>

          <Link
            href="/watch"
            className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]"
          >
            সব চলচ্চিত্র দেখুন →
          </Link>

        </div>


        <div className="mt-14 grid gap-5 md:grid-cols-2">

          {featured.map((video) => (
            <VideoCard
              key={video.slug}
              video={video}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
