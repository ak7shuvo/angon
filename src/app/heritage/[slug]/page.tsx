import { notFound } from "next/navigation";
import Breadcrumb from "@/components/content/Breadcrumb";
import { heritage } from "@/data/editorial";

export function generateStaticParams() {
  return heritage.map((item) => ({
    slug: item.slug,
  }));
}

export default async function HeritageDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = heritage.find((entry) => entry.slug === slug);

  if (!item) notFound();

  return (
    <main className="angon-detail">

      <section className="angon-container py-16 md:py-24">

        <Breadcrumb
          items={[
            { label: "জীবন্ত ঐতিহ্য", href: "/heritage" },
            { label: item.title },
          ]}
        />

        <div className="mt-16 max-w-5xl">

          <p className="angon-typewriter text-[9px] uppercase tracking-[0.18em] text-[var(--earth)]">
            {item.category} · {item.region}
          </p>

          <h1 className="angon-bangla mt-5 text-5xl md:text-8xl">
            {item.title}
          </h1>

          <p className="angon-typewriter mt-3 text-[9px] uppercase tracking-[0.14em] text-[var(--ink-faded)]">
            {item.englishTitle}
          </p>

          <p className="angon-serif mt-9 max-w-3xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
            {item.excerpt}
          </p>

        </div>

      </section>

      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
        <div className="angon-container py-20 md:py-28">

          <div className="max-w-3xl">
            <p className="text-base leading-9 text-[var(--ink-faded)] md:text-lg md:leading-10">
              {item.description}
            </p>

            <div className="mt-12 border-l-2 border-[var(--earth)] pl-6">
              <p className="angon-serif text-xl leading-8 text-[var(--ink-soft)]">
                ঐতিহ্য তখনই জীবন্ত, যখন মানুষ তাকে
                ব্যবহার করে, শেখে এবং পরের প্রজন্মের কাছে পৌঁছে দেয়।
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
