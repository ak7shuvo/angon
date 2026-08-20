import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "আঙন — বাংলার সংস্কৃতির ডিজিটাল ভুবন",
    template: "%s — আঙন",
  },
  description:
    "বাংলার সংগীত, বাদ্যযন্ত্র, লোকঐতিহ্য, পর্যটন, গল্প, লেখা ও সাংস্কৃতিক স্মৃতির একটি জীবন্ত ডিজিটাল আর্কাইভ।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body className="min-h-screen bg-[var(--paper)] text-[var(--ink)] antialiased">
        <div className="flex min-h-screen flex-col">

          <Header />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

        </div>
      </body>
    </html>
  );
}
