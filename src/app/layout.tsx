import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "অঙ্গন — বাংলার সংস্কৃতির ডিজিটাল ভুবন",
    template: "%s — অঙ্গন",
  },

  description:
    "বাংলার সংগীত, বাদ্যযন্ত্র, লোকঐতিহ্য, পর্যটন, গল্প, লেখা ও সাংস্কৃতিক স্মৃতির একটি জীবন্ত ডিজিটাল আর্কাইভ.",

  keywords: [
    "বাংলা সংস্কৃতি",
    "লোকসংগীত",
    "দোতারা",
    "বাংলার ঐতিহ্য",
    "বাংলাদেশ পর্যটন",
    "লোকঐতিহ্য",
    "cultural archive",
    "Bangla culture",
    "Bangladesh heritage",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>
        <div className="flex min-h-screen flex-col">

          <Header />

          <div className="min-w-0 flex-1">
            {children}
          </div>

          <Footer />

        </div>
      </body>
    </html>
  );
}
