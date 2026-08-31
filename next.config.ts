import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" },
    ],
  },

  async redirects() {
    return [
      // `/stories` was linked from the old header, footer and article cards
      // but never existed. That content lives in the journal.
      { source: "/stories", destination: "/journal", permanent: true },
      { source: "/stories/:slug", destination: "/journal/:slug", permanent: true },
      // Documentary cards previously pointed at this path.
      { source: "/documentaries", destination: "/watch", permanent: true },
      { source: "/documentaries/:slug", destination: "/watch/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
