"use client";

import { useEffect, useRef, useState } from "react";
import { api, ApiError } from "@/lib/api";
import {
  PHOTO_MAX_MB,
  VERIFICATION_COPY,
  VERIFICATION_OPTIONS,
  WORK_EMAIL_CODE_LENGTH,
} from "@/lib/constants";
import { isLinkedInUrl, isPersonalEmail, verificationKindForProfession } from "@/lib/format";
import type { VerificationKind, VerificationRecord, VerificationReview } from "@/lib/types";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/components/auth-provider";
import { FloralSpray } from "@/components/ornaments";
import { VerificationBadges } from "@/components/verification-badges";
import { Button, ButtonLink, Input, Notice, PageHeader, PageLoader } from "@/components/ui";

const IDENTITY_KIND = "government_id";
const BUSINESS_KIND = "business";

export function VerificationView() {
  const { user } = useAuth();
  const profile = useApi("verification-profile", api.myProfile);
  const mine = useApi("verifications", api.myVerifications);
  const isAdmin = user?.role === "admin";
  const queue = useApi(isAdmin ? "verification-queue" : null, api.verificationQueue);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [files, setFiles] = useState<Partial<Record<VerificationKind, File>>>({});
  const [linkedin, setLinkedin] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [workCode, setWorkCode] = useState("");
  const [codeSentTo, setCodeSentTo] = useState<string | null>(null);
  const seeded = useRef(false);

  useEffect(() => {
    if (!profile.data || seeded.current) return;
    seeded.current = true;
    setLinkedin(profile.data.linkedinUrl ?? "");
    setWorkEmail(profile.data.workEmail ?? "");
  }, [profile.data]);

  const records = mine.data ?? [];
  const identity = records.find((record) => record.kind === IDENTITY_KIND);
  const identityOption = VERIFICATION_OPTIONS.find((item) => item.kind === IDENTITY_KIND);
  const identityFile = files[IDENTITY_KIND];
  const identityWaiting = identity?.status === "verified" || identity?.status === "pending";
  const isBusiness = verificationKindForProfession(profile.data?.profession) === BUSINESS_KIND;
  const business = records.find((record) => record.kind === BUSINESS_KIND);
  const businessFile = files[BUSINESS_KIND];
  const businessWaiting = business?.status === "verified" || business?.status === "pending";
  const linkedinLinked =
    Boolean(profile.data?.linkedinUrl) && profile.data?.linkedinUrl === linkedin.trim();
  const workConfirmed =
    Boolean(profile.data?.workEmail) &&
    profile.data?.workEmail?.toLowerCase() === workEmail.trim().toLowerCase();

  async function submitDocument(kind: VerificationKind) {
    const file = files[kind];
    if (!file) {
      setError(VERIFICATION_COPY.chooseFile);
      return;
    }
    if (file.size > PHOTO_MAX_MB * 1024 * 1024) {
      setError(`Please choose a photo under ${PHOTO_MAX_MB} MB.`);
      return;
    }
    setBusy(kind);
    setError(null);
    setMessage(null);
    try {
      const saved = await api.submitVerification(kind, file);
      mine.setData((current) => replaceRecord(current, saved));
      setFiles((current) => ({ ...current, [kind]: undefined }));
      profile.reload();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(null);
    }
  }

  async function saveLinkedin() {
    if (!isLinkedInUrl(linkedin)) {
      setError(VERIFICATION_COPY.linkedinInvalid);
      return;
    }
    setBusy("linkedin");
    setError(null);
    setMessage(null);
    try {
      const saved = await api.updateProfile({ linkedinUrl: linkedin.trim() });
      profile.setData(() => saved);
      setMessage(
        linkedin.trim() ? VERIFICATION_COPY.linkedinSaved : VERIFICATION_COPY.linkedinCleared,
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(null);
    }
  }

  async function sendWorkCode() {
    const email = workEmail.trim();
    if (!email) {
      setError(VERIFICATION_COPY.workEmailRequired);
      return;
    }
    if (isPersonalEmail(email)) {
      setError(VERIFICATION_COPY.workEmailPersonal);
      return;
    }
    setBusy("work-request");
    setError(null);
    setMessage(null);
    try {
      await api.requestWorkEmail(email);
      setCodeSentTo(email);
      setMessage(VERIFICATION_COPY.workEmailSent);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(null);
    }
  }

  async function confirmWorkCode() {
    const email = (codeSentTo ?? workEmail).trim();
    if (!email) {
      setError(VERIFICATION_COPY.workEmailRequired);
      return;
    }
    if (isPersonalEmail(email)) {
      setError(VERIFICATION_COPY.workEmailPersonal);
      return;
    }
    if (workCode.trim().length !== WORK_EMAIL_CODE_LENGTH) {
      setError(VERIFICATION_COPY.workCodeRequired);
      return;
    }
    setBusy("work-verify");
    setError(null);
    setMessage(null);
    try {
      const saved = await api.verifyWorkEmail(email, workCode.trim());
      profile.setData(() => saved);
      setWorkEmail(saved.workEmail ?? email);
      setWorkCode("");
      setCodeSentTo(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(null);
    }
  }

  async function review(id: string, status: "verified" | "rejected") {
    setBusy(id);
    setError(null);
    try {
      await api.reviewVerification(id, status);
      queue.setData((current) => (current ?? []).filter((item) => item.id !== id));
      mine.reload();
      profile.reload();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
    } finally {
      setBusy(null);
    }
  }

  if ((mine.loading && !mine.data) || (profile.loading && !profile.data)) {
    return <PageLoader />;
  }

  return (
    <>
      <div className="mx-auto w-full max-w-6xl">
        <PageHeader title={VERIFICATION_COPY.title} subtitle={VERIFICATION_COPY.body} />
        {error && (
          <div className="mb-6">
            <Notice tone="error">{error}</Notice>
          </div>
        )}
        {message && (
          <div className="mb-6">
            <Notice tone="success">{message}</Notice>
          </div>
        )}
        {mine.error && (
          <div className="mb-6">
            <Notice tone="error">{mine.error}</Notice>
          </div>
        )}
        {profile.error && (
          <div className="mb-6">
            <Notice tone="error">{profile.error}</Notice>
          </div>
        )}

        {profile.data?.trust && profile.data.trust.strength !== "none" && (
          <div className="mb-6">
            <VerificationBadges trust={profile.data.trust} />
          </div>
        )}

        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-6">
          <section className="space-y-4">
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                {VERIFICATION_COPY.governmentHeading}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {VERIFICATION_COPY.governmentBody}
              </p>
            </div>

          <article className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm motion-rise sm:p-6">
            <FloralSpray className="pointer-events-none absolute top-2 right-2 size-20 text-primary/10 motion-float" />
            <div className="relative flex items-center justify-between gap-4 pr-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
                {identityOption?.title ?? VERIFICATION_COPY.identityTitle}
              </p>
              <p className="shrink-0 text-sm font-semibold text-foreground">
                {statusLabel(identity)}
              </p>
            </div>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
              {VERIFICATION_COPY.identityDetail}
            </p>
            {identity?.reviewerNote && (
              <p className="relative mt-2 text-sm text-muted-foreground">{identity.reviewerNote}</p>
            )}
            {!identityWaiting && (
              <div className="relative mt-5 space-y-3">
                <label className="flex w-full cursor-pointer flex-col items-center rounded-2xl border border-dashed border-primary/30 bg-secondary/50 px-4 py-6 text-center">
                  <span className="text-sm font-semibold text-foreground">
                    {identityFile?.name ?? VERIFICATION_COPY.choosePhoto}
                  </span>
                  <span className="mt-1 text-xs text-muted-foreground">
                    {VERIFICATION_COPY.fileHint}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      setFiles((current) => ({ ...current, [IDENTITY_KIND]: file }));
                    }}
                  />
                </label>
                <Button
                  type="button"
                  className="w-full"
                  busy={busy === IDENTITY_KIND}
                  onClick={() => void submitDocument(IDENTITY_KIND)}
                >
                  {VERIFICATION_COPY.submit}
                </Button>
              </div>
            )}
          </article>

            <article className="rounded-3xl border border-border bg-card px-5 py-4 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
                  {VERIFICATION_COPY.emailTitle}
                </p>
                <p className="shrink-0 text-sm font-semibold text-foreground">
                  {VERIFICATION_COPY.emailStatus}
                </p>
              </div>
              <p className="mt-2 break-all text-sm font-semibold text-foreground">{user?.email}</p>
              <p className="mt-1 text-sm text-muted-foreground">{VERIFICATION_COPY.emailBody}</p>
            </article>
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                {VERIFICATION_COPY.employmentHeading}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {VERIFICATION_COPY.employmentBody}
              </p>
            </div>

          <article className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm motion-rise sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
                {VERIFICATION_COPY.workEmailTitle}
              </p>
              <p className="shrink-0 text-sm font-semibold text-foreground">
                {workConfirmed ? VERIFICATION_COPY.workEmailStatus : VERIFICATION_COPY.optional}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {VERIFICATION_COPY.workEmailDetail}
            </p>
            <div className="mt-5 space-y-3">
              <Input
                type="email"
                autoComplete="email"
                placeholder={VERIFICATION_COPY.workEmailPlaceholder}
                value={workEmail}
                onChange={(event) => {
                  const next = event.target.value;
                  setWorkEmail(next);
                  if (
                    codeSentTo &&
                    next.trim().toLowerCase() !== codeSentTo.toLowerCase()
                  ) {
                    setCodeSentTo(null);
                    setWorkCode("");
                  }
                }}
              />
              {codeSentTo && (
                <Input
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={WORK_EMAIL_CODE_LENGTH}
                  placeholder={VERIFICATION_COPY.workCodePlaceholder}
                  value={workCode}
                  onChange={(event) => setWorkCode(event.target.value)}
                />
              )}
              <Button
                type="button"
                className="w-full"
                busy={busy === "work-request" || busy === "work-verify"}
                onClick={() => void (codeSentTo ? confirmWorkCode() : sendWorkCode())}
              >
                {codeSentTo ? VERIFICATION_COPY.workEmailConfirm : VERIFICATION_COPY.workEmailSend}
              </Button>
              {codeSentTo && (
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  busy={busy === "work-request"}
                  onClick={() => void sendWorkCode()}
                >
                  {VERIFICATION_COPY.workEmailSend}
                </Button>
              )}
            </div>
          </article>

          {isBusiness && (
            <article className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm motion-rise sm:p-6">
              <FloralSpray className="pointer-events-none absolute top-2 right-2 size-20 text-primary/10 motion-float" />
              <div className="relative flex items-center justify-between gap-4 pr-16">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
                  {VERIFICATION_COPY.businessTitle}
                </p>
                <p className="shrink-0 text-sm font-semibold text-foreground">
                  {statusLabel(business)}
                </p>
              </div>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                {VERIFICATION_COPY.businessDetail}
              </p>
              {business?.reviewerNote && (
                <p className="relative mt-2 text-sm text-muted-foreground">{business.reviewerNote}</p>
              )}
              {!businessWaiting && (
                <div className="relative mt-5 space-y-3">
                  <label className="flex w-full cursor-pointer flex-col items-center rounded-2xl border border-dashed border-primary/30 bg-secondary/50 px-4 py-6 text-center">
                    <span className="text-sm font-semibold text-foreground">
                      {businessFile?.name ?? VERIFICATION_COPY.choosePhoto}
                    </span>
                    <span className="mt-1 text-xs text-muted-foreground">
                      {VERIFICATION_COPY.businessFileHint}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="sr-only"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        setFiles((current) => ({ ...current, [BUSINESS_KIND]: file }));
                      }}
                    />
                  </label>
                  <Button
                    type="button"
                    className="w-full"
                    busy={busy === BUSINESS_KIND}
                    onClick={() => void submitDocument(BUSINESS_KIND)}
                  >
                    {VERIFICATION_COPY.submit}
                  </Button>
                </div>
              )}
            </article>
          )}

          <article className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm motion-rise sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
                {VERIFICATION_COPY.linkedinTitle}
              </p>
              <p className="shrink-0 text-sm font-semibold text-foreground">
                {linkedinLinked ? VERIFICATION_COPY.linkedinStatus : VERIFICATION_COPY.optional}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {VERIFICATION_COPY.linkedinDetail}
            </p>
            <div className="mt-5 space-y-3">
              <Input
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder={VERIFICATION_COPY.linkedinPlaceholder}
                value={linkedin}
                onChange={(event) => setLinkedin(event.target.value)}
              />
              <Button
                type="button"
                className="w-full"
                busy={busy === "linkedin"}
                onClick={() => void saveLinkedin()}
              >
                {VERIFICATION_COPY.linkedinSave}
              </Button>
            </div>
          </article>
          </section>
        </div>

        <div className="mt-8">
          <ButtonLink href="/discover" variant="secondary">
            {VERIFICATION_COPY.skip}
          </ButtonLink>
        </div>
      </div>

      {isAdmin && (
        <section className="mt-12 space-y-4">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            {VERIFICATION_COPY.queueTitle}
          </h2>
          {queue.loading && !queue.data ? (
            <PageLoader />
          ) : queue.error ? (
            <Notice tone="error">{queue.error}</Notice>
          ) : !queue.data?.length ? (
            <p className="text-sm text-muted-foreground">{VERIFICATION_COPY.emptyQueue}</p>
          ) : (
            <ul className="space-y-4">
              {queue.data.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-5 shadow-sm"
                >
                  <p className="font-semibold text-foreground">
                    {item.fullName} · {labelFor(item.kind)}
                  </p>
                  <a
                    href={item.documentUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                  >
                    Open document
                  </a>
                  <div className="mt-4 flex gap-3">
                    <Button
                      type="button"
                      busy={busy === item.id}
                      onClick={() => void review(item.id, "verified")}
                    >
                      {VERIFICATION_COPY.approve}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      busy={busy === item.id}
                      onClick={() => void review(item.id, "rejected")}
                    >
                      {VERIFICATION_COPY.decline}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  );
}

function replaceRecord(
  current: VerificationRecord[] | undefined,
  saved: VerificationRecord,
) {
  const items = current ?? [];
  const index = items.findIndex((item) => item.kind === saved.kind);
  if (index === -1) return [...items, saved];
  return items.map((item) => (item.kind === saved.kind ? saved : item));
}

function statusLabel(record: VerificationRecord | undefined) {
  if (!record) return VERIFICATION_COPY.notStarted;
  if (record.status === "pending") return VERIFICATION_COPY.pending;
  if (record.status === "verified") return VERIFICATION_COPY.verified;
  return VERIFICATION_COPY.rejected;
}

function labelFor(kind: VerificationReview["kind"]) {
  return VERIFICATION_OPTIONS.find((option) => option.kind === kind)?.title ?? kind;
}
