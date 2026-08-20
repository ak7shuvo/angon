import Link from "next/link";
import type { Video } from "@/data/watch";

export default function VideoCard({
  video,
}: {
  video: Video;
}) {
  const thumbnail = video.youtubeId
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : null;

  return (
    <Link
      href={`/watch/${video.slug}`}
      className="group block overflow-hidden border border-[var(--line)] bg-[var(--paper)]"
    >
      <div className="relative aspect-video overflow-hidden bg-[#211913]">

        {thumbnail ? (
          <img
            src={thumbnail}
            alt=""
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="angon-typewriter text-[8px] uppercase tracking-[0.2em] text-white/30">
              Angon Moving Archive
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/20" />

        <div className="absolute left-5 top-5">
          <span className="angon-typewriter bg-black/45 px-3 py-2 text-[7px] uppercase tracking-[0.15em] text-white/80 backdrop-blur-sm">
            {video.category}
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-black/25 text-white backdrop-blur-sm transition duration-500 group-hover:scale-110">
            <span className="ml-1 text-sm">▶</span>
          </span>
        </div>

        <div className="absolute bottom-4 right-4">
          <span className="angon-typewriter bg-black/55 px-2 py-1 text-[7px] text-white/80">
            {video.duration}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-7">
        <div className="flex items-center justify-between gap-4">
          <span className="angon-typewriter text-[7px] uppercase tracking-[0.15em] text-[var(--earth)]">
            {video.region}
          </span>
        </div>

        <h3 className="angon-bangla mt-3 text-2xl leading-[1.5]">
          {video.title}
        </h3>

        <p className="angon-typewriter mt-2 text-[8px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
          {video.englishTitle}
        </p>

        <p className="mt-5 text-sm leading-7 text-[var(--ink-faded)]">
          {video.description}
        </p>

        <span className="mt-6 inline-block text-sm text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
          দেখুন →
        </span>
      </div>
    </Link>
  );
}
