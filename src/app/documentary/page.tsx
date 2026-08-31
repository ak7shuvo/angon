import type { Metadata } from "next";

import DocumentaryIntro from "./DocumentaryIntro";

export const metadata: Metadata = {
  title: "প্রামাণ্যচিত্র",
  description:
    "আঙনের প্রামাণ্যচিত্র সংগ্রহ—মানুষ, স্থান ও ঐতিহ্যের চলচ্চিত্র।",
  alternates: { canonical: "/documentary" },
};

export default function DocumentaryPage() {
  return <DocumentaryIntro />;
}
