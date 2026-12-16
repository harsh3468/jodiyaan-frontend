"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Lock, Mic, Square } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import {
  LAUNCH_CITY_MAX_LENGTH,
  LAUNCH_EMAIL_MAX_LENGTH,
  LAUNCH_INTEREST_COPY,
  LAUNCH_MESSAGE_MAX_LENGTH,
  LAUNCH_SPEECH_LANGS,
  OTHER_OPTION,
  PROFILE_FOR_OPTIONS,
  TOP_INDIAN_CITIES,
} from "@/lib/constants";
import { isEmailAddress } from "@/lib/format";
import { createSpeechRecognition, joinSpeech } from "@/lib/speech";
import type {
  LaunchLookingFor,
  LaunchSignupStatus,
  LaunchSpeechLang,
  ManagedBy,
  SpeechRecognitionSession,
} from "@/lib/types";
import { Button, Input, Notice, Select, Textarea } from "@/components/ui";

export function LaunchInterestForm() {
  const [lookingFor, setLookingFor] = useState<LaunchLookingFor>("bride");
  const [profileFor, setProfileFor] = useState<ManagedBy>("self");
  const [cityChoice, setCityChoice] = useState("");
  const [otherCity, setOtherCity] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [speechLang, setSpeechLang] = useState<LaunchSpeechLang>("en-IN");
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<LaunchSignupStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionSession | null>(null);
  const spokenBaseRef = useRef("");

  useEffect(() => {
    return () => recognitionRef.current?.stop();
  }, []);

  function stopSpeaking() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  }

  function startSpeaking() {
    const recognition = createSpeechRecognition(speechLang);
    if (!recognition) {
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
      const next = joinSpeech(spokenBaseRef.current, interim);
      setMessage(next.slice(0, LAUNCH_MESSAGE_MAX_LENGTH));
    };
    recognition.onerror = (event) => {
      if (event.error === "aborted" || event.error === "no-speech") return;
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
    recognition.start();
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    stopSpeaking();
    const city = (cityChoice === OTHER_OPTION ? otherCity : cityChoice).trim();
    if (!isEmailAddress(email)) {
      setError(LAUNCH_INTEREST_COPY.emailInvalid);
      return;
    }
    if (!city) {
      setError(LAUNCH_INTEREST_COPY.cityRequired);
      return;
    }

    const spoken = message.trim();
    setBusy(true);
    setError(null);
    try {
      const result = await api.joinLaunch({
        email: email.trim(),
        city,
        lookingFor,
        profileFor,
        ...(spoken ? { message: spoken } : {}),
      });
      setStatus(result.status);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : LAUNCH_INTEREST_COPY.genericError,
      );
    } finally {
      setBusy(false);
    }
  }

  const joined = status === "joined" || status === "already_joined";

  return (
    <div className="max-w-2xl rounded-2xl border border-border/80 bg-card p-6 shadow-xl backdrop-blur-sm sm:p-8">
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
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-tertiary">
              {LAUNCH_INTEREST_COPY.eyebrow}
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-bold text-foreground sm:text-3xl">
              {LAUNCH_INTEREST_COPY.title}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {LAUNCH_INTEREST_COPY.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-foreground/80">
                  {LAUNCH_INTEREST_COPY.lookingFor}
                </label>
                <div className="flex h-11 rounded-xl border border-border bg-secondary/60 p-1">
                  <button
                    type="button"
                    onClick={() => setLookingFor("bride")}
                    className={`flex flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold transition-all ${
                      lookingFor === "bride"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {LAUNCH_INTEREST_COPY.bride}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLookingFor("groom")}
                    className={`flex flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold transition-all ${
                      lookingFor === "groom"
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {LAUNCH_INTEREST_COPY.groom}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="launchProfileFor"
                  className="mb-1.5 block text-xs font-bold text-foreground/80"
                >
                  {LAUNCH_INTEREST_COPY.profileFor}
                </label>
                <Select
                  id="launchProfileFor"
                  value={profileFor}
                  onChange={(event) =>
                    setProfileFor(event.target.value as ManagedBy)
                  }
                  className="h-11"
                >
                  {PROFILE_FOR_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="launchCity"
                  className="mb-1.5 block text-xs font-bold text-foreground/80"
                >
                  {LAUNCH_INTEREST_COPY.city}
                </label>
                <Select
                  id="launchCity"
                  value={cityChoice}
                  onChange={(event) => setCityChoice(event.target.value)}
                  className="h-11"
                  required
                >
                  <option value="">{LAUNCH_INTEREST_COPY.cityPlaceholder}</option>
                  {TOP_INDIAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                  <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
                </Select>
              </div>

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
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-11 rounded-xl border-border bg-card px-4"
                  required
                />
              </div>
            </div>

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
                      onClick={() => setSpeechLang(lang.value)}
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
                rows={3}
                maxLength={LAUNCH_MESSAGE_MAX_LENGTH}
                placeholder={LAUNCH_INTEREST_COPY.messagePlaceholder}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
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

            <div className="flex items-center justify-center gap-2 border-t border-border/50 pt-3.5 text-xs text-muted-foreground">
              <Lock className="size-3.5 shrink-0 text-tertiary" />
              <span className="text-center">{LAUNCH_INTEREST_COPY.privacy}</span>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
