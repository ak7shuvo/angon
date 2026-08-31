import type { MetadataRoute } from "next";

import { articles, heritage, places } from "@/data/editorial";
import { lessons } from "@/data/lessons";
import { artists, instruments, songs } from "@/data/music";
import { videos } from "@/data/watch";
import { siteConfig } from "@/lib/site";

const staticRoutes = [
  "",
  "/explore",
  "/music",
  "/music/artists",
  "/music/instruments",
  "/music/lyrics",
  "/learn",
  "/watch",
  "/journal",
  "/journal/angon-er-kotha",
  "/tourism",
  "/heritage",
  "/documentary",
  "/contribution",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path}`;
  const lastModified = new Date();

  return [
    ...staticRoutes.map((path) => ({
      url: url(path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...songs.map((s) => ({ url: url(`/music/lyrics/${s.slug}`), lastModified })),
    ...artists.map((a) => ({ url: url(`/music/artists/${a.slug}`), lastModified })),
    ...instruments.map((i) => ({
      url: url(`/music/instruments/${i.slug}`),
      lastModified,
    })),
    ...places.map((p) => ({ url: url(`/tourism/${p.slug}`), lastModified })),
    ...heritage.map((h) => ({ url: url(`/heritage/${h.slug}`), lastModified })),
    ...videos.map((v) => ({ url: url(`/watch/${v.slug}`), lastModified })),
    ...articles.map((a) => ({ url: url(`/journal/${a.slug}`), lastModified })),
    ...lessons.map((l) => ({
      url: url(`/learn/${l.instrumentSlug}/${l.slug}`),
      lastModified,
    })),
  ];
}
