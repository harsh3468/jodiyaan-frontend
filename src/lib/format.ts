import {
  BUSINESS_PROFESSIONS,
  IDENTITY_PROFESSIONS,
  INDIAN_CITIES,
  INTERESTS_COPY,
  OTHER_OPTION,
  PROFILE_FACT_LABELS,
  EMPTY_DISCOVER_FILTERS,
  LAUNCH_EMAIL_MAX_LENGTH,
  LAUNCH_INDIA_COUNTRY_CODE,
  LAUNCH_MOBILE_LENGTH,
  LAUNCH_SUMMARY_COPY,
  LAUNCH_TRUNK_PREFIX,
  PORTAL_ISSUES,
  LINKEDIN_PROFILE_PATTERN,
  PERSONAL_EMAIL_DOMAINS,
  VERIFICATION_HINTS,
} from "./constants";
import type {
  DiscoverFilters,
  Gender,
  ManagedBy,
  MaritalStatus,
  OwnProfile,
  LaunchLookingFor,
  ProfileCard,
  ProfileFact,
  ReportReason,
  VerificationKind,
} from "./types";

export function isOffsiteHref(href: string): boolean {
  return (
    href.startsWith("https://") ||
    href.startsWith("http://") ||
    href.startsWith("mailto:")
  );
}

export function contactMailto(email: string): string {
  return `mailto:${email}`;
}

export const MARITAL_STATUS_LABELS: Record<MaritalStatus, string> = {
  never_married: "Never married",
  divorced: "Divorced",
  widowed: "Widowed",
  awaiting_divorce: "Awaiting divorce",
};

export const MANAGED_BY_LABELS: Record<ManagedBy, string> = {
  self: "Myself",
  parent: "Parent",
  sibling: "Sibling",
  relative: "Relative",
  friend: "Friend",
};

export const GENDER_LABELS: Record<Gender, string> = {
  male: "Man",
  female: "Woman",
};

export const REPORT_REASON_LABELS: Record<ReportReason, string> = {
  fake_profile: "Fake profile",
  inappropriate_content: "Inappropriate photos or text",
  harassment: "Harassment",
  scam: "Asking for money or a scam",
  already_married: "Already married",
  other: "Something else",
};

export function verificationKindForProfession(
  profession: string | null | undefined,
): VerificationKind | null {
  const value = profession?.trim() ?? "";
  if (!value) return null;
  if ((BUSINESS_PROFESSIONS as readonly string[]).includes(value)) {
    return "business";
  }
  if ((IDENTITY_PROFESSIONS as readonly string[]).includes(value)) {
    return "government_id";
  }
  return "work_id";
}

export function isLinkedInUrl(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || LINKEDIN_PROFILE_PATTERN.test(trimmed);
}

export function discoverFiltersFromProfile(profile: OwnProfile): DiscoverFilters {
  return {
    ...EMPTY_DISCOVER_FILTERS,
    ageMin: profile.partnerAgeMin != null ? String(profile.partnerAgeMin) : "",
    ageMax: profile.partnerAgeMax != null ? String(profile.partnerAgeMax) : "",
  };
}

export function isPersonalEmail(value: string): boolean {
  const email = value.trim().toLowerCase();
  const at = email.indexOf("@");
  if (at < 1 || at !== email.lastIndexOf("@")) return false;
  const domain = email.slice(at + 1);
  if (!domain || domain.startsWith(".") || domain.endsWith(".")) return false;
  return PERSONAL_EMAIL_DOMAINS.some(
    (blocked) => domain === blocked || domain.endsWith(`.${blocked}`),
  );
}

export function verificationHint(profession: string): string | undefined {
  const kind = verificationKindForProfession(profession);
  return kind ? VERIFICATION_HINTS[kind] : undefined;
}

export function stateForCity(city: string): string | null {
  const match = INDIAN_CITIES.find((item) => item.city === city);
  return match ? match.state : null;
}

export function isListedCity(city: string): boolean {
  return INDIAN_CITIES.some((item) => item.city === city);
}

export function selectChoice(options: readonly string[], value: string): string {
  if (!value || options.includes(value)) return value;
  return OTHER_OPTION;
}

const EMAIL_ADDRESS_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIA_MOBILE_PATTERN = /^[6-9]\d{9}$/;

export function isEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length > 3 &&
    trimmed.length <= LAUNCH_EMAIL_MAX_LENGTH &&
    EMAIL_ADDRESS_PATTERN.test(trimmed)
  );
}

/** Same rule as the API: an email, or an Indian mobile with optional 0 or +91. */
export function normalizeLaunchContact(value: string): string {
  const trimmed = value.trim();
  if (trimmed.includes("@")) return trimmed.toLowerCase();
  const digits = trimmed.replace(/\D/g, "");
  const withCountry = LAUNCH_INDIA_COUNTRY_CODE.length + LAUNCH_MOBILE_LENGTH;
  const withTrunk = LAUNCH_TRUNK_PREFIX.length + LAUNCH_MOBILE_LENGTH;
  const local =
    digits.length === withCountry && digits.startsWith(LAUNCH_INDIA_COUNTRY_CODE)
      ? digits.slice(LAUNCH_INDIA_COUNTRY_CODE.length)
      : digits.length === withTrunk && digits.startsWith(LAUNCH_TRUNK_PREFIX)
        ? digits.slice(LAUNCH_TRUNK_PREFIX.length)
        : digits;
  return INDIA_MOBILE_PATTERN.test(local) ? local : trimmed;
}

export function isLaunchMobile(value: string): boolean {
  return INDIA_MOBILE_PATTERN.test(normalizeLaunchContact(value));
}

export function isLaunchContact(value: string): boolean {
  const contact = normalizeLaunchContact(value);
  if (!contact || contact.length > LAUNCH_EMAIL_MAX_LENGTH) return false;
  if (contact.includes("@")) return isEmailAddress(contact);
  return INDIA_MOBILE_PATTERN.test(contact);
}

export function launchLookingForLabel(value: LaunchLookingFor): string {
  return value === "bride" ? LAUNCH_SUMMARY_COPY.bride : LAUNCH_SUMMARY_COPY.groom;
}

export function launchIssueLabel(value: string): string {
  return PORTAL_ISSUES.find((issue) => issue.value === value)?.shortLabel ?? value;
}

export function toggleChoice<T extends string>(values: readonly T[], value: T): T[] {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

export function formatHeight(cm: number | null): string | null {
  if (!cm) return null;
  const totalInches = Math.round(cm / 2.54);
  return `${Math.floor(totalInches / 12)}′${totalInches % 12}″`;
}

export function formatLastActive(iso: string | null): string | null {
  if (!iso) return null;
  if (typeof window === "undefined") return null;
  const minutes = (Date.now() - new Date(iso).getTime()) / 60_000;
  if (minutes < 15) return "Active now";
  if (minutes < 60 * 24) return "Active today";
  if (minutes < 60 * 24 * 7) return "Active this week";
  return null;
}

export function formatTime(iso: string): string {
  if (typeof window === "undefined") return "";
  const date = new Date(iso);
  const sameDay = date.toDateString() === new Date().toDateString();
  return sameDay
    ? date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    : date.toLocaleDateString([], { day: "numeric", month: "short" });
}

export function formatClock(iso: string): string {
  if (typeof window === "undefined") return "";
  return new Date(iso).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatChatDay(iso: string): string {
  if (typeof window === "undefined") return "";
  const date = new Date(iso);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString([], {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatMatchedPhrase(iso: string): string {
  const label = formatChatDay(iso);
  if (!label) return "";
  if (label === "Today" || label === "Yesterday") return label.toLowerCase();
  return `on ${label}`;
}

export function formatMatchNotice(iso: string, safetyNote: string): string {
  const phrase = formatMatchedPhrase(iso);
  const lead = phrase ? `You matched ${phrase}.` : "You matched.";
  return `${lead} ${safetyNote}`;
}

export function formatChatEmpty(firstName: string): string {
  return `Say hello to ${firstName}. A short note is enough to begin.`;
}

export function formatInterestQueue(total: number): string {
  return total === 1
    ? INTERESTS_COPY.queueOne
    : `${total} ${INTERESTS_COPY.queueMany}`;
}

export function isNewChatDay(previousIso: string | undefined, iso: string): boolean {
  if (!previousIso) return true;
  return new Date(previousIso).toDateString() !== new Date(iso).toDateString();
}

function profileFact(
  label: string,
  value: string | null | undefined,
): ProfileFact | null {
  if (!value) return null;
  return { label, value };
}

export function profileSnapshotFacts(profile: ProfileCard): ProfileFact[] {
  const lookingFor =
    profile.partnerAgeMin || profile.partnerAgeMax
      ? `${profile.partnerAgeMin ?? "—"}–${profile.partnerAgeMax ?? "—"} years`
      : null;
  const rows = [
    profileFact(PROFILE_FACT_LABELS.profession, profile.profession),
    profileFact(PROFILE_FACT_LABELS.salary, profile.annualIncome),
    profileFact(PROFILE_FACT_LABELS.education, profile.education),
    profileFact(PROFILE_FACT_LABELS.caste, profile.community),
    profileFact(PROFILE_FACT_LABELS.religion, profile.religion),
    profileFact(PROFILE_FACT_LABELS.motherTongue, profile.motherTongue),
    profileFact(
      PROFILE_FACT_LABELS.maritalStatus,
      MARITAL_STATUS_LABELS[profile.maritalStatus],
    ),
    profileFact(PROFILE_FACT_LABELS.height, formatHeight(profile.heightCm)),
    profileFact(
      PROFILE_FACT_LABELS.livesIn,
      compact(profile.city, profile.state, profile.country),
    ),
    profileFact(
      PROFILE_FACT_LABELS.gender,
      profile.gender ? GENDER_LABELS[profile.gender] : null,
    ),
    profileFact(
      PROFILE_FACT_LABELS.managedBy,
      profile.managedBy ? MANAGED_BY_LABELS[profile.managedBy] : null,
    ),
    profileFact(PROFILE_FACT_LABELS.lookingFor, lookingFor),
  ];
  return rows.filter((row): row is ProfileFact => row !== null);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function compact(...parts: (string | null | undefined)[]): string {
  return parts.filter(Boolean).join(" · ");
}
