import type { Metadata } from "next";

import AngonErKotha from "./AngonErKotha";

export const metadata: Metadata = {
  title: "আঙন : জল, মাটি ও মানুষের কথকতা",
  description:
    "হাওরের জল, নকশিকাঁথার সেলাই, মাটির গন্ধ আর মানুষের মুখে মুখে বেঁচে থাকা বাংলার এক অনন্ত কথকতা।",
  alternates: { canonical: "/journal/angon-er-kotha" },
  openGraph: {
    type: "article",
    title: "আঙন : জল, মাটি ও মানুষের কথকতা",
    description:
      "হাওরের জল, নকশিকাঁথার সেলাই, মাটির গন্ধ আর মানুষের মুখে মুখে বেঁচে থাকা বাংলার এক অনন্ত কথকতা।",
    url: "/journal/angon-er-kotha",
  },
};

export default function AngonErKothaPage() {
  return <AngonErKotha />;
}
