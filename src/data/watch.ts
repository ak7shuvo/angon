export type Video = {
  slug: string;
  title: string;
  englishTitle: string;
  category: string;
  region: string;
  duration: string;
  description: string;
  youtubeId?: string;
  featured?: boolean;
};

export const videos: Video[] = [
  {
    slug: "haorer-manusher-kotha",
    title: "হাওরের মানুষের কথা",
    englishTitle: "Voices of the Haor",
    category: "ডকুমেন্টারি",
    region: "সুনামগঞ্জ",
    duration: "১২ মিনিট",
    featured: true,
    description:
      "বর্ষা নামিলে হাওরের চেহারা বদলাইয়া যায়। পথের জায়গায় জল, মাঠের জায়গায় ঢেউ। এই জলের ভিতরেই মানুষের ঘর, কাজ, অপেক্ষা ও সংসার। এই চলচ্চিত্র সেই জীবনের কাছে কিছুক্ষণ বসিয়া থাকার চেষ্টা।",
  },

  {
    slug: "sutor-vitor-golpo",
    title: "সুতোর ভিতর গল্প",
    englishTitle: "Stories in Thread",
    category: "কারুশিল্প",
    region: "বাংলাদেশ",
    duration: "১৮ মিনিট",
    featured: true,
    description:
      "এক টুকরা কাপড়ের উপর সেলাই করা নকশার দিকে তাকাইলে প্রথমে শুধু রঙ দেখা যায়। একটু কাছে গেলে দেখা যায়—সেখানে ঘর আছে, গাছ আছে, মানুষ আছে, আর আছে কোনো একদিনের কথা।",
  },

  {
    slug: "dotarar-rat",
    title: "দোতারার রাত",
    englishTitle: "A Night with the Dotara",
    category: "সংগীত",
    region: "বাংলা",
    duration: "৯ মিনিট",
    featured: true,
    description:
      "রাত গভীর হইলে কথাবার্তা থামিয়া আসে। উঠানের এক পাশে বসিয়া একজন শিল্পী দোতারা হাতে নেন। তারপর খুব অল্প শব্দে একটি পুরোনো সুর ঘরের বাইরে ছড়াইয়া পড়ে।",
  },

  {
    slug: "bristi-pore-sreemangale",
    title: "বৃষ্টি পড়ে শ্রীমঙ্গলে",
    englishTitle: "Rain in Sreemangal",
    category: "ভ্রমণ",
    region: "মৌলভীবাজার",
    duration: "১১ মিনিট",
    featured: false,
    description:
      "চা-বাগানের পথ ভিজিয়া গেলে দূরের সবুজ আরও গাঢ় দেখায়। এই যাত্রা কোনো checklist-এর ভ্রমণ নয়; বরং একটি জায়গার ধীর স্বর শুনিবার চেষ্টা।",
  },
];

export const featuredVideos = videos.filter(
  (video) => video.featured
);
