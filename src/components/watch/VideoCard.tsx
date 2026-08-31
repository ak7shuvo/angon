"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Video } from "@/data/watch";

export default function VideoCard({ video }: { video: Video }) {
  const { t } = useLanguage();

  const thumbnail = video.youtubeId
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : null;

  return (
    <Link
      href={`/watch/${video.slug}`}
      className="group block h-full border border-[var(--line)] bg-[var(--paper)] transition-colors duration-300 hover:border-[var(--earth)]"
    >
      <div className="relative aspect-video overflow-hidden bg-[#211913]">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt=""
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="angon-typewriter uppercase tracking-[0.18em] text-white/35">
              Angon moving archive
            </span>
          </div>
        )}

        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-black/30 text-white backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
            <Play size={18} strokeWidth={1.5} className="ml-0.5" />
          </span>
        </span>

        <span className="angon-typewriter absolute bottom-3 right-3 bg-black/55 px-2 py-1 text-white/85">
          {video.duration}
        </span>
      </div>

      <div className="p-6 md:p-7">
        <div className="angon-typewriter flex items-center justify-between gap-4 uppercase tracking-[0.13em]">
          <span className="text-[var(--earth)]">{video.category}</span>
          <span className="text-[var(--ink-muted)]">{video.region}</span>
        </div>

        <h3 className="angon-card-title mt-4">{video.title}</h3>

        <p className="angon-typewriter mt-1.5 uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          {video.englishTitle}
        </p>

        <p className="angon-card-copy line-clamp-3">{video.description}</p>

        <span className="angon-link mt-6">{t("common.watchNow")}</span>
      </div>
    </Link>
  );
}
