import Breadcrumb from "@/components/content/Breadcrumb";
import VideoCard from "@/components/watch/VideoCard";
import { videos } from "@/data/watch";

export default function WatchPage() {
  return (
    <main className="angon-editorial-page">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb items={[{ label: "দেখুন" }]} />

        <div className="mt-14 max-w-5xl">
          <p className="angon-typewriter text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
            Moving Archive · Film · Field Recording
          </p>

          <h1 className="angon-bangla mt-5 text-5xl md:text-8xl">
            দেখুন
          </h1>

          <p className="angon-serif mt-7 max-w-3xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
            কিছু গল্প পড়িতে হয়। কিছু গল্পের কাছে
            চুপ করিয়া বসিয়া থাকিতে হয়।
          </p>
        </div>

      </section>


      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
        <div className="angon-container py-20 md:py-28">

          <div className="grid gap-5 md:grid-cols-2">
            {videos.map((video) => (
              <VideoCard
                key={video.slug}
                video={video}
              />
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
