import type { Metadata } from "next";

import SettingsClient from "./SettingsClient";

export const metadata: Metadata = {
  title: "সেটিংস",
  description: "আঙনের ভাষা ও অ্যাকাউন্ট সেটিংস।",
  alternates: { canonical: "/settings" },
  robots: { index: false },
};

export default function SettingsPage() {
  return <SettingsClient />;
}
