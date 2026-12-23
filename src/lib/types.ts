export type Gender = "male" | "female";
export type MaritalStatus =
  | "never_married"
  | "divorced"
  | "widowed"
  | "awaiting_divorce";
export type ManagedBy = "self" | "parent" | "sibling" | "relative" | "friend";
export type InterestStatus = "pending" | "accepted" | "declined" | "withdrawn";
export type InterestDirection = "sent" | "received";
export type VerificationKind = "government_id" | "work_id" | "business";
export type VerificationStatus = "pending" | "verified" | "rejected";
export type ReportReason =
  | "fake_profile"
  | "inappropriate_content"
  | "harassment"
  | "scam"
  | "already_married"
  | "other";

export interface SessionUser {
  id: string;
  email: string;
  role: "user" | "admin";
  hasProfile: boolean;
}

export interface AuthSession {
  accessToken: string;
  user: SessionUser;
}

export type VerificationStrength = "none" | "light" | "solid" | "full";

export type ManglikStatus = "no" | "partial" | "yes";

export interface HoroscopeSummary {
  rashiIndex: number;
  nakshatraIndex: number;
  pada: number;
  manglik: ManglikStatus;
  birthCity: string;
}

export interface GunaKoota {
  key: string;
  score: number;
  max: number;
}

export interface GunaMilan {
  total: number;
  max: number;
  kootas: GunaKoota[];
  yourManglik: ManglikStatus;
  theirManglik: ManglikStatus;
}

export type HoroscopeMatchStatus =
  | "ready"
  | "add_birth_details"
  | "their_birth_details_missing";

export interface HoroscopeMatch {
  status: HoroscopeMatchStatus;
  gunaMilan: GunaMilan | null;
}

export interface VerificationTrust {
  email: boolean;
  linkedin: boolean;
  workEmail: boolean;
  business: boolean;
  identity: boolean;
  strength: VerificationStrength;
}

export interface ProfileCard {
  userId: string;
  fullName: string;
  age: number;
  heightCm: number | null;
  maritalStatus: MaritalStatus;
  religion: string | null;
  community?: string | null;
  motherTongue: string | null;
  city: string;
  state: string | null;
  education: string | null;
  profession: string | null;
  annualIncome?: string | null;
  about?: string | null;
  managedBy?: ManagedBy;
  country?: string | null;
  gender?: Gender;
  partnerAgeMin?: number | null;
  partnerAgeMax?: number | null;
  photoUrl: string | null;
  lastActiveAt: string | null;
  badges?: VerificationKind[];
  trust?: VerificationTrust;
  horoscope?: HoroscopeSummary | null;
}

export interface ProfileRelationship {
  interestId: string;
  status: InterestStatus;
  direction: InterestDirection;
}

export interface ProfileDetail extends ProfileCard {
  gender: Gender;
  community: string | null;
  country: string;
  about: string | null;
  managedBy: ManagedBy;
  partnerAgeMin: number | null;
  partnerAgeMax: number | null;
  relationship: ProfileRelationship | null;
  horoscopeMatch?: HoroscopeMatch | null;
}

export interface OwnProfile extends Omit<ProfileDetail, "relationship" | "horoscopeMatch"> {
  dateOfBirth: string;
  birthTime: string | null;
  birthTimeUnknown: boolean;
  birthCity: string | null;
  isVisible: boolean;
  linkedinUrl: string | null;
  workEmail: string | null;
}

export interface ProfileInput {
  fullName: string;
  gender: Gender;
  dateOfBirth: string;
  heightCm?: number;
  maritalStatus?: MaritalStatus;
  religion?: string;
  community?: string;
  motherTongue?: string;
  city: string;
  state?: string;
  education?: string;
  profession?: string;
  annualIncome?: string;
  about?: string;
  managedBy?: ManagedBy;
  partnerAgeMin?: number;
  partnerAgeMax?: number;
  isVisible?: boolean;
  linkedinUrl?: string;
  birthTime?: string | null;
  birthTimeUnknown?: boolean;
  birthCity?: string | null;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface InterestView {
  id: string;
  status: InterestStatus;
  direction: InterestDirection;
  message: string | null;
  createdAt: string;
  respondedAt: string | null;
  profile: ProfileCard | null;
}

export interface MessageView {
  id: string;
  senderId: string;
  body: string;
  createdAt: string;
  readAt: string | null;
  mine: boolean;
}

export interface MatchSummary {
  id: string;
  matchedAt: string;
  profile: ProfileCard | null;
  lastMessage: Pick<MessageView, "body" | "senderId" | "createdAt"> | null;
  unreadCount: number;
}

export interface BlockedMember {
  userId: string;
  fullName: string;
  photoUrl: string | null;
  blockedAt: string;
}

export interface ProfileFormState {
  fullName: string;
  gender: Gender | "";
  dateOfBirth: string;
  maritalStatus: MaritalStatus;
  managedBy: ManagedBy;
  heightCm: string;
  religion: string;
  community: string;
  motherTongue: string;
  city: string;
  state: string;
  education: string;
  profession: string;
  annualIncome: string;
  about: string;
  partnerAgeMin: string;
  partnerAgeMax: string;
  birthTime: string;
  birthTimeUnknown: boolean;
  birthCity: string;
}

export interface ProfileFormProps {
  profile?: OwnProfile;
  submitLabel: string;
  onSubmit: (input: ProfileInput) => Promise<void>;
}

export interface DiscoverFilters {
  ageMin: string;
  ageMax: string;
  city: string;
  religion: string;
  motherTongue: string;
  community: string;
  education: string;
  profession: string;
  manglik: string;
}

export interface VerificationRecord {
  id: string;
  kind: VerificationKind;
  status: VerificationStatus;
  reviewerNote: string | null;
  submittedAt: string;
  reviewedAt: string | null;
}

export interface VerificationReview extends VerificationRecord {
  userId: string;
  fullName: string;
  documentUrl: string;
}

export interface VerificationBadgesProps {
  trust?: VerificationTrust;
  badges?: VerificationKind[];
  className?: string;
}

export interface WorkEmailCode {
  message: string;
  expiresInSeconds: number;
}

export interface OnboardingStep {
  id: number;
  label: string;
  sublabel: string;
}

export interface QuickSearchFilters {
  lookingFor: "bride" | "groom";
  ageRange: string;
  community: string;
  city: string;
}

export interface JourneyStartPreferences {
  lookingFor: "bride" | "groom";
  profileFor: ManagedBy;
  ageRange: string;
  religion: string;
}

export type LaunchLookingFor = "bride" | "groom";

export type LaunchSignupStatus = "joined" | "already_joined";

export type LaunchSpeechLang = "en-IN" | "hi-IN";

export type LaunchPortalIssue =
  | "fake_profiles"
  | "money_after_trust"
  | "photos_and_numbers"
  | "pay_before_you_talk"
  | "poor_matches"
  | "unsafe_messages";

export type AvatarChoiceIcon =
  | "user"
  | "users"
  | "heart"
  | "user-plus"
  | "plus"
  | "shield-alert"
  | "banknote"
  | "eye-off"
  | "phone"
  | "list-x"
  | "message-warning";

export type AvatarImageFocus = "portrait" | "top" | "upper" | "center";

export interface AvatarChoiceOption {
  value: string;
  label: string;
  imageSrc?: string;
  imageFocus?: AvatarImageFocus;
  initials?: string;
  icon?: AvatarChoiceIcon;
  detail?: string;
}

export interface AvatarChoiceGroupProps {
  label: string;
  hint?: string;
  options: readonly AvatarChoiceOption[];
  selected: readonly string[];
  multiple?: boolean;
  onSelect: (value: string) => void;
  columnsClassName?: string;
  size?: "md" | "lg";
}

export interface PortalIssue {
  value: LaunchPortalIssue;
  label: string;
  shortLabel: string;
  body: string;
  icon: AvatarChoiceIcon;
}

export type AnalyticsParam = string | number | boolean;

export interface AnalyticsParams {
  [key: string]: AnalyticsParam | undefined;
}

export interface LaunchFormProgress {
  sawForm: boolean;
  choseWho: boolean;
  choseCity: boolean;
  notedIssue: boolean;
  startedEmail: boolean;
  startedNote: boolean;
  submitted: boolean;
  joined: boolean;
  abandoned: boolean;
  lookingFor: LaunchLookingFor;
  profileFor: ManagedBy;
  city: string;
  issueCount: number;
  usedSpeech: boolean;
}

export interface LaunchInterestInput {
  email?: string;
  mobile?: string;
  city: string;
  lookingFor: LaunchLookingFor;
  profileFor: ManagedBy;
  message?: string;
  issues?: LaunchPortalIssue[];
}

export interface LaunchInterestResult {
  status: LaunchSignupStatus;
}

export interface LaunchSignup {
  id: string;
  email: string | null;
  mobile?: string | null;
  city: string;
  lookingFor: LaunchLookingFor;
  profileFor: ManagedBy;
  message: string | null;
  issues?: LaunchPortalIssue[];
  createdAt: string;
}

export interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: { transcript: string };
}

export interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

export interface SpeechRecognitionSession {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface LaunchCityCount {
  city: string;
  count: number;
}

export interface LaunchIssueCount {
  issue: LaunchPortalIssue;
  count: number;
}

export interface LaunchInterestSummary {
  total: number;
  lookingFor: Record<LaunchLookingFor, number>;
  profileFor: Record<ManagedBy, number>;
  cities: LaunchCityCount[];
  issues?: LaunchIssueCount[];
  recent: LaunchSignup[];
}

export interface ProfileForOption {
  value: ManagedBy;
  label: string;
}

export type InterestTab = "received" | "sent";

export interface FooterLink {
  href: string;
  label: string;
  external?: boolean;
}

export interface PrivacySection {
  title: string;
  body: string[];
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface InterestSwipeDeckProps {
  interests: InterestView[];
  onAccept: (interest: InterestView) => void;
  onDecline: (interest: InterestView) => void;
}

export interface SwipeCardProps {
  interest: InterestView;
  onAccept: (interest: InterestView) => void;
  onDecline: (interest: InterestView) => void;
}

export interface InterestListProps {
  interests: InterestView[];
  tab: InterestTab;
  busyId: string | null;
  onWithdraw: (interest: InterestView) => void;
}

export interface ChoiceFieldProps {
  label: string;
  hint?: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  otherPlaceholder?: string;
  maxLength?: number;
}

export interface IndianCity {
  city: string;
  state: string;
}

export interface HoroscopeMatchProps {
  religion: string | null;
  horoscope?: HoroscopeSummary | null;
  match?: HoroscopeMatch | null;
  isOwn?: boolean;
}

export interface OrnamentProps {
  className?: string;
}
