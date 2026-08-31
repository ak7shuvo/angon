import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HeritageDetailContent from "@/components/content/HeritageDetailContent";
import { heritage } from "@/data/editorial";

export function generateStaticParams() {
  return heritage.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = heritage.find((entry) => entry.slug === slug);

  if (!item) return {};

  return {
    title: item.title.bn,
    description: item.excerpt.bn,
    alternates: { canonical: `/heritage/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.title.bn,
      description: item.excerpt.bn,
      url: `/heritage/${item.slug}`,
    },
  };
}

export default async function HeritageDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = heritage.find((entry) => entry.slug === slug);

  if (!item) notFound();

  return <HeritageDetailContent item={item} />;
}
