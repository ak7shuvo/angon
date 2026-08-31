import type { Lesson } from "@/types/content";

export const lessons: Lesson[] = [
  {
    slug: "dotara-first-steps",
    title: {
      bn: "দোতারার সঙ্গে প্রথম পরিচয়",
      en: "First Steps with the Dotara",
    },
    instrument: {
      bn: "দোতারা",
      en: "Dotara",
    },
    instrumentSlug: "dotara",
    level: "beginner",
    duration: "08 মিনিট",
    description: {
      bn: "দোতারার অংশগুলো চেনা, বসার ভঙ্গি এবং প্রথম কয়েকটি সহজ সুরের অনুশীলন।",
      en: "Learn the parts of the dotara, proper sitting posture, and practice your first few simple melodies.",
    },
    lessonNumber: 1,
  },

  {
    slug: "dotara-basic-pattern",
    title: {
      bn: "প্রথম সুর ও আঙুলের অনুশীলন",
      en: "First Melodies and Finger Practice",
    },
    instrument: {
      bn: "দোতারা",
      en: "Dotara",
    },
    instrumentSlug: "dotara",
    level: "elementary",
    duration: "14 মিনিট",
    description: {
      bn: "সহজ picking pattern ও আঙুলের movement দিয়ে প্রথম musical phrase তৈরি করা।",
      en: "Build your first musical phrases using simple picking patterns and finger movements.",
    },
    lessonNumber: 2,
  },

  {
    slug: "tabla-basic-bol",
    title: {
      bn: "তবলার প্রথম বোল",
      en: "The First Bols of Tabla",
    },
    instrument: {
      bn: "তবলা",
      en: "Tabla",
    },
    instrumentSlug: "tabla",
    level: "beginner",
    duration: "10 মিনিট",
    description: {
      bn: "তবলার basic bol, হাতের অবস্থান এবং ধীরে ধীরে তাল ধরার অনুশীলন।",
      en: "Learn basic tabla bols, hand positions, and exercises for gradually finding the rhythm.",
    },
    lessonNumber: 1,
  },

  {
    slug: "tabla-keherwa",
    title: {
      bn: "কাহারবা তালের পরিচয়",
      en: "Introduction to Keherwa Tala",
    },
    instrument: {
      bn: "তবলা",
      en: "Tabla",
    },
    instrumentSlug: "tabla",
    level: "elementary",
    duration: "16 মিনিট",
    description: {
      bn: "কাহারবা তালের কাঠামো বোঝা এবং সহজ accompaniment-এর মাধ্যমে অনুশীলন।",
      en: "Understand the structure of Keherwa tala and practice it through simple accompaniment.",
    },
    lessonNumber: 2,
  },
];
