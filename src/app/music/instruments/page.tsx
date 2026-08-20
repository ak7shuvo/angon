import InstrumentCard from "@/components/music/InstrumentCard";
import Breadcrumb from "@/components/content/Breadcrumb";
import { instruments } from "@/data/music";

export default function InstrumentsPage() {
  return (
    <main className="angon-editorial-page" className="angon-container py-16 md:py-24">

      <Breadcrumb
        items={[
          { label: "সংগীত", href: "/music" },
          { label: "বাদ্যযন্ত্র" },
        ]}
      />

      <div className="mt-14">
        <p className="angon-typewriter mb-5 text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
          Instruments Archive
        </p>

        <h1 className="angon-bangla text-5xl md:text-7xl">
          বাদ্যযন্ত্র
        </h1>
      </div>

      <div className="mt-14 grid gap-3 md:grid-cols-2">
        {instruments.map((instrument) => (
          <InstrumentCard
            key={instrument.slug}
            instrument={instrument}
          />
        ))}
      </div>

    </main>
  );
}
