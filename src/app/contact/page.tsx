import type { Metadata } from "next";

import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "যোগাযোগ",
  description:
    "আঙনের সঙ্গে যোগাযোগ—অবদান, সংশোধন, গবেষণা ও সহযোগিতার জন্য।",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
