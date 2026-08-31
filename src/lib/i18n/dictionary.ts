/**
 * UI dictionary.
 *
 * This file holds *interface* strings only — navigation, labels, buttons,
 * form copy, empty states. Cultural, literary and editorial content lives in
 * `src/data/*` as `LocalizedText` and is translated editorially, never here.
 *
 * `bn` is the source of truth; `en` must satisfy the same shape.
 */

export const bn = {
  brand: {
    name: "অঙ্গন",
    wordmarkSub1: "ডিজিটাল",
    wordmarkSub2: "সাংস্কৃতিক সংরক্ষণাগার",
    homeAriaLabel: "অঙ্গন — মূলপাতা",
    skipToContent: "মূল বিষয়বস্তুতে যান",
  },

  nav: {
    explore: "অন্বেষণ",
    music: "সংগীত",
    learn: "শেখা",
    watch: "দেখুন",
    tourism: "ভ্রমণ",
    heritage: "ঐতিহ্য",
    journal: "জার্নাল",
    contribution: "অবদান",
    about: "আমাদের কথা",
  },

  header: {
    mainNavAriaLabel: "প্রধান নেভিগেশন",
    searchAriaLabel: "অনুসন্ধান",
    searchLabel: "অনুসন্ধান",
    searchShortcutHint: "/",
    menuOpenAriaLabel: "মেনু খুলুন",
    menuCloseAriaLabel: "মেনু বন্ধ করুন",
    mobileNavAriaLabel: "মোবাইল নেভিগেশন",
    mobileFooterLine1: "সংগীত · ঐতিহ্য · ভ্রমণ",
    mobileFooterLine2: "গল্প · শিক্ষা · গবেষণা",
    searchOverlayEyebrow: "আঙনে অনুসন্ধান",
    searchCloseAriaLabel: "অনুসন্ধান বন্ধ করুন",
    searchFieldLabel: "সংরক্ষণাগারে অনুসন্ধান করুন",
    searchPlaceholder: "কী সন্ধান করিতেছেন?",
    searchEnterHint: "Enter",
    searchDescription:
      "গান, শিল্পী, বাদ্যযন্ত্র, গল্প, ভ্রমণ, ঐতিহ্য, গবেষণা অথবা কোনো নির্দিষ্ট জনপদ—যাহা কিছু জানিতে চাহেন, তাহাই সন্ধান করিয়া দেখুন।",
    suggestedLabel: "প্রস্তাবিত",
    suggestedTerms: ["দোতারা", "বাউল", "ভাটিয়ালি", "সিলেট", "লোকগান"],
    languageAriaLabel: "ভাষা নির্বাচন",
    accountAriaLabel: "অ্যাকাউন্ট",
    signIn: "প্রবেশ",
  },

  footer: {
    brandDescriptionLine1: "বাংলার গান, গল্প, স্মৃতি,",
    brandDescriptionLine2:
      "মানুষ ও পথের এক জীবন্ত সংরক্ষণাগার; ইহা অতীত ও বর্তমানের মধ্যে এক নিরন্তর কথোপকথন।",
    brandSubtitleLine1: "ডিজিটাল সাংস্কৃতিক সংরক্ষণাগার,",
    brandSubtitleLine2: "বাংলা ও তাহার সীমানা অতিক্রম করিয়া।",
    groupExplore: "অন্বেষণ",
    groupDiscover: "আবিষ্কার",
    groupAngon: "আঙন",
    link: {
      music: "সংগীত",
      learn: "শিক্ষা",
      watch: "দেখুন",
      explore: "সব কিছু",
      tourism: "ভ্রমণ",
      heritage: "ঐতিহ্য",
      journal: "জার্নাল",
      about: "আমাদের কথা",
      contribution: "অবদান রাখুন",
      contact: "যোগাযোগ",
      login: "প্রবেশ",
    },
    tagline: "সংস্কৃতি ও স্মৃতির প্রতি শ্রদ্ধা লইয়া নির্মিত",
    country: "বাংলাদেশ",
  },

  common: {
    read: "পড়ুন",
    readMore: "পড়ুন",
    viewAll: "সব দেখুন",
    knowThePlace: "জায়গাটি জানুন",
    knowTheHeritage: "ঐতিহ্যটি জানুন",
    artistPage: "শিল্পীর পাতা",
    lyrics: "গানের কথা",
    learnMore: "জানুন",
    watchNow: "দেখুন",
    traditional: "প্রচলিত",
    loading: "লোড হইতেছে…",
    back: "ফিরিয়া যান",
    home: "মূলপাতা",
    unknown: "অজানা",
    region: "অঞ্চল",
    artist: "শিল্পী",
    category: "বিভাগ",
    duration: "সময়",
    archiveNote: "আর্কাইভ নোট",
    optional: "ঐচ্ছিক",
  },

  /** Shown when an English reader reaches content that exists only in Bangla. */
  translation: {
    banglaOnlyLabel: "মূল বাংলা",
    banglaOnlyNote:
      "এই লেখাটির নির্ভরযোগ্য ইংরেজি অনুবাদ এখনও করা হয় নাই। মূল বাংলা রচনাটিই এখানে রাখা হইয়াছে।",
  },

  home: {
    heroKicker: "বাংলার গান • গল্প • পথ",
    heroLead: "বাংলার সংস্কৃতি, স্মৃতি ও পথচলার এক জীবন্ত অঙ্গন।",
    heroNote:
      "গান থেকে গল্প, বাদ্যযন্ত্র থেকে মানুষের জীবন, মাটির পথ থেকে ভ্রমণের অভিজ্ঞতা— বাংলার অদৃশ্য ও দৃশ্যমান ঐতিহ্যকে খুঁজে দেখা, শেখা ও সংরক্ষণের একটি ডিজিটাল জায়গা।",
    heroAbout: "আঙন পরিচিতি",
    heroExplore: "আঙন ঘুরিয়া দেখুন",
    heroArchiveLine: "একটি ডিজিটাল সাংস্কৃতিক সংরক্ষণাগার",
    heroYear: "১৪৩৩ বঙ্গাব্দ",
    heroScroll: "নিচে নামুন",
    exploreEyebrow: "আঙন অন্বেষণ",
    exploreTitle: "এমন এক স্থান, যেখানে বাংলাকে নূতন করিয়া আবিষ্কার করা যায়।",
    exploreDescription:
      "গান হইতে গল্প, বাদ্যযন্ত্র হইতে ভ্রমণ—বাংলার দৃশ্যমান ও অদৃশ্য সাংস্কৃতিক সম্পদের এক জীবন্ত সংগ্রহ।",
  },

  counts: {
    songs: "গান",
    artists: "শিল্পী",
    instruments: "বাদ্যযন্ত্র",
    places: "স্থান",
    heritage: "ঐতিহ্য",
    films: "চলচ্চিত্র",
    lessons: "পাঠ",
    writing: "লেখা",
  },

  explore: {
    title: "সব কিছু",
    lead: "আঙনের সংগ্রহে যা কিছু আছে—গান, শিল্পী, বাদ্যযন্ত্র, স্থান, ঐতিহ্য, চলচ্চিত্র, পাঠ ও লেখা—এক পাতায়।",
    filterLabel: "বিভাগ অনুসারে দেখুন",
    all: "সবকিছু",
    results: "টি ভুক্তি",
    empty: "এই বিভাগে এখনও কিছু যোগ করা হয় নাই।",
  },

  auth: {
    loginTitle: "আঙনে প্রবেশ",
    loginLead: "আপনার লেখা, সংগ্রহ ও খসড়ায় ফিরিয়া যান।",
    registerTitle: "আঙনে যোগ দিন",
    registerLead:
      "লিখুন, সংগ্রহ করুন এবং বাংলার সাংস্কৃতিক সংরক্ষণাগারে অবদান রাখুন।",
    forgotTitle: "পাসওয়ার্ড পুনরুদ্ধার",
    forgotLead:
      "আপনার ইমেইল ঠিকানা দিন। অ্যাকাউন্ট থাকিলে পুনরুদ্ধারের নির্দেশনা পাঠানো হইবে।",

    name: "নাম",
    namePlaceholder: "আপনার নাম",
    email: "ইমেইল",
    emailPlaceholder: "you@example.com",
    password: "পাসওয়ার্ড",
    passwordPlaceholder: "কমপক্ষে ৮ অক্ষর",
    confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",

    showPassword: "পাসওয়ার্ড দেখান",
    hidePassword: "পাসওয়ার্ড লুকান",
    rememberMe: "এই ডিভাইসে মনে রাখুন",
    forgotPassword: "পাসওয়ার্ড ভুলিয়াছেন?",

    submitLogin: "প্রবেশ করুন",
    submitRegister: "অ্যাকাউন্ট তৈরি করুন",
    submitForgot: "নির্দেশনা পাঠান",
    submitting: "অপেক্ষা করুন…",

    noAccount: "অ্যাকাউন্ট নাই?",
    hasAccount: "আগে হইতেই অ্যাকাউন্ট আছে?",
    createOne: "তৈরি করুন",
    signInInstead: "প্রবেশ করুন",
    backToLogin: "প্রবেশ পাতায় ফিরুন",

    acceptTerms: "আঙনের অবদান-নীতিমালা মানিয়া চলিতে সম্মত আছি।",

    /* Honest state: no authentication backend is wired up yet. */
    backendMissingTitle: "প্রমাণীকরণ সার্ভার এখনও যুক্ত হয় নাই",
    backendMissing:
      "আঙনের অ্যাকাউন্ট ব্যবস্থা এখনও নির্মাণাধীন। এই ফর্মটি সম্পূর্ণ কার্যকর, কিন্তু পিছনে কোনো সার্ভার নাই—তাই এখনই প্রবেশ করা যাইবে না। প্রকৃত ব্যবস্থা যুক্ত হইলে এই পাতাটিই কাজ করিবে।",
    prototypeBadge: "প্রোটোটাইপ",
  },

  authErrors: {
    nameRequired: "নাম লিখুন।",
    emailRequired: "ইমেইল ঠিকানা লিখুন।",
    emailInvalid: "সঠিক ইমেইল ঠিকানা লিখুন।",
    passwordRequired: "পাসওয়ার্ড লিখুন।",
    passwordShort: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হইতে হইবে।",
    confirmMismatch: "দুইটি পাসওয়ার্ড মিলিতেছে না।",
    termsRequired: "শর্তাবলিতে সম্মতি দিন।",
    notConfigured:
      "প্রমাণীকরণ সার্ভার যুক্ত না থাকায় এই অনুরোধটি এখন সম্পন্ন করা যাইতেছে না।",
  },

  account: {
    profile: "পরিচয়",
    settings: "সেটিংস",
    dashboard: "ড্যাশবোর্ড",
    write: "নতুন লেখা",
    saved: "সংরক্ষিত",
    signOut: "প্রস্থান",
    signedOutTitle: "আপনি এখনও প্রবেশ করেন নাই",
    signedOutBody:
      "এই পাতাটি অ্যাকাউন্টধারীদের জন্য। প্রমাণীকরণ ব্যবস্থা যুক্ত হইলে এখানে আপনার নিজের তথ্য দেখা যাইবে।",
    contributorSpace: "অবদানকারীর জায়গা",
    drafts: "খসড়া",
    underReview: "পর্যালোচনায়",
    published: "প্রকাশিত",
    yourWork: "আপনার লেখাগুলি",
    lastEdited: "শেষ পরিবর্তন",
    open: "খুলুন",
    noPublished: "এখনও কোনো লেখা প্রকাশিত হয় নাই।",
    demoNotice:
      "নিচের তথ্যগুলি নমুনা—ইহা কোনো প্রকৃত অ্যাকাউন্টের তথ্য নয় এবং সংরক্ষিত হয় না।",
  },

  errors: {
    notFoundLabel: "পৃষ্ঠাটি পাওয়া যায় নাই",
    notFoundTitle: "এই পথটি খুঁজে পাওয়া যায় নাই",
    notFoundBody:
      "আপনি যে ঠিকানায় আসিয়াছেন, সেখানে এখন কোনো পৃষ্ঠা নাই। হয়তো ঠিকানাটি ভুল, অথবা পৃষ্ঠাটি সরানো হইয়াছে।",
    errorLabel: "কিছু একটা ভুল হইয়াছে",
    errorTitle: "পথে একটু বাধা পড়িয়াছে",
    errorBody:
      "এই পৃষ্ঠাটি এখন লোড করা যাইতেছে না। একটু পরে আবার চেষ্টা করুন, অথবা মূলপাতায় ফিরিয়া যান।",
    retry: "আবার চেষ্টা করুন",
    goHome: "মূলপাতায় ফিরুন",
    viewJournal: "জার্নাল দেখুন",
    reference: "সূত্র",
  },
};

export type Dictionary = typeof bn;

export const en: Dictionary = {
  brand: {
    name: "Angon",
    wordmarkSub1: "Digital",
    wordmarkSub2: "Cultural Archive",
    homeAriaLabel: "Angon — Home",
    skipToContent: "Skip to main content",
  },

  nav: {
    explore: "Explore",
    music: "Music",
    learn: "Learn",
    watch: "Watch",
    tourism: "Tourism",
    heritage: "Heritage",
    journal: "Journal",
    contribution: "Contribute",
    about: "About",
  },

  header: {
    mainNavAriaLabel: "Main navigation",
    searchAriaLabel: "Search",
    searchLabel: "Search",
    searchShortcutHint: "/",
    menuOpenAriaLabel: "Open menu",
    menuCloseAriaLabel: "Close menu",
    mobileNavAriaLabel: "Mobile navigation",
    mobileFooterLine1: "Music · Heritage · Tourism",
    mobileFooterLine2: "Stories · Learning · Research",
    searchOverlayEyebrow: "Search Angon",
    searchCloseAriaLabel: "Close search",
    searchFieldLabel: "Search the archive",
    searchPlaceholder: "What are you looking for?",
    searchEnterHint: "Enter",
    searchDescription:
      "Songs, artists, instruments, stories, travel, heritage, research, or a particular place — search for whatever you'd like to know.",
    suggestedLabel: "Suggested",
    suggestedTerms: ["Dotara", "Baul", "Bhatiyali", "Sylhet", "Folk songs"],
    languageAriaLabel: "Select language",
    accountAriaLabel: "Account",
    signIn: "Sign in",
  },

  footer: {
    brandDescriptionLine1: "A living archive of Bangla songs, stories, memory,",
    brandDescriptionLine2:
      "people, and roads; an ongoing conversation between the past and the present.",
    brandSubtitleLine1: "A digital cultural archive,",
    brandSubtitleLine2: "carrying Bangla beyond its borders.",
    groupExplore: "Explore",
    groupDiscover: "Discover",
    groupAngon: "Angon",
    link: {
      music: "Music",
      learn: "Learning",
      watch: "Watch",
      explore: "Everything",
      tourism: "Tourism",
      heritage: "Heritage",
      journal: "Journal",
      about: "About us",
      contribution: "Contribute",
      contact: "Contact",
      login: "Sign in",
    },
    tagline: "Built with respect for culture and memory",
    country: "Bangladesh",
  },

  common: {
    read: "Read",
    readMore: "Read more",
    viewAll: "View all",
    knowThePlace: "Discover this place",
    knowTheHeritage: "Discover this heritage",
    artistPage: "Artist's page",
    lyrics: "Lyrics",
    learnMore: "Learn more",
    watchNow: "Watch",
    traditional: "Traditional",
    loading: "Loading…",
    back: "Go back",
    home: "Home",
    unknown: "Unknown",
    region: "Region",
    artist: "Artist",
    category: "Category",
    duration: "Duration",
    archiveNote: "Archive note",
    optional: "Optional",
  },

  translation: {
    banglaOnlyLabel: "Bangla original",
    banglaOnlyNote:
      "No reliable English translation of this piece exists yet, so the original Bangla is shown here unchanged.",
  },

  home: {
    heroKicker: "Songs • Stories • Roads of Bengal",
    heroLead:
      "A living courtyard for the culture, memory and journeys of Bengal.",
    heroNote:
      "From songs to stories, from instruments to the lives of the people who play them, from dirt roads to the experience of travel — a digital place to find, learn and keep the visible and invisible heritage of Bengal.",
    heroAbout: "About Angon",
    heroExplore: "Explore Angon",
    heroArchiveLine: "A digital cultural archive",
    heroYear: "1433 Bangabda",
    heroScroll: "Scroll",
    exploreEyebrow: "Explore Angon",
    exploreTitle: "A place where Bengal can be discovered anew.",
    exploreDescription:
      "From songs to stories, instruments to journeys — a living collection of the visible and invisible cultural wealth of Bengal.",
  },

  counts: {
    songs: "songs",
    artists: "artists",
    instruments: "instruments",
    places: "places",
    heritage: "heritage",
    films: "films",
    lessons: "lessons",
    writing: "writing",
  },

  explore: {
    title: "Everything",
    lead: "Everything held in Angon — songs, artists, instruments, places, heritage, films, lessons and writing — on one page.",
    filterLabel: "Filter by section",
    all: "Everything",
    results: "entries",
    empty: "Nothing has been added to this section yet.",
  },

  auth: {
    loginTitle: "Sign in to Angon",
    loginLead: "Return to your writing, collections and drafts.",
    registerTitle: "Join Angon",
    registerLead:
      "Write, collect, and contribute to the cultural archive of Bengal.",
    forgotTitle: "Reset your password",
    forgotLead:
      "Enter your email address. If an account exists, recovery instructions will be sent.",

    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    password: "Password",
    passwordPlaceholder: "At least 8 characters",
    confirmPassword: "Confirm password",

    showPassword: "Show password",
    hidePassword: "Hide password",
    rememberMe: "Remember me on this device",
    forgotPassword: "Forgot password?",

    submitLogin: "Sign in",
    submitRegister: "Create account",
    submitForgot: "Send instructions",
    submitting: "Please wait…",

    noAccount: "No account?",
    hasAccount: "Already have an account?",
    createOne: "Create one",
    signInInstead: "Sign in",
    backToLogin: "Back to sign in",

    acceptTerms: "I agree to follow Angon's contribution guidelines.",

    backendMissingTitle: "No authentication server is connected yet",
    backendMissing:
      "Angon's account system is still being built. This form works fully, but there is no server behind it yet, so signing in isn't possible. When a real backend is connected, this same page will work.",
    prototypeBadge: "Prototype",
  },

  authErrors: {
    nameRequired: "Enter your name.",
    emailRequired: "Enter your email address.",
    emailInvalid: "Enter a valid email address.",
    passwordRequired: "Enter your password.",
    passwordShort: "Password must be at least 8 characters.",
    confirmMismatch: "The two passwords do not match.",
    termsRequired: "Agree to the contribution guidelines to continue.",
    notConfigured:
      "This request can't be completed yet because no authentication server is connected.",
  },

  account: {
    profile: "Profile",
    settings: "Settings",
    dashboard: "Dashboard",
    write: "Write",
    saved: "Saved",
    signOut: "Sign out",
    signedOutTitle: "You are not signed in",
    signedOutBody:
      "This page is for account holders. Once authentication is connected, your own information will appear here.",
    contributorSpace: "Contributor space",
    drafts: "Drafts",
    underReview: "Under review",
    published: "Published",
    yourWork: "Your writing",
    lastEdited: "Last edited",
    open: "Open",
    noPublished: "Nothing has been published yet.",
    demoNotice:
      "The entries below are sample data. They do not belong to a real account and are not saved anywhere.",
  },

  errors: {
    notFoundLabel: "Page not found",
    notFoundTitle: "This path could not be found",
    notFoundBody:
      "There is no page at the address you've arrived at. The address may be wrong, or the page may have been moved.",
    errorLabel: "Something went wrong",
    errorTitle: "The road is blocked for a moment",
    errorBody:
      "This page could not be loaded right now. Try again in a moment, or return to the home page.",
    retry: "Try again",
    goHome: "Return home",
    viewJournal: "Read the journal",
    reference: "Reference",
  },
};
