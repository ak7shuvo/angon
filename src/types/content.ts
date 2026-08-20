export type Artist = {
  slug: string;
  name: string;
  englishName: string;
  region: string;
  tradition: string;
  shortBio: string;
  featured?: boolean;
};

export type Song = {
  slug: string;
  title: string;
  englishTitle: string;
  tradition: string;
  region: string;
  artist?: string;
  description: string;
  excerpt: string;
  featured?: boolean;
};

export type Instrument = {
  slug: string;
  name: string;
  englishName: string;
  category: string;
  origin: string;
  description: string;
  featured?: boolean;
};

export type Lesson = {
  slug: string;
  title: string;
  instrument: string;
  instrumentSlug: string;
  level: "শুরু" | "প্রাথমিক" | "মধ্যম";
  duration: string;
  description: string;
  lessonNumber: number;
};
