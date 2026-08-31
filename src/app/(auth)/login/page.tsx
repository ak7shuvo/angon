import type { Metadata } from "next";

import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "প্রবেশ",
  description: "আঙনে প্রবেশ করিয়া আপনার লেখা ও সংগ্রহে ফিরিয়া যান।",
  alternates: { canonical: "/login" },
  robots: { index: false },
};

export default function LoginPage() {
  return <LoginForm />;
}
