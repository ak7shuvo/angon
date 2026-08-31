/**
 * Single source of truth for site-level identity and metadata.
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment to the canonical
 * origin; the localhost fallback keeps local builds working.
 */
export const siteConfig = {
  name: "অঙ্গন",
  nameEn: "Angon",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: { bn: "bn_BD", en: "en_US" },
  description: {
    bn: "বাংলার সংগীত, বাদ্যযন্ত্র, লোকঐতিহ্য, পর্যটন, গল্প, লেখা ও সাংস্কৃতিক স্মৃতির একটি জীবন্ত ডিজিটাল আর্কাইভ।",
    en: "A living digital archive of Bangla music, instruments, folk heritage, travel, stories, writing and cultural memory.",
  },
  themeColor: "#8f3a2a",
  backgroundColor: "#efe6d5",
} as const;

export type SiteConfig = typeof siteConfig;
