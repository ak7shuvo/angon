import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";

import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SkipLink from "@/components/layout/SkipLink";
import { fontVariables } from "@/lib/fonts";
import { siteConfig } from "@/lib/site";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { LanguageProvider, type Lang } from "@/lib/i18n/LanguageProvider";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "অঙ্গন — বাংলার সংস্কৃতির ডিজিটাল ভুবন",
    template: "%s — অঙ্গন",
  },

  description: siteConfig.description.bn,

  applicationName: siteConfig.nameEn,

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

  openGraph: {
    type: "website",
    siteName: siteConfig.nameEn,
    locale: siteConfig.locale.bn,
    alternateLocale: [siteConfig.locale.en],
    title: "অঙ্গন — বাংলার সংস্কৃতির ডিজিটাল ভুবন",
    description: siteConfig.description.bn,
    url: siteConfig.url,
  },

  twitter: {
    card: "summary_large_image",
    title: "অঙ্গন — বাংলার সংস্কৃতির ডিজিটাল ভুবন",
    description: siteConfig.description.bn,
  },

  // Installability metadata. A service worker is intentionally not registered
  // yet, so no offline capability is claimed.
  manifest: "/manifest.webmanifest",

  appleWebApp: {
    capable: true,
    title: siteConfig.nameEn,
    statusBarStyle: "default",
  },

  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: siteConfig.themeColor,
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("angon-lang")?.value;
  const initialLang: Lang = cookieLang === "en" ? "en" : "bn";

  return (
    <html lang={initialLang} className={fontVariables}>
      <body>
        <LanguageProvider initialLang={initialLang}>
          <AuthProvider>
            <SkipLink />

            <div className="flex min-h-svh flex-col">
              <Header />

              <div id="angon-main" className="min-w-0 flex-1">
                {children}
              </div>

              <Footer />
            </div>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
