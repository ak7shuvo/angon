import type { Metadata } from "next";

import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "নিবন্ধন",
  description: "আঙনে যোগ দিন—লিখুন, সংগ্রহ করুন ও অবদান রাখুন।",
  alternates: { canonical: "/register" },
  robots: { index: false },
};

export default function RegisterPage() {
  return <RegisterForm />;
}
