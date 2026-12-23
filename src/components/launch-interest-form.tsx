"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Lock, Mic, Square } from "lucide-react";
import {
  ANALYTICS_CITY_NONE,
  ANALYTICS_EVENTS,
  FORM_FIELDS,
  JOIN_ERROR_REASONS,
  SECTION_VIEW_OPTIONS,
  SPEECH_FAIL_REASONS,
  furthestFormStep,
  trackEvent,
} from "@/lib/analytics";
import { api, ApiError } from "@/lib/api";
import {
  LAUNCH_CITY_MAX_LENGTH,
  LAUNCH_CITY_OPTIONS,
  LAUNCH_EMAIL_MAX_LENGTH,
  LAUNCH_INTEREST_COPY,
  LAUNCH_MOBILE_INPUT_MAX_LENGTH,
  LAUNCH_LOOKING_FOR_OPTIONS,
  LAUNCH_MESSAGE_MAX_LENGTH,
  LAUNCH_PROFILE_AVATARS,
  LAUNCH_SPEECH_LANGS,
  OTHER_OPTION,
  PORTAL_ISSUE_AVATARS,
  PRIVACY_HREF,
} from "@/lib/constants";
import {
  isEmailAddress,
  isLaunchMobile,
  launchIssueLabel,
  normalizeLaunchContact,
  toggleChoice,
} from "@/lib/format";
import { createSpeechRecognition, joinSpeech } from "@/lib/speech";
import type {
  LaunchFormProgress,
  LaunchInterestInput,
  LaunchLookingFor,
  LaunchPortalIssue,
  LaunchSignupStatus,
  LaunchSpeechLang,
  ManagedBy,
  SpeechRecognitionSession,
} from "@/lib/types";
import { AvatarChoiceGroup } from "@/components/avatar-choice";
import { Button, Input, Notice, Textarea } from "@/components/ui";

export function LaunchInterestForm() {
  const [lookingFor, setLookingFor] = useState<LaunchLookingFor>("bride");
  const [profileFor, setProfileFor] = useState<ManagedBy>("self");
  const [cityChoice, setCityChoice] = useState("");
  const [otherCity, setOtherCity] = useState("");
  const [issues, setIssues] = useState<LaunchPortalIssue[]>([]);
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [speechLang, setSpeechLang] = useState<LaunchSpeechLang>("en-IN");
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<LaunchSignupStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionSession | null>(null);
  const spokenBaseRef = useRef("");
  const cardRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<LaunchFormProgress>({
    sawForm: false,
    choseWho: false,
    choseCity: false,
    notedIssue: false,
    startedEmail: false,
    startedNote: false,
    submitted: false,
    joined: false,
    abandoned: false,
    lookingFor,
    profileFor,
    city: "",
    issueCount: 0,
    usedSpeech: false,
  });

  useEffect(() => {
    const card = cardRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          progressRef.current.sawForm = true;
        }
      },
      SECTION_VIEW_OPTIONS,
    );
    if (card) observer.observe(card);

    function reportLeave() {
      const progress = progressRef.current;
      if (progress.joined || progress.abandoned) return;
      progress.abandoned = true;
      trackEvent(ANALYTICS_EVENTS.formAbandon, {
        last_step: furthestFormStep(progress),
        chose_who: progress.choseWho,
        chose_city: progress.choseCity,
        started_email: progress.startedEmail,
        started_note: progress.startedNote,
        issue_count: progress.issueCount,
        looking_for: progress.lookingFor,
        profile_for: progress.profileFor,
        city: progress.city || ANALYTICS_CITY_NONE,
        used_speech: progress.usedSpeech,
      });
    }
    window.addEventListener("pagehide", reportLeave);
    return () => {
      observer.disconnect();
      recognitionRef.current?.stop();
      window.removeEventListener("pagehide", reportLeave);
    };
  }, []);

  function trackChoice(field: string, value: string, selected?: boolean) {
    const progress = progressRef.current;
    if (field === FORM_FIELDS.lookingFor) {
      progress.choseWho = true;
      progress.lookingFor = value as LaunchLookingFor;
    } else if (field === FORM_FIELDS.profileFor) {
      progress.choseWho = true;
      progress.profileFor = value as ManagedBy;
    } else if (field === FORM_FIELDS.city) {
      progress.choseCity = true;
      progress.city = value;
    }
    trackEvent(ANALYTICS_EVENTS.formChoice, {
      field,
      value,
      ...(selected === undefined ? {} : { selected }),
    });
  }

  function stopSpeaking() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  }

  function startSpeaking() {
    const recognition = createSpeechRecognition(speechLang);
    if (!recognition) {
      trackEvent(ANALYTICS_EVENTS.speechFailed, {
        reason: SPEECH_FAIL_REASONS.unsupported,
      });
      setError(LAUNCH_INTEREST_COPY.speakUnsupported);
      return;
    }
    spokenBaseRef.current = message.trim();
    recognition.onresult = (event) => {
      let finalText = "";
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const piece = event.results[index][0].transcript;
        if (event.results[index].isFinal) finalText += piece;
        else interim += piece;
      }
      if (finalText) {
        spokenBaseRef.current = joinSpeech(spokenBaseRef.current, finalText);
      }
      const next = joinSpeech(spokenBaseRef.current, interim).slice(
        0,
        LAUNCH_MESSAGE_MAX_LENGTH,
      );
      setMessage(next);
      if (next.trim() && !progressRef.current.startedNote) {
        progressRef.current.startedNote = true;
        trackEvent(ANALYTICS_EVENTS.noteStarted);
      }
    };
    recognition.onerror = (event) => {
      if (event.error === "aborted" || event.error === "no-speech") return;
      trackEvent(ANALYTICS_EVENTS.speechFailed, {
        reason:
          event.error === "not-allowed"
            ? SPEECH_FAIL_REASONS.denied
            : SPEECH_FAIL_REASONS.error,
      });
      setError(
        event.error === "not-allowed"
          ? LAUNCH_INTEREST_COPY.speakDenied
          : LAUNCH_INTEREST_COPY.speakError,
      );
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setError(null);
    setListening(true);
    progressRef.current.usedSpeech = true;
    trackEvent(ANALYTICS_EVENTS.speechStarted, { language: speechLang });
    recognition.start();
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    stopSpeaking();
    const city = (cityChoice === OTHER_OPTION ? otherCity : cityChoice).trim();
    trackEvent(ANALYTICS_EVENTS.joinSubmit, {
      looking_for: lookingFor,
      profile_for: profileFor,
      city: cityChoice === OTHER_OPTION ? OTHER_OPTION : city || ANALYTICS_CITY_NONE,
      issue_count: issues.length,
      has_note: message.trim().length > 0,
      used_speech: progressRef.current.usedSpeech,
    });
    const mobileValue = mobile.trim();
    const emailValue = email.trim();
    if (!mobileValue && !emailValue) {
      trackEvent(ANALYTICS_EVENTS.joinError, {
        reason: JOIN_ERROR_REASONS.missingContact,
      });
      setError(LAUNCH_INTEREST_COPY.contactMissing);
      return;
    }
    if (mobileValue && !isLaunchMobile(mobileValue)) {
      trackEvent(ANALYTICS_EVENTS.joinError, {
        reason: JOIN_ERROR_REASONS.invalidMobile,
      });
      setError(LAUNCH_INTEREST_COPY.mobileInvalid);
      return;
    }
    if (emailValue && !isEmailAddress(emailValue)) {
      trackEvent(ANALYTICS_EVENTS.joinError, {
        reason: JOIN_ERROR_REASONS.invalidEmail,
      });
      setError(LAUNCH_INTEREST_COPY.emailInvalid);
      return;
    }
    if (!city) {
      trackEvent(ANALYTICS_EVENTS.joinError, {
        reason: JOIN_ERROR_REASONS.missingCity,
      });
      setError(LAUNCH_INTEREST_COPY.cityRequired);
      return;
    }

    const spoken = message.trim();
    const input = {
      ...(emailValue ? { email: emailValue.toLowerCase() } : {}),
      ...(mobileValue ? { mobile: normalizeLaunchContact(mobileValue) } : {}),
      city,
      lookingFor,
      profileFor,
      ...(spoken ? { message: spoken } : {}),
      ...(issues.length ? { issues } : {}),
    };
    progressRef.current.submitted = true;
    setBusy(true);
    setError(null);
    try {
      const result = await joinWithIssueFallback(input);
      progressRef.current.joined = true;
      trackEvent(ANALYTICS_EVENTS.joinSuccess, {
        status: result.status,
        looking_for: lookingFor,
        profile_for: profileFor,
        city: cityChoice === OTHER_OPTION ? OTHER_OPTION : city,
        issue_count: issues.length,
        has_note: spoken.length > 0,
        used_speech: progressRef.current.usedSpeech,
      });
      setStatus(result.status);
    } catch (err) {
      trackEvent(ANALYTICS_EVENTS.joinError, {
        reason: JOIN_ERROR_REASONS.request,
        status_code: err instanceof ApiError ? err.status : 0,
      });
      setError(
        err instanceof ApiError ? err.message : LAUNCH_INTEREST_COPY.genericError,
      );
    } finally {
      setBusy(false);
    }
  }

  const joined = status === "joined" || status === "already_joined";

  useEffect(() => {
    if (!joined) return;
    document.getElementById("join")?.scrollIntoView({ block: "start" });
  }, [joined]);

  return (
    <div
      ref={cardRef}
      className="rounded-2xl border border-border/80 bg-card p-5 shadow-xl backdrop-blur-sm sm:p-6"
    >
      {joined ? (
        <div className="py-4 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Check className="size-6" aria-hidden />
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            {status === "joined"
              ? LAUNCH_INTEREST_COPY.joinedTitle
              : LAUNCH_INTEREST_COPY.alreadyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {status === "joined"
              ? LAUNCH_INTEREST_COPY.joinedBody
              : LAUNCH_INTEREST_COPY.alreadyBody}
          </p>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-tertiary">
              {LAUNCH_INTEREST_COPY.eyebrow}
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold text-foreground">
              {LAUNCH_INTEREST_COPY.title}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {LAUNCH_INTEREST_COPY.subtitle}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-4 sm:grid-cols-2 sm:gap-x-6"
            noValidate
          >
            <div className="space-y-4">
            <AvatarChoiceGroup
              label={LAUNCH_INTEREST_COPY.lookingFor}
              options={LAUNCH_LOOKING_FOR_OPTIONS}
              selected={[lookingFor]}
              onSelect={(value) => {
                setLookingFor(value as LaunchLookingFor);
                trackChoice(FORM_FIELDS.lookingFor, value);
              }}
              columnsClassName="grid-cols-2"
            />

            <AvatarChoiceGroup
              label={LAUNCH_INTEREST_COPY.profileFor}
              options={LAUNCH_PROFILE_AVATARS}
              selected={[profileFor]}
              onSelect={(value) => {
                setProfileFor(value as ManagedBy);
                trackChoice(FORM_FIELDS.profileFor, value);
              }}
              columnsClassName="grid-cols-4"
            />

            <AvatarChoiceGroup
              label={LAUNCH_INTEREST_COPY.city}
              options={LAUNCH_CITY_OPTIONS}
              selected={cityChoice ? [cityChoice] : []}
              onSelect={(value) => {
                setCityChoice(value);
                trackChoice(
                  FORM_FIELDS.city,
                  value === OTHER_OPTION ? OTHER_OPTION : value,
                );
              }}
              columnsClassName="grid-cols-4"
            />
            <p className="-mt-2 text-xs text-muted-foreground">
              {LAUNCH_INTEREST_COPY.cityPhotos}
            </p>

            {cityChoice === OTHER_OPTION && (
              <div>
                <label
                  htmlFor="launchOtherCity"
                  className="mb-1.5 block text-xs font-bold text-foreground/80"
                >
                  {LAUNCH_INTEREST_COPY.cityOther}
                </label>
                <Input
                  id="launchOtherCity"
                  maxLength={LAUNCH_CITY_MAX_LENGTH}
                  placeholder={LAUNCH_INTEREST_COPY.cityOtherPlaceholder}
                  value={otherCity}
                  onChange={(event) => setOtherCity(event.target.value)}
                  className="h-11 rounded-xl border-border bg-card px-4"
                  required
                />
              </div>
            )}
            </div>

            <div className="space-y-4">
            <AvatarChoiceGroup
              label={LAUNCH_INTEREST_COPY.issues}
              hint={LAUNCH_INTEREST_COPY.issuesHint}
              options={PORTAL_ISSUE_AVATARS}
              selected={issues}
              multiple
              onSelect={(value) => {
                const issue = value as LaunchPortalIssue;
                const next = toggleChoice(issues, issue);
                setIssues(next);
                progressRef.current.issueCount = next.length;
                progressRef.current.notedIssue = next.length > 0;
                trackChoice(FORM_FIELDS.issue, value, next.includes(issue));
              }}
              columnsClassName="grid-cols-3"
            />

            <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
              <div>
                <label
                  htmlFor="launchMobile"
                  className="mb-1.5 block text-xs font-bold text-foreground/80"
                >
                  {LAUNCH_INTEREST_COPY.mobile}
                </label>
                <Input
                  id="launchMobile"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={LAUNCH_MOBILE_INPUT_MAX_LENGTH}
                  placeholder={LAUNCH_INTEREST_COPY.mobilePlaceholder}
                  value={mobile}
                  onChange={(event) => {
                    const next = event.target.value;
                    setMobile(next);
                    if (next.trim() && !progressRef.current.startedEmail) {
                      progressRef.current.startedEmail = true;
                      trackEvent(ANALYTICS_EVENTS.emailStarted);
                    }
                  }}
                  className="h-11 rounded-xl border-border bg-card px-4"
                />
              </div>
              <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground lg:pb-3">
                {LAUNCH_INTEREST_COPY.contactOr}
              </p>
              <div>
                <label
                  htmlFor="launchEmail"
                  className="mb-1.5 block text-xs font-bold text-foreground/80"
                >
                  {LAUNCH_INTEREST_COPY.email}
                </label>
                <Input
                  id="launchEmail"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  maxLength={LAUNCH_EMAIL_MAX_LENGTH}
                  placeholder={LAUNCH_INTEREST_COPY.emailPlaceholder}
                  value={email}
                  onChange={(event) => {
                    const next = event.target.value;
                    setEmail(next);
                    if (next.trim() && !progressRef.current.startedEmail) {
                      progressRef.current.startedEmail = true;
                      trackEvent(ANALYTICS_EVENTS.emailStarted);
                    }
                  }}
                  className="h-11 rounded-xl border-border bg-card px-4"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="launchMessage"
                  className="block text-xs font-bold text-foreground/80"
                >
                  {LAUNCH_INTEREST_COPY.messageLabel}
                </label>
                <div className="flex rounded-lg bg-secondary/60 p-0.5">
                  {LAUNCH_SPEECH_LANGS.map((lang) => (
                    <button
                      key={lang.value}
                      type="button"
                      disabled={listening}
                      onClick={() => {
                        setSpeechLang(lang.value);
                        trackChoice(FORM_FIELDS.speechLanguage, lang.value);
                      }}
                      className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold disabled:cursor-not-allowed ${
                        speechLang === lang.value
                          ? "bg-card text-primary shadow-xs"
                          : "text-muted-foreground"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
              <Textarea
                id="launchMessage"
                rows={2}
                maxLength={LAUNCH_MESSAGE_MAX_LENGTH}
                placeholder={LAUNCH_INTEREST_COPY.messagePlaceholder}
                value={message}
                onChange={(event) => {
                  const next = event.target.value;
                  setMessage(next);
                  if (next.trim() && !progressRef.current.startedNote) {
                    progressRef.current.startedNote = true;
                    trackEvent(ANALYTICS_EVENTS.noteStarted);
                  }
                }}
                className="rounded-xl border-border bg-card px-4"
              />
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={listening ? stopSpeaking : startSpeaking}
                  className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold ${
                    listening
                      ? "bg-primary text-primary-foreground"
                      : "border border-primary text-primary hover:bg-primary/5"
                  }`}
                >
                  {listening ? <Square className="size-3.5" /> : <Mic className="size-4" />}
                  {listening
                    ? LAUNCH_INTEREST_COPY.stopSpeaking
                    : LAUNCH_INTEREST_COPY.speak}
                </button>
                {listening && (
                  <p className="text-xs font-medium text-primary">
                    {LAUNCH_INTEREST_COPY.listening}
                  </p>
                )}
              </div>
              {!listening && (
                <p className="mt-2 text-xs text-muted-foreground">
                  {LAUNCH_INTEREST_COPY.speakHint}
                </p>
              )}
            </div>

            {error && <Notice tone="error">{error}</Notice>}

            <Button
              type="submit"
              busy={busy}
              className="mt-2 min-h-12 w-full rounded-xl text-base"
            >
              <span>{LAUNCH_INTEREST_COPY.submit}</span>
              {!busy && <ArrowRight className="size-4" />}
            </Button>

            <div className="flex items-center justify-center gap-2 border-t border-border/50 pt-3 text-xs text-muted-foreground">
              <Lock className="size-3.5 shrink-0 text-tertiary" />
              <span className="text-center">
                {LAUNCH_INTEREST_COPY.privacy}{" "}
                <Link
                  href={PRIVACY_HREF}
                  data-track-click={PRIVACY_HREF}
                  className="font-semibold text-primary hover:underline"
                >
                  {LAUNCH_INTEREST_COPY.privacyLink}
                </Link>
              </span>
            </div>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

async function joinWithIssueFallback(input: LaunchInterestInput) {
  try {
    return await api.joinLaunch(input);
  } catch (err) {
    if (!(err instanceof ApiError) || err.status !== 400 || !input.issues?.length) {
      throw err;
    }
    const noted = [input.message, input.issues.map(launchIssueLabel).join(", ")]
      .filter(Boolean)
      .join("\n");
    return api.joinLaunch({
      ...(input.email ? { email: input.email } : {}),
      ...(input.mobile ? { mobile: input.mobile } : {}),
      city: input.city,
      lookingFor: input.lookingFor,
      profileFor: input.profileFor,
      ...(noted ? { message: noted.slice(0, LAUNCH_MESSAGE_MAX_LENGTH) } : {}),
    });
  }
}
