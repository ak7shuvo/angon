export type ContributionStatus =
  | "draft"
  | "review"
  | "changes"
  | "published"
  | "rejected";

export type ContributionType =
  | "journal"
  | "story"
  | "travel"
  | "music"
  | "heritage"
  | "research";

export type Contributor = {
  id: string;
  name: string;
  username: string;
  role: string;
  location: string;
  bio: string;
  initials: string;
  joined: string;
};

export type Contribution = {
  id: string;
  title: string;
  type: ContributionType;
  status: ContributionStatus;
  updatedAt: string;
};

export const demoContributor: Contributor = {
  id: "demo-contributor",
  name: "আলাপন দাস",
  username: "alapon",
  role: "Writer · Cultural Observer",
  location: "সিলেট, বাংলাদেশ",
  bio: "পথের ধারে, গানের আসরে আর মানুষের মুখে যে ছোট ছোট গল্পগুলি ছড়িয়ে থাকে—সেগুলিই লিখে রাখার চেষ্টা করি।",
  initials: "আদ",
  joined: "আগস্ট ২০২৬",
};

export const demoContributions: Contribution[] = [
  {
    id: "1",
    title: "হাওরের পথে",
    type: "travel",
    status: "review",
    updatedAt: "আজ",
  },
  {
    id: "2",
    title: "দোতারার সন্ধ্যা",
    type: "music",
    status: "published",
    updatedAt: "৩ দিন আগে",
  },
  {
    id: "3",
    title: "বৃষ্টির পরে যে গ্রাম",
    type: "story",
    status: "draft",
    updatedAt: "৫ দিন আগে",
  },
  {
    id: "4",
    title: "একটি হারানো সুরের খোঁজে",
    type: "heritage",
    status: "changes",
    updatedAt: "১ সপ্তাহ আগে",
  },
];

export const statusLabels: Record<
  ContributionStatus,
  string
> = {
  draft: "Draft",
  review: "Under Review",
  changes: "Changes Requested",
  published: "Published",
  rejected: "Rejected",
};

export const typeLabels: Record<
  ContributionType,
  string
> = {
  journal: "Journal",
  story: "Story",
  travel: "Travel",
  music: "Music",
  heritage: "Heritage",
  research: "Research",
};
