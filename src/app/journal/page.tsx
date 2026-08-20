import Breadcrumb from "@/components/content/Breadcrumb";
import ArticleCard from "@/components/editorial/ArticleCard";
import { articles } from "@/data/editorial";

export default function JournalPage() {
  return (
    <main className="angon-editorial-page">

      <section className="angon-container py-16 md:py-24">
        <Breadcrumb items={[{ label: "আঙনের লেখা" }]} />

        <div className="mt-14 max-w-4xl">
          <p className="angon-typewriter text-[9px] uppercase tracking-[0.2em] text-[var(--earth)]">
            Journal · Essays · Stories
          </p>

          <h1 className="angon-bangla mt-5 text-5xl md:text-8xl">
            আঙনের লেখা
          </h1>

          <p className="angon-serif mt-7 max-w-2xl text-2xl leading-relaxed text-[var(--ink-soft)] md:text-3xl">
            মানুষ, মাটি, সংস্কৃতি ও ভ্রমণ নিয়ে
            কিছু ধীর লেখা।
          </p>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--paper-dark)]">
        <div className="angon-container py-20 md:py-28">

          <div className="grid gap-3 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
              />
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
