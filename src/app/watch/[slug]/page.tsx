import { notFound } from "next/navigation";
import Breadcrumb from "@/components/content/Breadcrumb";
import YouTubePlayer from "@/components/watch/YouTubePlayer";
import VideoCard from "@/components/watch/VideoCard";
import { videos } from "@/data/watch";

export function generateStaticParams() {
  return videos.map((video) => ({
    slug: video.slug,
  }));
}

export default async function VideoDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const video = videos.find(
    (item) => item.slug === slug
  );

  if (!video) notFound();

  const related = videos.filter(
    (item) => item.slug !== video.slug
  );

  return (
    <main className="angon-detail">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb
          items={[
            { label: "দেখুন", href: "/watch" },
            { label: video.title },
          ]}
        />

        <div className="mt-14">

          <div className="mb-10">
            <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
              {video.category} · {video.region}
            </p>

            <h1 className="angon-bangla mt-5 text-5xl md:text-7xl">
              {video.title}
            </h1>

            <p className="angon-typewriter mt-3 text-[8px] uppercase tracking-[0.14em] text-[var(--ink-faded)]">
              {video.englishTitle} · {video.duration}
            </p>
          </div>

          <YouTubePlayer
            videoId={video.youtubeId}
            title={video.title}
          />

        </div>

      </section>


      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
        <div className="angon-container py-20 md:py-28">

          <div className="grid gap-16 md:grid-cols-[1fr_0.55fr]">

            <div className="max-w-3xl">

              <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
                Film Note
              </p>

              <p className="angon-serif mt-7 text-xl leading-9 text-[var(--ink-soft)] md:text-2xl md:leading-10">
                {video.description}
              </p>

              <div className="my-12 angon-rule" />

              <p className="text-sm leading-8 text-[var(--ink-faded)] md:text-base md:leading-9">
                ক্যামেরা অনেক সময় এমন কিছু ধরে রাখে,
                যাহা চোখের সামনে থাকিয়াও আমরা খেয়াল করি না।
                একটি উঠান, একটি মুখ, নৌকার গায়ে বৃষ্টির শব্দ—
                এই ছোট ছোট দৃশ্যই কখনো কখনো একটি জায়গার
                বড় গল্পটি বলিয়া দেয়।
              </p>

            </div>


            <aside className="border-l border-[var(--line)] pl-8">

              <p className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]">
                Archive Note
              </p>

              <p className="mt-5 text-sm leading-8 text-[var(--ink-faded)]">
                এই সংগ্রহে জায়গা পাইবে মানুষের মুখ,
                মাঠের শব্দ, বাদ্যযন্ত্রের সুর এবং
                হারাইয়া যাওয়া বা বদলাইয়া যাওয়া জীবনের
                নানা চিহ্ন।
              </p>

            </aside>

          </div>

        </div>
      </section>


      <section className="angon-container py-20 md:py-28">

        <div className="mb-10">
          <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
            Continue Watching
          </p>

          <h2 className="angon-bangla mt-3 text-3xl md:text-4xl">
            আরও কিছু গল্প
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {related.slice(0, 3).map((item) => (
            <VideoCard
              key={item.slug}
              video={item}
            />
          ))}
        </div>

      </section>

    </main>
  );
}
