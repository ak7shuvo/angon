import type { LocalizedText } from "@/types/content";

/**
 * Homepage content.
 *
 * The Bangla is the source text, carried over from the original homepage
 * components. English here is a careful editorial rendering of descriptive
 * copy — it is not applied to song lyrics, poetry or narrative writing, which
 * stay in Bangla in `src/data/editorial.ts` until translated by an editor.
 */

export type World = {
  slug: string;
  href: string;
  name: LocalizedText;
  description: LocalizedText;
  /** Which count from the archive to surface, if any. */
  countKey?:
    | "songs"
    | "artists"
    | "instruments"
    | "places"
    | "heritage"
    | "films"
    | "lessons"
    | "writing";
  /** Highlighted as the primary entry point on the grid. */
  feature?: boolean;
};

export const worlds: World[] = [
  {
    slug: "music",
    href: "/music",
    name: { bn: "সংগীত", en: "Music" },
    description: {
      bn: "লোকগান, শিল্পী, গানের কথা ও সুরের ইতিহাস।",
      en: "Folk songs, artists, lyrics, and the history of melody.",
    },
    countKey: "songs",
    feature: true,
  },
  {
    slug: "heritage",
    href: "/heritage",
    name: { bn: "ঐতিহ্য", en: "Heritage" },
    description: {
      bn: "গান, ভাষা, উৎসব, আচার ও কারিগরি জ্ঞানের জীবন্ত উত্তরাধিকার।",
      en: "The living inheritance of song, language, festival, ritual and craft knowledge.",
    },
    countKey: "heritage",
  },
  {
    slug: "learn",
    href: "/learn",
    name: { bn: "শেখা", en: "Learning" },
    description: {
      bn: "দোতারা, তবলা ও ঐতিহ্যবাহী বাদ্যযন্ত্রের পাঠ।",
      en: "Lessons in dotara, tabla and other traditional instruments.",
    },
    countKey: "lessons",
  },
  {
    slug: "watch",
    href: "/watch",
    name: { bn: "দেখুন", en: "Watch" },
    description: {
      bn: "ডকুমেন্টারি, সাক্ষাৎকার ও দৃশ্যমান গল্প।",
      en: "Documentaries, interviews, and stories told on film.",
    },
    countKey: "films",
  },
  {
    slug: "journal",
    href: "/journal",
    name: { bn: "গল্প ও জার্নাল", en: "Stories & Journal" },
    description: {
      bn: "মানুষ, স্থান ও স্মৃতির লেখা, প্রবন্ধ ও গবেষণা।",
      en: "Writing, essays and research on people, places and memory.",
    },
    countKey: "writing",
  },
  {
    slug: "tourism",
    href: "/tourism",
    name: { bn: "ভ্রমণ", en: "Tourism" },
    description: {
      bn: "স্থান, সংস্কৃতি ও দায়িত্বশীল ভ্রমণের কথা।",
      en: "Places, culture, and the practice of travelling responsibly.",
    },
    countKey: "places",
  },
  {
    slug: "contribution",
    href: "/contribution",
    name: { bn: "অবদান", en: "Contribute" },
    description: {
      bn: "আপনার জানা গল্প, গান বা স্মৃতি এই সংগ্রহে যুক্ত করুন।",
      en: "Add the story, song or memory you carry to this collection.",
    },
  },
];

/** Folk traditions introduced on the homepage music panel. */
export const musicTraditions: Array<{
  name: LocalizedText;
  region: LocalizedText;
  description: LocalizedText;
}> = [
  {
    name: { bn: "ভাটিয়ালি", en: "Bhatiyali" },
    region: { bn: "নদী ও নৌকার গান", en: "Songs of river and boat" },
    description: {
      bn: "নদী, মাঝি ও দীর্ঘ যাত্রার সঙ্গে জন্ম নেওয়া এক গভীর লোকসংগীতের ধারা।",
      en: "A deep folk tradition born from rivers, boatmen and long journeys.",
    },
  },
  {
    name: { bn: "বাউল", en: "Baul" },
    region: { bn: "মনের মানুষের সন্ধান", en: "In search of the inner self" },
    description: {
      bn: "দেহ, মন, মানুষ ও আত্মঅনুসন্ধানের সহজ অথচ গভীর দর্শনের গান।",
      en: "Songs carrying a simple yet profound philosophy of body, mind, humanity and self-inquiry.",
    },
  },
  {
    name: { bn: "ভাওয়াইয়া", en: "Bhawaiya" },
    region: { bn: "উত্তরের মাটির সুর", en: "Melodies of the northern soil" },
    description: {
      bn: "উত্তর বাংলার জীবন, বিরহ ও মানুষের অনুভূতির সঙ্গে জড়িয়ে থাকা গান।",
      en: "Songs bound up with the life, longing and feeling of northern Bengal.",
    },
  },
];

/** Editorial copy for the standing homepage panels. */
export const homePanels = {
  music: {
    label: "From the musical archive",
    title: {
      bn: "মাটির কাছ থেকে উঠে আসা সুর",
      en: "Melodies that rise from the soil",
    },
    description: {
      bn: "বাংলার লোকসংগীত শুধু গান নয়—এগুলো মানুষের জীবন, নদী, শ্রম, প্রেম, বিচ্ছেদ ও বিশ্বাসের স্মৃতি।",
      en: "The folk music of Bengal is not only song — it is the memory of lives, rivers, labour, love, parting and belief.",
    },
  },

  learning: {
    label: "Learn by doing",
    title: {
      bn: "যে সুর শোনা যায়, সে সুর শেখাও যায়",
      en: "A melody you can hear is a melody you can learn",
    },
    description: {
      bn: "ঐতিহ্যবাহী বাদ্যযন্ত্রকে শুধু জাদুঘরে নয়—হাতে, কানে ও অনুশীলনের মধ্যে বাঁচিয়ে রাখার পাঠ।",
      en: "Keeping traditional instruments alive not in museums but in the hand, the ear and the practice.",
    },
  },

  watch: {
    label: "Moving archive",
    title: {
      bn: "চোখের সামনে যে গল্প",
      en: "Stories told before the eye",
    },
    description: {
      bn: "মানুষের কথা কখনো কাগজে ধরা পড়ে, কখনো আবার ধরা পড়ে মুখের ভাঁজে, গানের সুরে কিংবা বৃষ্টির শব্দে।",
      en: "What people say is sometimes caught on paper, and sometimes in the lines of a face, the turn of a song, or the sound of rain.",
    },
  },

  journal: {
    label: "Journal & research",
    title: {
      bn: "চিন্তারও একটি অঙ্গন দরকার",
      en: "Thought needs a courtyard too",
    },
    description: {
      bn: "সংস্কৃতি, পর্যটন, ঐতিহ্য ও মানুষের জীবন নিয়ে দীর্ঘ লেখা, গবেষণা ও ভাবনা।",
      en: "Long-form writing, research and reflection on culture, travel, heritage and the lives of people.",
    },
  },

  tourism: {
    label: "Travel differently",
    title: {
      bn: "ভ্রমণ মানে শুধু কোথাও যাওয়া নয়",
      en: "Travel is more than arriving somewhere",
    },
    description: {
      bn: "একটি জায়গার মানুষ, সংস্কৃতি, খাবার, স্মৃতি ও পরিবেশকে বুঝে ভ্রমণ করার গল্প।",
      en: "Travelling with an understanding of a place's people, culture, food, memory and environment.",
    },
  },

  heritage: {
    label: "Intangible heritage",
    title: {
      bn: "যা হাতে ধরা যায় না, তবু হারিয়ে গেলে সবকিছু বদলে যায়।",
      en: "What cannot be held in the hand — yet changes everything when it is lost.",
    },
    lead: {
      bn: "গান, ভাষা, উৎসব, আচার, গল্প, কারিগরি জ্ঞান—মানুষের জীবনযাপনের ভিতর লুকিয়ে থাকা ঐতিহ্য।",
      en: "Song, language, festival, ritual, story, craft knowledge — the heritage hidden inside the way people live.",
    },
    body: {
      bn: "আঙন এই অদৃশ্য সাংস্কৃতিক সম্পদকে নথিবদ্ধ করতে চায়—মানুষ, স্থান, গান, বাদ্যযন্ত্র ও স্মৃতির পারস্পরিক সম্পর্কের ভিতর দিয়ে।",
      en: "Angon sets out to document this invisible cultural wealth through the relationships between people, places, songs, instruments and memory.",
    },
  },

  contribution: {
    label: "Keep the memory alive",
    title: {
      bn: "আপনার জানা কোনো গল্প হয়তো কারও অজানা।",
      en: "A story you know may be one no one else has told.",
    },
    description: {
      bn: "কোনো গান, গল্প, ভ্রমণের অভিজ্ঞতা, শিল্পী, বাদ্যযন্ত্র বা সাংস্কৃতিক তথ্য আমাদের সঙ্গে ভাগ করে নিন।",
      en: "Share a song, a story, a journey, an artist, an instrument, or anything else you know.",
    },
  },
} satisfies Record<
  string,
  { label: string } & Record<string, LocalizedText | string>
>;
