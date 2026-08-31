"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

/**
 * Click-to-load YouTube embed.
 *
 * The iframe is only inserted once someone chooses to play, so no third-party
 * script or cookie is loaded on page view.
 */
export default function YouTubePlayer({
  videoId,
  title,
}: {
  videoId?: string;
  title: string;
}) {
  const { pick } = useLanguage();
  const [started, setStarted] = useState(false);

  if (!videoId) {
    return (
      <div className="flex aspect-video items-center justify-center border border-[var(--line)] bg-[#211913] p-6 text-center">
        <div>
          <p className="angon-bangla text-2xl text-white/75">
            {pick("চলচ্চিত্রটি শীঘ্রই আসিতেছে", "This film is coming soon")}
          </p>

          <p className="angon-typewriter mt-3 uppercase tracking-[0.15em] text-white/40">
            {pick("উৎস যুক্ত হয় নাই", "Source not yet added")}
          </p>
        </div>
      </div>
    );
  }

  if (started) {
    return (
      <div className="aspect-video overflow-hidden bg-black">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setStarted(true)}
      className="group relative block aspect-video w-full overflow-hidden bg-black text-left"
      aria-label={pick(`${title} — ভিডিওটি চালু করুন`, `Play ${title}`)}
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.02]"
      />

      <span aria-hidden="true" className="absolute inset-0 bg-black/25" />

      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/60 bg-black/30 text-white backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
          <Play size={26} strokeWidth={1.4} className="ml-1" />
        </span>
      </span>
    </button>
  );
}
