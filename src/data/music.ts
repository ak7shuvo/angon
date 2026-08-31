import type { Artist, Instrument, Song } from "@/types/content";

export const artists: Artist[] = [
  {
    slug: "lalan",
    name: {
      bn: "লালন",
      en: "Lalon",
    },
    englishName: "Lalon",
    region: {
      bn: "কুষ্টিয়া",
      en: "Kushtia",
    },
    tradition: {
      bn: "বাউল",
      en: "Baul",
    },
    shortBio: {
      bn: "বাংলার আধ্যাত্মিক লোকসংগীত ও মানবতাবাদী দর্শনের অন্যতম প্রধান সাধক ও গীতিকার।",
      en: "One of the foremost mystics and lyricists of Bengal's spiritual folk music tradition, whose songs explore humanity, inner freedom, and the nature of existence.",
    },
    featured: true,
  },

  {
    slug: "shah-abdul-karim",
    name: {
      bn: "শাহ আবদুল করিম",
      en: "Shah Abdul Karim",
    },
    englishName: "Shah Abdul Karim",
    region: {
      bn: "সুনামগঞ্জ",
      en: "Sunamganj",
    },
    tradition: {
      bn: "ভাটিয়ালি · বাউল",
      en: "Bhatiali · Baul",
    },
    shortBio: {
      bn: "ভাটি অঞ্চলের জীবন, প্রেম, দুঃখ ও মানুষের কথা গানে তুলে ধরা কিংবদন্তি শিল্পী।",
      en: "A legendary voice of the haor country, whose songs gave expression to the lives, loves, sorrows, and struggles of its people.",
    },
    featured: true,
  },

  {
    slug: "radharaman-dutta",
    name: {
      bn: "রাধারমণ দত্ত",
      en: "Radharaman Dutta",
    },
    englishName: "Radharaman Dutta",
    region: {
      bn: "সিলেট",
      en: "Sylhet",
    },
    tradition: {
      bn: "ধামাইল",
      en: "Dhamail",
    },
    shortBio: {
      bn: "সিলেটের লোকসংগীত ও ধামাইল ধারার অন্যতম গুরুত্বপূর্ণ কবি ও গীতিকার।",
      en: "One of the most important poets and lyricists of Sylhet's folk music and Dhamail tradition.",
    },
    featured: true,
  },
];

export const songs: Song[] = [
  {
    slug: "khachar-bhitor-ochin-pakhi",
    title: {
      bn: "খাঁচার ভিতর অচিন পাখি",
      en: "The Unknown Bird Within the Cage",
    },
    englishTitle: "Khachar Bhitor Ochin Pakhi",
    tradition: {
      bn: "বাউল",
      en: "Baul",
    },
    region: {
      bn: "কুষ্টিয়া",
      en: "Kushtia",
    },
    artist: "লালন",
    description: {
      bn: "মানুষের দেহ, আত্মা ও অচেনা সত্তাকে ঘিরে লালনের বহুল পরিচিত একটি গান।",
      en: "One of Lalon's best-known songs, contemplating the human body, the soul, and the mysterious presence within us that remains beyond easy understanding.",
    },
    excerpt: {
      bn: "খাঁচার ভিতর অচিন পাখি কেমনে আসে যায়...",
      en: "How does the unknown bird come and go within the cage...",
    },
    featured: true,
  },

  {
    slug: "age-ki-sundor-din-kataitam",
    title: {
      bn: "আগে কী সুন্দর দিন কাটাইতাম",
      en: "Those Beautiful Days We Once Lived",
    },
    englishTitle: "Age Ki Shundor Din Kataitam",
    tradition: {
      bn: "ভাটি গান",
      en: "Bhatiali / Haor Song",
    },
    region: {
      bn: "সুনামগঞ্জ",
      en: "Sunamganj",
    },
    artist: "শাহ আবদুল করিম",
    description: {
      bn: "ভাটি অঞ্চলের সামাজিক জীবন, হারিয়ে যাওয়া সময় ও মানুষের স্মৃতির গান।",
      en: "A song of the haor country, carrying memories of its social life, vanished times, and the people and relationships that shaped them.",
    },
    excerpt: {
      bn: "আগে কী সুন্দর দিন কাটাইতাম...",
      en: "How beautiful those days once were...",
    },
    featured: true,
  },

  {
    slug: "bhromor-koio",
    title: {
      bn: "ভ্রমর কইয়ো গিয়া",
      en: "O Bumblebee, Go and Tell Her",
    },
    englishTitle: "Bhromor Koio Giya",
    tradition: {
      bn: "ধামাইল",
      en: "Dhamail",
    },
    region: {
      bn: "সিলেট",
      en: "Sylhet",
    },
    artist: "রাধারমণ দত্ত",
    description: {
      bn: "সিলেটের ধামাইল ঐতিহ্যের সঙ্গে গভীরভাবে যুক্ত একটি জনপ্রিয় গান।",
      en: "A beloved song deeply woven into Sylhet's Dhamail tradition, where collective singing and movement give the song its living social character.",
    },
    excerpt: {
      bn: "ভ্রমর কইয়ো গিয়া...",
      en: "O bumblebee, go and tell her...",
    },
    featured: true,
  },
];

export const instruments: Instrument[] = [
  {
    slug: "dotara",
    name: {
      bn: "দোতারা",
      en: "Dotara",
    },
    englishName: "Dotara",
    category: {
      bn: "তারবাদ্য",
      en: "String instrument",
    },
    origin: {
      bn: "বাংলার লোকসংগীত",
      en: "Bengal's folk music traditions",
    },
    description: {
      bn: "বাংলার লোকসংগীতের সঙ্গে গভীরভাবে যুক্ত একটি তারবাদ্য, যার সুর বহু লোকধারার পরিচিত শব্দ হয়ে উঠেছে।",
      en: "A string instrument deeply rooted in Bengal's folk music traditions, whose distinctive sound has become part of the musical language of many folk forms.",
    },
    featured: true,
  },

  {
    slug: "tabla",
    name: {
      bn: "তবলা",
      en: "Tabla",
    },
    englishName: "Tabla",
    category: {
      bn: "অবনদ্ধ বাদ্য",
      en: "Percussion instrument",
    },
    origin: {
      bn: "দক্ষিণ এশিয়া",
      en: "South Asia",
    },
    description: {
      bn: "ছন্দ ও তালের সূক্ষ্ম প্রকাশের জন্য ব্যবহৃত একটি গুরুত্বপূর্ণ তালবাদ্য।",
      en: "An important percussion instrument known for its nuanced expression of rhythm and tala across South Asian musical traditions.",
    },
    featured: true,
  },
];
