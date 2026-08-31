import type { Metadata } from "next";

import JournalIndex from "./JournalIndex";

export const metadata: Metadata = {
  title: "আঙনের লেখা",
  description:
    "সংস্কৃতি, ভ্রমণ, ঐতিহ্য ও মানুষের জীবন নিয়ে আঙনের প্রবন্ধ, গল্প ও গবেষণা।",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return <JournalIndex />;
}
