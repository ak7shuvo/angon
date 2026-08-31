"use client";

import type { Video } from "@/data/watch";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import Breadcrumb from "@/components/content/Breadcrumb";
import Reveal from "@/components/ui/Reveal";
import VideoCard from "@/components/watch/VideoCard";
import YouTubePlayer from "@/components/watch/YouTubePlayer";

export default function VideoDetailView({
  video,
  related,
}: {
  video: Video;
  related: Video[];
}) {
  const { t, pick } = useLanguage();

  return (
    <main className="angon-detail">
      <header className="angon-container angon-page-head">
        <Breadcrumb
          items={[
            { label: { bn: "দেখুন", en: "Watch" }, href: "/watch" },
            { label: video.title },
          ]}
        />

        <p>
          <span className="angon-archive-label">{video.category}</span>
        </p>

        <h1 className="angon-page-title">{video.title}</h1>

        <p className="angon-typewriter uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {video.englishTitle}
        </p>

        <div className="angon-meta">
          <span>{video.region}</span>
          <span>{video.duration}</span>
        </div>
      </header>

      <div className="angon-container">
        <YouTubePlayer videoId={video.youtubeId} title={video.title} />
      </div>

      <section className="angon-band mt-[var(--section-y)]">
        <div className="angon-container angon-section">
          <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
            <div>
              <p className="angon-archive-label">
                {pick("চলচ্চিত্র নোট", "Film note")}
              </p>

              <p className="angon-serif mt-6 text-xl leading-[1.7] text-[var(--ink-soft)] md:text-2xl">
                {video.description}
              </p>
            </div>

            <aside className="border-l border-[var(--line)] pl-7 md:pl-10">
              <p className="angon-archive-label">{t("common.archiveNote")}</p>

              <p className="angon-body mt-5 text-[0.95rem]">
                {pick(
                  "এই সংগ্রহে জায়গা পাইবে মানুষের মুখ, মাঠের শব্দ, বাদ্যযন্ত্রের সুর এবং হারাইয়া যাওয়া বা বদলাইয়া যাওয়া জীবনের নানা চিহ্ন।",
                  "This collection holds faces, the sound of fields, the tone of instruments, and the marks of lives that are vanishing or changing.",
                )}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="angon-container angon-section">
          <h2 className="angon-h3">
            {pick("আরও কিছু গল্প", "More stories")}
          </h2>

          <div className="angon-grid-loose mt-8 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <VideoCard video={item} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
