import type {
  LocalizedParagraphs,
  LocalizedText,
} from "@/types/content";

export type Article = {
  slug: string;
  title: LocalizedText;
  englishTitle: string;
  category: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedParagraphs;
  region?: LocalizedText;
  featured?: boolean;
  date: string;
};

export type Place = {
  slug: string;
  name: LocalizedText;
  englishName: string;
  region: LocalizedText;
  type: LocalizedText;
  excerpt: LocalizedText;
  description: LocalizedText;
  featured?: boolean;
};

export type Heritage = {
  slug: string;
  title: LocalizedText;
  englishTitle: string;
  region: LocalizedText;
  category: LocalizedText;
  excerpt: LocalizedText;
  description: LocalizedText;
  featured?: boolean;
};

export type Documentary = {
  slug: string;
  title: LocalizedText;
  englishTitle: string;
  region: LocalizedText;
  duration: string;
  excerpt: LocalizedText;
  youtubeId?: string;
  featured?: boolean;
};
