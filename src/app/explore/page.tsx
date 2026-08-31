import type { Metadata } from "next";

import ExploreClient from "./ExploreClient";

export const metadata: Metadata = {
  title: "সব কিছু",
  description:
    "আঙনের সম্পূর্ণ সংগ্রহ—গান, শিল্পী, বাদ্যযন্ত্র, স্থান, ঐতিহ্য, চলচ্চিত্র, পাঠ ও লেখা এক পাতায়।",
  alternates: { canonical: "/explore" },
};

export default function ExplorePage() {
  return <ExploreClient />;
}
