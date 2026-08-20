import Link from "next/link";
import type { Article } from "@/types/editorial";

export default function ArticleCard({
  article,
}: {
  article: Article;
}) {
  return (
    <Link
      href={`/journal/${article.slug}`}
      className="group flex min-h-[360px] flex-col justify-between border border-[var(--line)] bg-[var(--paper)] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--earth)] md:p-9"
    >
      <div className="flex items-start justify-between gap-5">
        <span className="angon-typewriter text-[8px] uppercase tracking-[0.16em] text-[var(--earth)]">
          {article.category}
        </span>

        <span className="angon-typewriter text-[8px] text-[var(--ink-faded)]">
          {article.date}
        </span>
      </div>

      <div>
        <h3 className="angon-bangla text-2xl leading-[1.5] md:text-3xl">
          {article.title}
        </h3>

        <p className="angon-typewriter mt-2 text-[8px] uppercase tracking-[0.12em] text-[var(--ink-faded)]">
          {article.englishTitle}
        </p>

        <p className="mt-6 text-sm leading-7 text-[var(--ink-faded)]">
          {article.excerpt}
        </p>

        <span className="mt-7 inline-block text-sm text-[var(--earth)] transition-transform duration-300 group-hover:translate-x-2">
          পড়ুন →
        </span>
      </div>
    </Link>
  );
}
