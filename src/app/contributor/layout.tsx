import ContributorSidebar from "@/components/contributor/ContributorSidebar";

export default function ContributorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="angon-container">

      <div className="grid min-h-[calc(100vh-10rem)] md:grid-cols-[230px_1fr]">

        <ContributorSidebar />

        <div className="min-w-0">
          {children}
        </div>

      </div>

    </div>
  );
}
