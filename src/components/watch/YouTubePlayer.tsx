"use client";

import { useState } from "react";

export default function YouTubePlayer({
  videoId,
  title,
}: {
  videoId?: string;
  title: string;
}) {
  const [started, setStarted] = useState(false);

  if (!videoId) {
    return (
      <div className="flex aspect-video items-center justify-center border border-[var(--line)] bg-[#211913]">
        <div className="text-center">
          <p className="angon-bangla text-2xl text-white/70">
            চলচ্চিত্রটি শীঘ্রই আসিতেছে
          </p>
          <p className="angon-typewriter mt-3 text-[8px] uppercase tracking-[0.15em] text-white/30">
            YouTube source pending
          </p>
        </div>
      </div>
    );
  }

  const thumbnail = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  if (!started) {
    return (
      <button
        type="button"
        onClick={() => setStarted(true)}
        className="group relative block aspect-video w-full overflow-hidden bg-black text-left"
        aria-label={`${title} ভিডিওটি চালু করুন`}
      >
        <img
          src={thumbnail}
          alt=""
          className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.02] group-hover:opacity-100"
        />

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/60 bg-black/30 text-white backdrop-blur-sm transition duration-500 group-hover:scale-110">
            <span className="ml-1 text-xl">▶</span>
          </span>
        </div>
      </button>
    );
  }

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
