import type { Metadata } from "next";

import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "আমাদের কথা",
  description:
    "আঙন—বাংলার গান, গল্প, মানুষ, মাটি, ঐতিহ্য ও পথের এক জীবন্ত ডিজিটাল সংরক্ষণাগার।",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
