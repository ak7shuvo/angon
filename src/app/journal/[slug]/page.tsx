import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { articles } from "@/data/editorial";
import ArticleReader from "./ArticleReader";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((entry) => entry.slug === slug);

  if (!article) return {};

  return {
    title: article.title.bn,
    description: article.excerpt.bn,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title.bn,
      description: article.excerpt.bn,
      url: `/journal/${article.slug}`,
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((entry) => entry.slug === slug);

  if (!article) notFound();

  const related = articles.filter((entry) => entry.slug !== article.slug);

  return <ArticleReader article={article} related={related.slice(0, 3)} />;
}
