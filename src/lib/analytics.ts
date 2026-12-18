import type { AnalyticsParam, AnalyticsParams, LaunchFormProgress } from "@/lib/types";

export const GOOGLE_TAG_MANAGER_ID = "GTM-PD5FZSRK";
export const GA_MEASUREMENT_ID = "G-4EGQR5VCE7";

export const ANALYTICS_EVENTS = {
  sectionView: "section_view",
  ctaClick: "cta_click",
  formChoice: "form_choice",
  emailStarted: "email_started",
  noteStarted: "note_started",
  speechStarted: "speech_started",
  speechFailed: "speech_failed",
  joinSubmit: "join_submit",
  joinError: "join_error",
  joinSuccess: "join_success",
  formAbandon: "form_abandon",
} as const;

export const PAGE_SECTIONS = {
  hero: "hero",
  join: "join",
  issues: "issues",
  approach: "approach",
  membership: "membership",
  about: "about",
  footer: "footer",
} as const;

export const PAGE_CLICKS = {
  headerJoin: "header_join",
  issuesJoin: "issues_join",
  approachJoin: "approach_join",
  membershipJoin: "membership_join",
} as const;

export const FORM_FIELDS = {
  lookingFor: "looking_for",
  profileFor: "profile_for",
  city: "city",
  issue: "issue",
  speechLanguage: "speech_language",
} as const;

export const JOIN_ERROR_REASONS = {
  invalidEmail: "invalid_email",
  invalidMobile: "invalid_mobile",
  missingContact: "missing_contact",
  missingCity: "missing_city",
  request: "request",
} as const;

export const SPEECH_FAIL_REASONS = {
  unsupported: "unsupported",
  denied: "denied",
  error: "error",
} as const;

export const ANALYTICS_CITY_NONE = "none";
export const SECTION_VIEW_OPTIONS = {
  threshold: 0,
  rootMargin: "0px 0px -10% 0px",
} as const;

export const FORM_STEPS = {
  landed: "landed",
  sawForm: "saw_form",
  choseWho: "chose_who",
  choseCity: "chose_city",
  notedIssue: "noted_issue",
  startedEmail: "started_email",
  startedNote: "started_note",
  submitted: "submitted",
  joined: "joined",
} as const;

type DataLayerWindow = Window & { dataLayer?: unknown[] };

function dataLayer(): unknown[] {
  const win = window as DataLayerWindow;
  win.dataLayer = win.dataLayer || [];
  return win.dataLayer;
}

function sendToGa(name: string, params: Record<string, AnalyticsParam>) {
  const layer = dataLayer();
  // gtag only treats a dataLayer push as a command when it receives an Arguments object.
  function gtag(
    command: string,
    eventName: string,
    params: Record<string, AnalyticsParam>,
  ) {
    if (!command || !eventName || !params.send_to) return;
    // eslint-disable-next-line prefer-rest-params -- Google tag requires the Arguments object
    layer.push(arguments);
  }
  gtag("event", name, { ...params, send_to: GA_MEASUREMENT_ID });
}

export function trackEvent(name: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;
  const clean = Object.fromEntries(
    Object.entries(params).filter((entry) => entry[1] !== undefined),
  ) as Record<string, AnalyticsParam>;
  dataLayer().push({ event: name, ...clean });
  sendToGa(name, clean);
}

export function furthestFormStep(progress: LaunchFormProgress): string {
  if (progress.joined) return FORM_STEPS.joined;
  if (progress.submitted) return FORM_STEPS.submitted;
  if (progress.startedNote) return FORM_STEPS.startedNote;
  if (progress.startedEmail) return FORM_STEPS.startedEmail;
  if (progress.notedIssue) return FORM_STEPS.notedIssue;
  if (progress.choseCity) return FORM_STEPS.choseCity;
  if (progress.choseWho) return FORM_STEPS.choseWho;
  if (progress.sawForm) return FORM_STEPS.sawForm;
  return FORM_STEPS.landed;
}
