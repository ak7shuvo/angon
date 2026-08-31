export type LocalizedText = {
  bn: string;
  en: string;
};

export type LocalizedParagraphs = {
  bn: string[];
  en: string[];
};

export type Artist = {
  slug: string;
  name: LocalizedText;
  englishName: string;
  region: LocalizedText;
  tradition: LocalizedText;
  shortBio: LocalizedText;
  featured?: boolean;
};

export type Song = {
  slug: string;
  title: LocalizedText;
  englishTitle: string;
  tradition: LocalizedText;
  region: LocalizedText;
  artist?: string;
  description: LocalizedText;
  excerpt: LocalizedText;
  featured?: boolean;
};

export type Instrument = {
  slug: string;
  name: LocalizedText;
  englishName: string;
  category: LocalizedText;
  origin: LocalizedText;
  description: LocalizedText;
  featured?: boolean;
};

export type Lesson = {
  slug: string;
  title: LocalizedText;
  instrument: LocalizedText;
  instrumentSlug: string;
  level:
    | "শুরু"
    | "প্রাথমিক"
    | "মধ্যম"
    | "beginner"
    | "elementary"
    | "intermediate";
  duration: string;
  description: LocalizedText;
  lessonNumber: number;
};
