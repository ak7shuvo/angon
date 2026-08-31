import type { Metadata } from "next";

import ContributionContent from "./ContributionContent";

export const metadata: Metadata = {
  title: "অবদান রাখুন",
  description:
    "আঙনে গল্প, গান, ভ্রমণকথা, ঐতিহ্য ও গবেষণা যুক্ত করিবার পদ্ধতি ও নির্দেশনা।",
  alternates: { canonical: "/contribution" },
};

export default function ContributionPage() {
  return <ContributionContent />;
}
