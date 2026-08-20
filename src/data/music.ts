import type { Artist, Instrument, Song } from "@/types/content";

export const artists: Artist[] = [
  {
    slug: "lalan",
    name: "লালন",
    englishName: "Lalon",
    region: "কুষ্টিয়া",
    tradition: "বাউল",
    shortBio:
      "বাংলার আধ্যাত্মিক লোকসংগীত ও মানবতাবাদী দর্শনের অন্যতম প্রধান সাধক ও গীতিকার।",
    featured: true,
  },
  {
    slug: "shah-abdul-karim",
    name: "শাহ আবদুল করিম",
    englishName: "Shah Abdul Karim",
    region: "সুনামগঞ্জ",
    tradition: "ভাটিয়ালি · বাউল",
    shortBio:
      "ভাটি অঞ্চলের জীবন, প্রেম, দুঃখ ও মানুষের কথা গানে তুলে ধরা কিংবদন্তি শিল্পী।",
    featured: true,
  },
  {
    slug: "radharaman-dutta",
    name: "রাধারমণ দত্ত",
    englishName: "Radharaman Dutta",
    region: "সিলেট",
    tradition: "ধামাইল",
    shortBio:
      "সিলেটের লোকসংগীত ও ধামাইল ধারার অন্যতম গুরুত্বপূর্ণ কবি ও গীতিকার।",
    featured: true,
  },
];

export const songs: Song[] = [
  {
    slug: "khachar-bhitor-ochin-pakhi",
    title: "খাঁচার ভিতর অচিন পাখি",
    englishTitle: "Khachar Bhitor Ochin Pakhi",
    tradition: "বাউল",
    region: "কুষ্টিয়া",
    artist: "লালন",
    description:
      "মানুষের দেহ, আত্মা ও অচেনা সত্তাকে ঘিরে লালনের বহুল পরিচিত একটি গান।",
    excerpt:
      "খাঁচার ভিতর অচিন পাখি কেমনে আসে যায়...",
    featured: true,
  },
  {
    slug: "age-ki-sundor-din-kataitam",
    title: "আগে কী সুন্দর দিন কাটাইতাম",
    englishTitle: "Age Ki Shundor Din Kataitam",
    tradition: "ভাটি গান",
    region: "সুনামগঞ্জ",
    artist: "শাহ আবদুল করিম",
    description:
      "ভাটি অঞ্চলের সামাজিক জীবন, হারিয়ে যাওয়া সময় ও মানুষের স্মৃতির গান।",
    excerpt:
      "আগে কী সুন্দর দিন কাটাইতাম...",
    featured: true,
  },
  {
    slug: "bhromor-koio",
    title: "ভ্রমর কইয়ো গিয়া",
    englishTitle: "Bhromor Koio Giya",
    tradition: "ধামাইল",
    region: "সিলেট",
    artist: "রাধারমণ দত্ত",
    description:
      "সিলেটের ধামাইল ঐতিহ্যের সঙ্গে গভীরভাবে যুক্ত একটি জনপ্রিয় গান।",
    excerpt:
      "ভ্রমর কইয়ো গিয়া...",
    featured: true,
  },
];

export const instruments: Instrument[] = [
  {
    slug: "dotara",
    name: "দোতারা",
    englishName: "Dotara",
    category: "তারবাদ্য",
    origin: "বাংলার লোকসংগীত",
    description:
      "বাংলার লোকসংগীতের সঙ্গে গভীরভাবে যুক্ত একটি তারবাদ্য, যার সুর বহু লোকধারার পরিচিত শব্দ হয়ে উঠেছে।",
    featured: true,
  },
  {
    slug: "tabla",
    name: "তবলা",
    englishName: "Tabla",
    category: "অবনদ্ধ বাদ্য",
    origin: "দক্ষিণ এশিয়া",
    description:
      "ছন্দ ও তালের সূক্ষ্ম প্রকাশের জন্য ব্যবহৃত একটি গুরুত্বপূর্ণ তালবাদ্য।",
    featured: true,
  },
];
