import type {
  DiscoverFilters,
  FooterColumn,
  IndianCity,
  OnboardingStep,
  ProfileForOption,
  StoryCard,
  VerificationKind,
} from "./types";

export const APP_NAME = "Jodiyaan";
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
  { href: "/#approach", label: "Our Approach" },
  { href: "/#stories", label: "Success Stories" },
  { href: "/#join", label: "Join" },
  { href: "/#about", label: "About" },
] as const;

export const ABOUT_CONTENT = {
  badge: "About",
  title: "Made for families who still believe in introductions",
  description:
    "Jodiyaan is a matrimonial for people who want a serious conversation, not a swipe. You create an account with an email code, share what matters, and chat only after both sides accept an interest.",
} as const;

export const STORIES_SECTION = {
  badge: "Success stories",
  title: "Conversations that became introductions",
  subtitle:
    "Sample stories that show the pace we want: a match, a careful chat, then the families.",
} as const;

export const SUCCESS_STORIES: StoryCard[] = [
  {
    names: "Meera & Kabir",
    place: "Pune",
    quote:
      "We wrote for two weeks before our families met. The slow start made the first visit feel easy.",
  },
  {
    names: "Ananya & Rohan",
    place: "Bengaluru",
    quote:
      "Same city, same values, and a conversation that began with work and ended with Sunday lunch plans.",
  },
  {
    names: "Sana & Imran",
    place: "Hyderabad",
    quote:
      "Our parents sent the interest. We took the chat from there, and both families stayed in the loop.",
  },
];

export const MEMBERSHIP_BANNER = {
  badge: "Early list",
  title: "Tell us you are interested. We will invite you when introductions open.",
  description:
    "An email and a few details are enough. We use them to see who is waiting, which cities, and whether families or individuals are looking.",
  cta: "Join the list",
  href: "/#join",
  points: ["No account yet", "Your city and who it is for", "One email when we open"],
} as const;

export const LAUNCH_JOIN_HREF = "/#join";
export const LAUNCH_CITY_MAX_LENGTH = 60;
export const LAUNCH_EMAIL_MAX_LENGTH = 254;
export const LAUNCH_MESSAGE_MAX_LENGTH = 500;

export const LAUNCH_SPEECH_LANGS = [
  { value: "en-IN", label: "English" },
  { value: "hi-IN", label: "हिंदी" },
] as const;

export const LAUNCH_INTEREST_COPY = {
  headerCta: "Join",
  eyebrow: "Opening soon",
  title: "Join the early list",
  subtitle: "A few details so we can see who is waiting, and where.",
  lookingFor: "I am looking for a",
  bride: "Bride",
  groom: "Groom",
  profileFor: "This profile is for",
  city: "City",
  cityPlaceholder: "Select your city",
  cityOther: "Your city",
  cityOtherPlaceholder: "City you live in",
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
  emailInvalid: "Enter a valid email address.",
  cityRequired: "Choose the city you live in.",
  genericError: "Could not save your interest. Please try again.",
  joinedTitle: "You're on the list",
  joinedBody: "We'll write to this email when introductions open in your city.",
  alreadyTitle: "You're already on the list",
  alreadyBody: "We'll use the details you shared earlier.",
  privacy: "We only use this to see who is interested and to invite you. No account, no spam.",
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
  recent: "Recent signups",
  bride: "Bride",
  groom: "Groom",
  empty: "No one has joined yet.",
  emptyCities: "Cities will show up as people join.",
  forbidden: "Only an admin can see this list.",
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
      { href: "/#stories", label: "Success stories" },
      { href: "/#membership", label: "Membership" },
      { href: "/#about", label: "About" },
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
