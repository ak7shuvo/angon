import type { Metadata } from "next";
import type { ReactNode } from "react";

import ContributorSidebar from "@/components/contributor/ContributorSidebar";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function ContributorLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="angon-container">
      <div className="grid min-h-[60vh] md:grid-cols-[15rem_minmax(0,1fr)]">
        <ContributorSidebar />

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
