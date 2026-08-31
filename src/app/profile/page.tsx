import type { Metadata } from "next";

import ProfileClient from "./ProfileClient";

export const metadata: Metadata = {
  title: "পরিচয়",
  description: "আঙনে আপনার পরিচয় ও প্রকাশিত কাজ।",
  alternates: { canonical: "/profile" },
  robots: { index: false },
};

export default function ProfilePage() {
  return <ProfileClient />;
}
