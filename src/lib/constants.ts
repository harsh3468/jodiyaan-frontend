import type {
  AvatarChoiceOption,
  DiscoverFilters,
  FooterColumn,
  IndianCity,
  OnboardingStep,
  PortalIssue,
  PrivacySection,
  ProfileForOption,
  VerificationKind,
} from "./types";

export const APP_NAME = "Jodiyaan";
export const SITE_URL = "https://jodiyaan.in";
export const SITE_SEO = {
  title: "Jodiyaan — Indian matrimonial for meaningful introductions",
  description:
    "Jodiyaan is an Indian matrimonial for families and individuals who want a serious introduction. Join the early list and get an invite when your city opens.",
  locale: "en_IN",
  ogImagePath: "/images/hero-couple.jpg",
  ogImageAlt: "Indian wedding couple smiling together in traditional attire",
  ogImageWidth: 1264,
  ogImageHeight: 848,
  iconPath: "/app-icon.jpg",
} as const;
export const PRIVATE_PATHS = [
  "/login",
  "/onboarding",
  "/discover",
  "/interests",
  "/matches",
  "/me",
  "/profiles",
  "/verification",
  "/launch",
] as const;
export const PRIVATE_ROBOTS = { index: false, follow: false } as const;
export const TAGLINE = "Find your life partner";
export const SUBTAGLINE =
  "A modern platform rooted in Indian values, culture and family — made for meaningful introductions.";

export const HERO_CONTENT = {
  badge: "Indian Matrimonial",
  titlePrefix: "Find your ",
  titleHighlight: "Life Partner",
  subtitle:
    "A modern platform rooted in Indian values, culture and family — made for meaningful introductions.",
  heroImage: "/images/hero-couple.jpg",
  verifiedBadgeText: "10,000+ Verified Matches",
  searchButtonText: "Find matches",
} as const;

export const JOURNEY_HERO_CONTENT = {
  eyebrow: "Begin Your Journey",
  title: "Let's find your life partner",
  subtitle:
    "Tell us who you're looking for to begin your personalized introduction.",
  submitButtonText: "Begin Your Journey",
  exploreButtonText: "Or browse verified profiles first",
  trustNote: "100% Verified Profiles · Strict Privacy · Respectful Introductions",
} as const;

export const PROFILE_FOR_OPTIONS: ProfileForOption[] = [
  { value: "self", label: "Myself" },
  { value: "parent", label: "My Son / Daughter" },
  { value: "sibling", label: "My Brother / Sister" },
  { value: "relative", label: "A Relative / Friend" },
];

export const APPROACH_CONTENT = {
  badge: "Our Approach",
  title: "Tradition, with a Modern Touch",
  description:
    "We combine India's rich cultural heritage with modern technology to help you find a meaningful and lasting relationship. Built for individuals and families who value respect, trust, and shared values.",
  ctaText: "Join the list",
  ctaHref: "/#join",
  imageSrc: "/images/heritage-palace.jpg",
  imageAlt: "Carved Indian heritage palace mandap with floral marigold decorations",
} as const;

export const LANDING_NAV_ITEMS = [
  { href: "/#issues", label: "The problem" },
  { href: "/#approach", label: "Our Approach" },
  { href: "/#join", label: "Join" },
  { href: "/#about", label: "About" },
] as const;

export const ABOUT_CONTENT = {
  badge: "About",
  title: "Made for families who still believe in introductions",
  description:
    "Jodiyaan is a matrimonial for people who want a serious conversation, not a swipe. You create an account with an email code, share what matters, and chat only after both sides accept an interest.",
} as const;

export const MEMBERSHIP_BANNER = {
  badge: "Early list",
  title: "Tell us you are interested. We will invite you when introductions open.",
  description:
    "A mobile number or email, and a few details, are enough. We use them to see who is waiting, which cities, and whether families or individuals are looking.",
  cta: "Join the list",
  href: "/#join",
  points: ["No account yet", "Your city and who it is for", "One message when we open"],
} as const;

export const LAUNCH_JOIN_HREF = "/#join";
export const LAUNCH_CITY_MAX_LENGTH = 60;
export const LAUNCH_EMAIL_MAX_LENGTH = 254;
export const LAUNCH_MOBILE_INPUT_MAX_LENGTH = 16;
export const LAUNCH_MOBILE_LENGTH = 10;
export const LAUNCH_INDIA_COUNTRY_CODE = "91";
export const LAUNCH_TRUNK_PREFIX = "0";
export const LAUNCH_MESSAGE_MAX_LENGTH = 500;

export const LAUNCH_SPEECH_LANGS = [
  { value: "en-IN", label: "English" },
  { value: "hi-IN", label: "हिंदी" },
] as const;

export const LAUNCH_LOOKING_FOR_OPTIONS: AvatarChoiceOption[] = [
  {
    value: "bride",
    label: "Bride",
    imageSrc: "/images/profiles/ishita.jpg",
    imageFocus: "portrait",
  },
  {
    value: "groom",
    label: "Groom",
    imageSrc: "/images/profiles/aarav.jpg",
    imageFocus: "portrait",
  },
];

export const LAUNCH_PROFILE_AVATARS: AvatarChoiceOption[] = [
  { value: "self", label: "Myself", icon: "user" },
  { value: "parent", label: "Son / Daughter", icon: "users" },
  { value: "sibling", label: "Brother / Sister", icon: "heart" },
  { value: "relative", label: "A relative", icon: "user-plus" },
];

export const LAUNCH_CITY_OPTIONS: AvatarChoiceOption[] = [
  {
    value: "Bengaluru",
    label: "Bengaluru",
    imageSrc: "/images/cities/bengaluru.jpg",
    imageFocus: "upper",
    detail: "Vidhana Soudha",
  },
  {
    value: "Mumbai",
    label: "Mumbai",
    imageSrc: "/images/cities/mumbai.jpg",
    detail: "Gateway of India",
  },
  {
    value: "Delhi NCR",
    label: "Delhi NCR",
    imageSrc: "/images/cities/delhi.jpg",
    imageFocus: "upper",
    detail: "India Gate",
  },
  {
    value: "Pune",
    label: "Pune",
    imageSrc: "/images/cities/pune.jpg",
    detail: "Shaniwar Wada",
  },
  {
    value: "Hyderabad",
    label: "Hyderabad",
    imageSrc: "/images/cities/hyderabad.jpg",
    detail: "Charminar",
  },
  {
    value: "Chennai",
    label: "Chennai",
    imageSrc: "/images/cities/chennai.jpg",
    imageFocus: "upper",
    detail: "Kapaleeshwarar Temple",
  },
  {
    value: "Kolkata",
    label: "Kolkata",
    imageSrc: "/images/cities/kolkata.jpg",
    imageFocus: "upper",
    detail: "Victoria Memorial",
  },
  {
    value: "Ahmedabad",
    label: "Ahmedabad",
    imageSrc: "/images/cities/ahmedabad.jpg",
    detail: "Sidi Saiyyed window",
  },
  {
    value: "Jaipur",
    label: "Jaipur",
    imageSrc: "/images/cities/jaipur.jpg",
    detail: "Hawa Mahal",
  },
  {
    value: "Chandigarh",
    label: "Chandigarh",
    imageSrc: "/images/cities/chandigarh.jpg",
    imageFocus: "top",
    detail: "Open Hand",
  },
  { value: "Other", label: "Other city", icon: "plus" },
];

export const PORTAL_ISSUES_SECTION = {
  badge: "What people run into",
  title: "The same problems, on the portals people already use",
  description:
    "News reports and public reviews from 2024 and 2025 describe the same experience on the large Indian matrimonial sites. A plan is paid. The profile is not the person. Then the chat asks for money, or it never becomes a conversation.",
  source:
    "Drawn from news reports and public reviews of large Indian matrimonial sites in 2024 and 2025. The sites are not named here.",
  cta: "Tell us which ones you have faced",
  ctaHref: "/#join",
} as const;

export const PORTAL_ISSUES: PortalIssue[] = [
  {
    value: "fake_profiles",
    label: "Profiles that are not the person",
    shortLabel: "Not the real person",
    icon: "shield-alert",
    body: "Paid plans that promise verified profiles have still turned out to be someone else. In 2024 a married woman’s photo was used on a profile she had not created. In 2025 police described a repeat fraudster who used a paid groom profile.",
  },
  {
    value: "money_after_trust",
    label: "A money ask after trust",
    shortLabel: "Asked for money",
    icon: "banknote",
    body: "Once a chat feels serious, people report being asked for a ticket, a loan, or silence under threat. Hyderabad police described a 2025 case in which a doctor lost nearly ₹11 lakh to a groom who was not who the profile claimed.",
  },
  {
    value: "photos_and_numbers",
    label: "Photos and numbers get copied",
    shortLabel: "Photos and numbers",
    icon: "eye-off",
    body: "People say a photo, phone number, or biodata shared for one match is saved, forwarded, or used to reach them from somewhere else. A phone check has not stopped that.",
  },
  {
    value: "pay_before_you_talk",
    label: "Pay before a real conversation",
    shortLabel: "Pay to talk",
    icon: "phone",
    body: "Contact often sits behind a fee. Public reviews describe sales calls that keep pushing a costlier plan, and paid memberships that still lead to profiles which do not reply.",
  },
  {
    value: "poor_matches",
    label: "Lists that ignore what you asked",
    shortLabel: "Poor matches",
    icon: "list-x",
    body: "Reviewers describe matches that skip the city, community, or other filters they set, and profiles that look active but never respond.",
  },
  {
    value: "unsafe_messages",
    label: "Messages that are not about marriage",
    shortLabel: "Unsafe messages",
    icon: "message-warning",
    body: "People looking for marriage report spam, pressure to meet, and rude replies after they say no. The big sites still get used like a dating app.",
  },
];

export const PORTAL_ISSUE_AVATARS: AvatarChoiceOption[] = PORTAL_ISSUES.map(
  (issue) => ({
    value: issue.value,
    label: issue.shortLabel,
    icon: issue.icon,
  }),
);

export const LAUNCH_INTEREST_COPY = {
  headerCta: "Join",
  eyebrow: "Opening soon",
  title: "Join the early list",
  subtitle: "A few details so we can see who is waiting, and where.",
  lookingFor: "I am looking for a",
  bride: "Bride",
  groom: "Groom",
  profileFor: "This profile is for",
  city: "City you live in",
  cityPlaceholder: "Select your city",
  cityOther: "Your city",
  cityOtherPlaceholder: "City you live in",
  cityPhotos: "Landmark photos from Wikimedia Commons.",
  issues: "Which of these have you faced?",
  issuesHint: "Optional. Pick every one that matches what you have seen on other portals.",
  mobile: "Mobile",
  mobilePlaceholder: "10-digit mobile",
  contactOr: "or",
  email: "Email",
  emailPlaceholder: "you@email.com",
  messageLabel: "In your words",
  messagePlaceholder: "Tell us what you are looking for, or tap speak.",
  speak: "Speak your interest",
  stopSpeaking: "Stop",
  listening: "Listening… your words will show below.",
  speakHint: "Optional. Speak in English or Hindi, then edit the text if you want.",
  speakUnsupported: "Speaking isn’t available in this browser. You can type instead.",
  speakDenied: "Allow the microphone to speak your interest.",
  speakError: "We couldn’t hear that. Try again, or type it.",
  submit: "Join the list",
  contactMissing: "Enter a mobile number, an email, or both.",
  mobileInvalid: "Enter a 10-digit mobile number.",
  emailInvalid: "Enter a valid email address.",
  cityRequired: "Choose the city you live in.",
  genericError: "Could not save your interest. Please try again.",
  joinedTitle: "You're on the list",
  joinedBody:
    "We'll reach you on the mobile or email you shared when introductions open in your city.",
  alreadyTitle: "You're already on the list",
  alreadyBody: "We'll use the details you shared earlier.",
  privacy: "We only use this to see who is interested and to invite you. No account, no spam.",
  privacyLink: "Privacy policy",
} as const;

export const LAUNCH_SUMMARY_COPY = {
  href: "/launch",
  profileLink: "Launch interest",
  title: "Launch interest",
  subtitle: "People who asked to be invited.",
  total: "On the list",
  lookingFor: "Looking for",
  profileFor: "Registering for",
  cities: "Cities",
  issues: "What they ran into",
  emptyIssues: "Issues will show up as people tell us.",
  recent: "Recent signups",
  bride: "Bride",
  groom: "Groom",
  empty: "No one has joined yet.",
  emptyCities: "Cities will show up as people join.",
  forbidden: "Only an admin can see this list.",
} as const;

export const PRIVACY_HREF = "/privacy";

export const CONTACT_EMAIL = "";

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/jodiyaan.in/",
  whatsapp: "",
} as const;

export const FOOTER_NOTE =
  "Jodiyaan · Modern Indian matrimonial · Sachi jodiyaan, sache log.";

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Start",
    links: [
      { href: "/#join", label: "Join the list" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/#issues", label: "The problem" },
      { href: "/#membership", label: "Early list" },
      { href: "/#about", label: "About" },
    ],
  },
  {
    title: "Trust",
    links: [
      { href: PRIVACY_HREF, label: "Privacy policy" },
      ...(CONTACT_EMAIL
        ? [{ href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL, external: true }]
        : []),
      ...(SOCIAL_LINKS.instagram
        ? [{ href: SOCIAL_LINKS.instagram, label: "Instagram", external: true }]
        : []),
      ...(SOCIAL_LINKS.whatsapp
        ? [{ href: SOCIAL_LINKS.whatsapp, label: "WhatsApp", external: true }]
        : []),
    ],
  },
];

export const PRIVACY_COPY = {
  eyebrow: "Privacy",
  title: "How Jodiyaan uses the details you share",
  updated: "Last updated 23 December 2026",
  intro:
    "This page explains what we collect on jodiyaan.in, why we collect it, and how you can ask us to change or delete it. The early list asks for a mobile number or an email, so this sits next to the form.",
  contactLead: "Questions about this policy, or a request to see or delete your waitlist details:",
  back: "Back to home",
} as const;

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    title: "Who we are",
    body: [
      "Jodiyaan is an Indian matrimonial for families and individuals who want a serious introduction. The public site is an early list. Introductions are not open yet.",
    ],
  },
  {
    title: "What the early list collects",
    body: [
      "If you join the list, we ask who you are looking for, who the profile is for, and the city you live in. We also ask for a mobile number, an email, or both, so we can invite you when your city opens.",
      "You may also tell us which problems you have seen on other portals, and write a short note. Those two fields are optional. If you use Speak, the browser turns your voice into text on your device. We receive the text you submit, not a recording.",
    ],
  },
  {
    title: "Why we use it",
    body: [
      "We use waitlist details to see who is waiting, which cities people live in, and whether families or individuals are looking. We use the mobile number or email to invite you when introductions open.",
      "We do not sell this list. We do not create an account from the early-list form. We do not send marketing from other companies.",
    ],
  },
  {
    title: "Analytics on this site",
    body: [
      "The site uses Google Tag Manager and Google Analytics to see which sections people read, where the form is dropped, and whether a join succeeded. Those tools may set cookies or similar identifiers in the browser.",
      "Analytics events can include the city you chose, who the profile is for, and whether you used speech. They are used to improve the page, not to show your waitlist details to other visitors.",
    ],
  },
  {
    title: "Where the details are kept",
    body: [
      "Waitlist submissions are stored by the Jodiyaan service so we can count interest and send an invite later. Hosting and email providers that run the site may process the same details only to keep that service working.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep early-list details until introductions have opened and the invite has been sent, or until you ask us to delete them, whichever comes first. If you later create an account, the account privacy rules will apply to that profile.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask what waitlist details we hold, ask us to correct them, or ask us to delete them. We may need the same mobile number or email you used on the form, so we can find the right entry.",
    ],
  },
];

export const CHAT_SAFETY_NOTE =
  "For your safety, never send money or share bank, OTP, or identity details in chat.";

export const CHAT_COMPOSER_HINT = "Enter to send. Shift+Enter for a new line.";

export const CHAT_STATUS = {
  seen: "Seen",
  sent: "Sent",
} as const;

export const CHAT_STARTERS = [
  "Namaste! Glad we matched.",
  "What does a relaxed Sunday look like for you?",
  "What matters most to you in a partner?",
] as const;

export const APP_NAV_ITEMS = [
  { href: "/discover", label: "Find Matches", icon: "search" },
  { href: "/interests", label: "Interests", icon: "heart" },
  { href: "/matches", label: "Messages", icon: "message-circle" },
  { href: "/me", label: "Profile", icon: "user" },
] as const;

export const TRUST_PILLARS = [
  {
    title: "Verified profiles",
    body: "A trust badge chosen from the work you do.",
    icon: "shield-check",
  },
  {
    title: "Family friendly",
    body: "Share with confidence.",
    icon: "heart-handshake",
  },
  {
    title: "Better matching",
    body: "Preferences that matter.",
    icon: "sparkles",
  },
  {
    title: "Privacy first",
    body: "You stay in control.",
    icon: "lock",
  },
] as const;

export const QUICK_SEARCH_AGE_OPTIONS = [
  { label: "21 – 25", min: 21, max: 25 },
  { label: "24 – 30", min: 24, max: 30 },
  { label: "28 – 35", min: 28, max: 35 },
  { label: "32 – 42", min: 32, max: 42 },
] as const;

export const TOP_INDIAN_CITIES = [
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Chandigarh",
] as const;

export const RELIGIONS_LIST = [
  "Hindu",
  "Muslim",
  "Sikh",
  "Christian",
  "Jain",
  "Buddhist",
  "Parsi",
  "Jewish",
  "No religion",
  "Other",
] as const;

export const COMMUNITIES_LIST = [
  "Agarwal",
  "Arora",
  "Baniya",
  "Bohra",
  "Brahmin",
  "Catholic",
  "Ezhava",
  "Gounder",
  "Gupta",
  "Iyengar",
  "Iyer",
  "Jat",
  "Jat Sikh",
  "Kayastha",
  "Khatri",
  "Kshatriya",
  "Lingayat",
  "Maratha",
  "Memon",
  "Nair",
  "Patel",
  "Protestant",
  "Rajput",
  "Reddy",
  "Scheduled Caste",
  "Scheduled Tribe",
  "Shia",
  "Sindhi",
  "Sunni",
  "Vaishya",
  "Vokkaliga",
  "Yadav",
  "Other",
] as const;

export const MOTHER_TONGUES = [
  "Assamese",
  "Bengali",
  "Bodo",
  "Dogri",
  "English",
  "Gujarati",
  "Hindi",
  "Kannada",
  "Kashmiri",
  "Konkani",
  "Maithili",
  "Malayalam",
  "Manipuri",
  "Marathi",
  "Nepali",
  "Odia",
  "Punjabi",
  "Sanskrit",
  "Santali",
  "Sindhi",
  "Tamil",
  "Telugu",
  "Urdu",
  "Other",
] as const;

export const PROFESSIONS = [
  "Architect",
  "Banking / Finance",
  "Business / Self-employed",
  "Chartered Accountant",
  "Civil services",
  "Consultant",
  "Data scientist",
  "Defense / Armed forces",
  "Designer",
  "Doctor",
  "Engineer",
  "Government employee",
  "Homemaker",
  "Lawyer",
  "Marketing",
  "Not working",
  "Nurse",
  "Pharmacist",
  "Professor",
  "Software / IT",
  "Student",
  "Teacher",
  "Other",
] as const;

export const INDIAN_CITIES: IndianCity[] = [
  { city: "Guntur", state: "Andhra Pradesh" },
  { city: "Tirupati", state: "Andhra Pradesh" },
  { city: "Vijayawada", state: "Andhra Pradesh" },
  { city: "Visakhapatnam", state: "Andhra Pradesh" },
  { city: "Itanagar", state: "Arunachal Pradesh" },
  { city: "Guwahati", state: "Assam" },
  { city: "Gaya", state: "Bihar" },
  { city: "Patna", state: "Bihar" },
  { city: "Raipur", state: "Chhattisgarh" },
  { city: "Panaji", state: "Goa" },
  { city: "Ahmedabad", state: "Gujarat" },
  { city: "Rajkot", state: "Gujarat" },
  { city: "Surat", state: "Gujarat" },
  { city: "Vadodara", state: "Gujarat" },
  { city: "Faridabad", state: "Haryana" },
  { city: "Gurugram", state: "Haryana" },
  { city: "Shimla", state: "Himachal Pradesh" },
  { city: "Jamshedpur", state: "Jharkhand" },
  { city: "Ranchi", state: "Jharkhand" },
  { city: "Bengaluru", state: "Karnataka" },
  { city: "Hubballi", state: "Karnataka" },
  { city: "Mangaluru", state: "Karnataka" },
  { city: "Mysuru", state: "Karnataka" },
  { city: "Kochi", state: "Kerala" },
  { city: "Kozhikode", state: "Kerala" },
  { city: "Thiruvananthapuram", state: "Kerala" },
  { city: "Bhopal", state: "Madhya Pradesh" },
  { city: "Gwalior", state: "Madhya Pradesh" },
  { city: "Indore", state: "Madhya Pradesh" },
  { city: "Jabalpur", state: "Madhya Pradesh" },
  { city: "Mumbai", state: "Maharashtra" },
  { city: "Nagpur", state: "Maharashtra" },
  { city: "Nashik", state: "Maharashtra" },
  { city: "Pune", state: "Maharashtra" },
  { city: "Thane", state: "Maharashtra" },
  { city: "Imphal", state: "Manipur" },
  { city: "Shillong", state: "Meghalaya" },
  { city: "Aizawl", state: "Mizoram" },
  { city: "Kohima", state: "Nagaland" },
  { city: "Bhubaneswar", state: "Odisha" },
  { city: "Cuttack", state: "Odisha" },
  { city: "Amritsar", state: "Punjab" },
  { city: "Ludhiana", state: "Punjab" },
  { city: "Jaipur", state: "Rajasthan" },
  { city: "Jodhpur", state: "Rajasthan" },
  { city: "Kota", state: "Rajasthan" },
  { city: "Udaipur", state: "Rajasthan" },
  { city: "Gangtok", state: "Sikkim" },
  { city: "Chennai", state: "Tamil Nadu" },
  { city: "Coimbatore", state: "Tamil Nadu" },
  { city: "Madurai", state: "Tamil Nadu" },
  { city: "Hyderabad", state: "Telangana" },
  { city: "Warangal", state: "Telangana" },
  { city: "Agartala", state: "Tripura" },
  { city: "Agra", state: "Uttar Pradesh" },
  { city: "Ghaziabad", state: "Uttar Pradesh" },
  { city: "Kanpur", state: "Uttar Pradesh" },
  { city: "Lucknow", state: "Uttar Pradesh" },
  { city: "Noida", state: "Uttar Pradesh" },
  { city: "Prayagraj", state: "Uttar Pradesh" },
  { city: "Varanasi", state: "Uttar Pradesh" },
  { city: "Dehradun", state: "Uttarakhand" },
  { city: "Kolkata", state: "West Bengal" },
  { city: "Siliguri", state: "West Bengal" },
  { city: "Port Blair", state: "Andaman and Nicobar Islands" },
  { city: "Chandigarh", state: "Chandigarh" },
  { city: "Daman", state: "Dadra and Nagar Haveli and Daman and Diu" },
  { city: "Delhi NCR", state: "Delhi" },
  { city: "New Delhi", state: "Delhi" },
  { city: "Jammu", state: "Jammu and Kashmir" },
  { city: "Srinagar", state: "Jammu and Kashmir" },
  { city: "Kavaratti", state: "Lakshadweep" },
  { city: "Leh", state: "Ladakh" },
  { city: "Puducherry", state: "Puducherry" },
];

export const INDIAN_STATES = [
  ...new Set(INDIAN_CITIES.map((item) => item.state)),
].sort((a, b) => a.localeCompare(b));

export const CITY_GROUPS = INDIAN_STATES.map((state) => ({
  state,
  cities: INDIAN_CITIES.filter((item) => item.state === state)
    .map((item) => item.city)
    .sort((a, b) => a.localeCompare(b)),
}));

export const EDUCATION_LIST = [
  "B.Tech / B.E.",
  "MBA / PGDM",
  "M.Tech / M.E.",
  "MBBS / MD",
  "CA / CS",
  "B.Com / M.Com",
  "B.Sc / M.Sc",
  "BBA / BBM",
  "Law / LLB / LLM",
  "Ph.D / Doctorate",
  "Other",
] as const;

export const PROFILE_TABS = [
  { id: "about", label: "About" },
  { id: "family", label: "Family" },
  { id: "education", label: "Education & career" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "partner", label: "Partner preferences" },
] as const;

export const EDIT_PROFILE_TABS = PROFILE_TABS.filter((tab) => tab.id !== "lifestyle");

export const MATCH_FILTER_TABS = [
  { id: "all", label: "All matches" },
  { id: "new", label: "New members" },
  { id: "near", label: "Near you" },
] as const;

export const HEIGHTS_CM = Array.from({ length: 31 }, (_, i) =>
  Math.round((54 + i) * 2.54),
);

export const PARTNER_AGE_MIN = 18;
export const PARTNER_AGE_MAX = 80;
export const PARTNER_AGE_OPTIONS = Array.from(
  { length: PARTNER_AGE_MAX - PARTNER_AGE_MIN + 1 },
  (_, index) => PARTNER_AGE_MIN + index,
);

export const OTHER_OPTION = "Other";

export const HINDU_RELIGION = "Hindu";

export const PROFILE_EDIT_HREF = "/me/edit";

export const RASHI_NAMES = [
  "Mesha",
  "Vrishabha",
  "Mithuna",
  "Karka",
  "Simha",
  "Kanya",
  "Tula",
  "Vrishchika",
  "Dhanu",
  "Makara",
  "Kumbha",
  "Meena",
] as const;

export const NAKSHATRA_NAMES = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Mula",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati",
] as const;

export const MANGLIK_LABELS = {
  no: "Non-manglik",
  partial: "Anshik manglik",
  yes: "Manglik",
} as const;

export const MANGLIK_FILTER_OPTIONS = [
  { value: "no", label: MANGLIK_LABELS.no },
  { value: "partial", label: MANGLIK_LABELS.partial },
  { value: "yes", label: MANGLIK_LABELS.yes },
] as const;

export const KOOTA_LABELS: Record<string, string> = {
  varna: "Varna",
  vashya: "Vashya",
  tara: "Tara",
  yoni: "Yoni",
  grahaMaitri: "Graha Maitri",
  gana: "Gana",
  bhakoot: "Bhakoot",
  nadi: "Nadi",
};

export const HOROSCOPE_COPY = {
  sectionTitle: "Horoscope",
  formHint:
    "Used for guna milan. The score stays hidden until both profiles have a birth time and a listed birth city.",
  birthTime: "Birth time",
  birthTimeUnknown: "Birth time is unknown",
  birthCity: "Birth city",
  birthCityPlaceholder: "Select birth city",
  birthCityHint: "Choose the listed city closest to the birth place.",
  rashi: "Rashi",
  nakshatra: "Nakshatra",
  manglik: "Manglik",
  bornIn: "Born in",
  pada: "Pada",
  gunaTitle: "Guna milan",
  addYours: "Add your birth time and birth city to see the guna milan with this profile.",
  addYoursLink: "Edit profile",
  missingTheirs:
    "Guna milan will appear when this profile adds a birth time and birth city.",
  ownMissing:
    "Add a birth time and birth city to show your rashi, nakshatra, and manglik status.",
  disclaimer:
    "Traditional North Indian Ashtakoot out of 36, for family reference. It does not include dosha cancellations or a prediction.",
  bothManglik:
    "Both profiles have Mangal dosha, which many families treat as a match.",
  manglikDiffer: "One profile has Mangal dosha and the other does not.",
  timeNeedsCity: "Add a birth city along with the birth time.",
  missingPhrase: "birth time and birth place",
  filterLabel: "Manglik",
  filterAny: "Any",
} as const;

export const PROFILE_FORM_COPY = {
  select: "Select",
  otherPlaceholder: "Type if it is not listed",
  cityPlaceholder: "Select city",
  cityOther: "Type your city",
  cityHint: "Choosing a listed city fills in the state.",
  statePlaceholder: "Select state",
  communityPlaceholder: "Select community",
  motherTonguePlaceholder: "Select mother tongue",
  educationPlaceholder: "Select education",
  professionPlaceholder: "Select profession",
  agePlaceholder: "Select age",
  ageOrderError: "Partner age from should not be higher than partner age to.",
} as const;

export const ANNUAL_INCOME_OPTIONS = [
  "Under ₹5 LPA",
  "₹5–10 LPA",
  "₹10–15 LPA",
  "₹15–20 LPA",
  "₹20–30 LPA",
  "₹30–50 LPA",
  "₹50–75 LPA",
  "₹75 LPA and above",
] as const;

export const PROFILE_TEXT_FIELDS = [
  "fullName",
  "religion",
  "community",
  "motherTongue",
  "city",
  "state",
  "education",
  "profession",
  "annualIncome",
  "about",
] as const;

export const DISCOVER_FILTER_COPY = {
  ageMin: "Min",
  ageMax: "Max",
  ageRangeFallbackMin: "22",
  ageRangeFallbackMax: "32",
} as const;

export const EMPTY_DISCOVER_FILTERS: DiscoverFilters = {
  ageMin: "",
  ageMax: "",
  city: "",
  religion: "",
  motherTongue: "",
  community: "",
  education: "",
  profession: "",
  manglik: "",
};

export const DISCOVER_PAGE_SIZE = 12;

export const PHOTO_MAX_MB = 5;

export const PROFILE_FACT_LABELS = {
  profession: "Profession",
  salary: "Salary",
  education: "Education",
  caste: "Caste",
  religion: "Religion",
  motherTongue: "Mother tongue",
  maritalStatus: "Marital status",
  height: "Height",
  livesIn: "Lives in",
  gender: "Gender",
  managedBy: "Profile for",
  lookingFor: "Looking for",
} as const;

export const SWIPE_ACCEPT_PX = 110;

export const INTERESTS_COPY = {
  title: "Interests",
  subtitle: "People who want to begin a conversation with you.",
  received: "Received",
  sent: "Sent",
  emptyReceivedTitle: "No new interests yet",
  emptyReceivedBody:
    "When someone likes your profile, their card will appear here.",
  emptySentTitle: "You haven’t sent any",
  emptySentLink: "Find someone on Discover",
  swipeHint: "Swipe the photo right to accept, left to pass.",
  accept: "Accept",
  pass: "Pass",
  caughtUp: "You’ve seen every new interest.",
  theyWrote: "They wrote",
  about: "About",
  fullProfile: "Full profile",
  accepted: "Accepted",
  sendMessage: "Send message",
  viewProfile: "View profile",
  withdraw: "Withdraw",
  queueOne: "1 new interest",
  queueMany: "new interests",
} as const;

export const SENT_STATUS_CONFIG = {
  pending: { label: "Awaiting reply", tone: "bg-secondary text-primary font-semibold" },
  accepted: { label: "Matched", tone: "bg-emerald-50 text-emerald-800 font-semibold" },
  declined: { label: "Not available", tone: "bg-secondary/60 text-muted-foreground" },
  withdrawn: { label: "Withdrawn", tone: "bg-secondary/60 text-muted-foreground" },
} as const;

export const POLL_VISIBLE_MS = 4_000;
export const POLL_HIDDEN_MS = 15_000;

export const ONBOARDING_COPY = {
  eyebrow: "Create your profile",
  title: "A few details to get started",
  body: "Name, date of birth, and city. You can add the rest later.",
  registering: "I am registering a",
  bride: "Bride",
  groom: "Groom",
  name: "Full name",
  namePlaceholder: "First and last name",
  dob: "Date of birth",
  city: "Current city",
  cityPlaceholder: "City you live in",
  submit: "Create profile",
  back: "Back",
} as const;

export const BUSINESS_PROFESSIONS = ["Business / Self-employed"] as const;

export const IDENTITY_PROFESSIONS = [
  "Student",
  "Homemaker",
  "Not working",
  "Other",
] as const;

export const LINKEDIN_PROFILE_PATTERN =
  /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[\w%-]+\/?$/i;

export const WORK_EMAIL_CODE_LENGTH = 6;

export const PERSONAL_EMAIL_DOMAINS = [
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.in",
  "yahoo.in",
  "yahoo.co.uk",
  "ymail.com",
  "rocketmail.com",
  "hotmail.com",
  "hotmail.co.in",
  "outlook.com",
  "outlook.in",
  "live.com",
  "live.in",
  "msn.com",
  "rediffmail.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "gmx.com",
  "gmx.net",
  "mail.com",
  "yandex.com",
  "yandex.ru",
  "zohomail.com",
  "hey.com",
  "fastmail.com",
  "tutanota.com",
  "tuta.com",
] as const;

export const VERIFIED_CHECKS = [
  { key: "identity", label: "Government ID", quiet: false },
  { key: "workEmail", label: "Work email", quiet: false },
  { key: "business", label: "Business registration", quiet: false },
  { key: "linkedin", label: "LinkedIn", quiet: true },
] as const;

export const VERIFICATION_OPTIONS = [
  {
    kind: "government_id",
    title: "Government ID",
    badge: "Gov ID",
    detail: "A reviewed passport, voter ID, or driving licence.",
  },
  {
    kind: "work_id",
    title: "Work card",
    badge: "Work",
    detail: "An employee card, service card, or professional licence.",
  },
  {
    kind: "business",
    title: "Business registration",
    badge: "Business registration",
    detail: "GST, Udyam, shop registration, or incorporation.",
  },
] as const;

export const VERIFICATION_HINTS: Record<VerificationKind, string> = {
  government_id:
    "You can add a government ID, a LinkedIn profile, or a work email later. Each one is optional.",
  work_id:
    "You can link a LinkedIn profile or confirm a work email for this occupation. Both are optional.",
  business:
    "You can add a GST, Udyam, shop registration, or incorporation certificate later. It is optional.",
};

export const VERIFICATION_COPY = {
  title: "Make your profile stronger",
  body: "Every step is optional. Other members see the name of each one you finish. The email you sign in with is not shown.",
  governmentHeading: "Government verification",
  governmentBody: "A reviewed ID is shown as Government ID.",
  employmentHeading: "Employment verification",
  employmentBody:
    "A work email or business registration is shown by that name. A LinkedIn link is shown as LinkedIn.",
  emailTitle: "Sign-in email",
  emailBody: "This only lets you into your account. It is not shown on your profile.",
  emailStatus: "Signed in",
  identityTitle: "Government ID",
  identityDetail:
    "Optional. A reviewed passport, voter ID, or driving licence is shown as Government ID. DigiLocker is not connected yet, so a photo is a review, not a DigiLocker check.",
  businessTitle: "Business registration",
  businessDetail:
    "Optional when you run a business. A reviewed GST, Udyam, shop registration, or incorporation certificate is shown as Business registration. A visiting card does not count.",
  businessFileHint:
    "A clear photo of a GST, Udyam, shop registration, or incorporation certificate. JPG, PNG, or WebP.",
  linkedinTitle: "LinkedIn",
  linkedinDetail:
    "Optional. A profile link is shown as LinkedIn. It is not the same as a code sent to a work inbox.",
  linkedinPlaceholder: "https://www.linkedin.com/in/your-name",
  linkedinSave: "Save LinkedIn",
  linkedinSaved: "LinkedIn saved.",
  linkedinCleared: "LinkedIn removed.",
  linkedinInvalid:
    "Enter a LinkedIn profile link, like https://www.linkedin.com/in/your-name.",
  linkedinStatus: "Linked",
  workEmailTitle: "Work email",
  workEmailStatus: "Confirmed",
  workEmailDetail:
    "Optional. A code to your company inbox is shown as Work email. Use the address your company gave you, not a personal inbox like Gmail. It does not replace the email you use to sign in.",
  workEmailPersonal:
    "Use a company email. Personal inboxes such as Gmail, Yahoo, and Outlook are not a work email.",
  workEmailPlaceholder: "you@company.com",
  workEmailSend: "Send code",
  workEmailConfirm: "Confirm code",
  workEmailSent: "We sent a code to that inbox.",
  workEmailRequired: "Enter the work email first.",
  workCodeRequired: "Enter the code from that inbox.",
  workCodePlaceholder: "6-digit code",
  optional: "Optional",
  notStarted: "Not started",
  chooseFile: "Choose a photo of the document first.",
  choosePhoto: "Choose a photo",
  skip: "Continue to matches",
  submit: "Send for a look",
  pending: "We're looking at it",
  verified: "On your profile",
  rejected: "We couldn't use that photo. You can send a clearer one.",
  fileHint: "A clear photo of a passport, voter ID, or driving licence. JPG, PNG, or WebP.",
  emptyQueue: "No documents are waiting.",
  queueTitle: "Waiting for review",
  approve: "Confirm",
  decline: "Decline",
  profileLink: "Verification",
  inviteEyebrow: "Stand out",
  inviteTitle: "Make your profile stronger",
  inviteBody:
    "Members see each thing you finish: a government ID, a work email, a business registration, or a LinkedIn link.",
  inviteCta: "Go for verification",
} as const;

export const ONBOARDING_STEPS: OnboardingStep[] = [
  { id: 1, label: "Basic Info", sublabel: "Essentials" },
  { id: 2, label: "Personal", sublabel: "Background" },
  { id: 3, label: "Education", sublabel: "Career" },
  { id: 4, label: "Family", sublabel: "Traditions" },
  { id: 5, label: "Preferences", sublabel: "Partner" },
];
