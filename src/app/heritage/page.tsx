import Breadcrumb from "@/components/content/Breadcrumb";
import HeritageCard from "@/components/editorial/HeritageCard";
import { heritage } from "@/data/editorial";

export default function HeritagePage() {
  return (
    <main className="angon-editorial-page">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb items={[{ label: "জীবন্ত ঐতিহ্য" }]} />

        <div className="mt-14 max-w-4xl">
          <p className="angon-typewriter text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
            Intangible Cultural Heritage
          </p>

          <h1 className="angon-bangla mt-5 text-5xl md:text-8xl">
            জীবন্ত ঐতিহ্য
          </h1>

          <p className="angon-serif mt-7 max-w-3xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
            যেসব ঐতিহ্য জাদুঘরে পড়ে থাকে না—
            মানুষের জীবনের মধ্যেই বেঁচে থাকে।
          </p>
        </div>

      </section>

      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
        <div className="angon-container py-20 md:py-28">

          <div className="grid gap-3 md:grid-cols-3">
            {heritage.map((item) => (
              <HeritageCard key={item.slug} item={item} />
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
