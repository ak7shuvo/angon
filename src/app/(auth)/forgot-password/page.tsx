import type { Metadata } from "next";

import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "পাসওয়ার্ড পুনরুদ্ধার",
  description: "আঙনের অ্যাকাউন্টের পাসওয়ার্ড পুনরুদ্ধার করুন।",
  alternates: { canonical: "/forgot-password" },
  robots: { index: false },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
