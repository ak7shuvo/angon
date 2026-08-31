import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

/**
 * Web app manifest.
 *
 * This makes Angon installable on Android, iOS and desktop. No service worker
 * is registered yet, so the installed app still requires a network connection
 * — offline support is deliberately not claimed here.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "অঙ্গন — Angon",
    short_name: "অঙ্গন",
    description: siteConfig.description.bn,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    lang: "bn",
    dir: "ltr",
    background_color: siteConfig.backgroundColor,
    theme_color: siteConfig.themeColor,
    categories: ["education", "music", "travel", "books"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "সংগীত", url: "/music" },
      { name: "জার্নাল", url: "/journal" },
      { name: "সব কিছু", url: "/explore" },
    ],
  };
}
