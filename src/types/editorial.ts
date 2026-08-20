export type Article = {
  slug: string;
  title: string;
  englishTitle: string;
  category: string;
  excerpt: string;
  body: string[];
  region?: string;
  featured?: boolean;
  date: string;
};

export type Place = {
  slug: string;
  name: string;
  englishName: string;
  region: string;
  type: string;
  excerpt: string;
  description: string;
  featured?: boolean;
};

export type Heritage = {
  slug: string;
  title: string;
  englishTitle: string;
  region: string;
  category: string;
  excerpt: string;
  description: string;
  featured?: boolean;
};

export type Documentary = {
  slug: string;
  title: string;
  englishTitle: string;
  region: string;
  duration: string;
  excerpt: string;
  youtubeId?: string;
  featured?: boolean;
};
