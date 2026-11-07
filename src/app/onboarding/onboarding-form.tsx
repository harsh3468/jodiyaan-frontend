"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { Button, Field, Input, Notice } from "@/components/ui";
import { api, ApiError } from "@/lib/api";
import { ONBOARDING_COPY } from "@/lib/constants";
import type { Gender } from "@/lib/types";

export function OnboardingForm() {
  const { user, refresh } = useAuth();
  const router = useRouter();
  const justCreated = useRef(false);
  const [gender, setGender] = useState<Gender>("female");
  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [city, setCity] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.hasProfile && !justCreated.current) {
      router.replace("/discover");
    }
  }, [user, router]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api.createProfile({ fullName, gender, dateOfBirth, city });
      justCreated.current = true;
      await refresh();
      router.replace("/verification");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {ONBOARDING_COPY.registering}
        </p>
        <div className="grid max-w-sm grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setGender("female")}
            className={`min-h-11 rounded-xl border text-sm font-semibold ${
              gender === "female"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground"
            }`}
          >
            {ONBOARDING_COPY.bride}
          </button>
          <button
            type="button"
            onClick={() => setGender("male")}
            className={`min-h-11 rounded-xl border text-sm font-semibold ${
              gender === "male"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground"
            }`}
          >
            {ONBOARDING_COPY.groom}
          </button>
        </div>
      </div>

      <Field label={ONBOARDING_COPY.name}>
        <Input
          required
          minLength={2}
          maxLength={80}
          placeholder={ONBOARDING_COPY.namePlaceholder}
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
        />
      </Field>
      <Field label={ONBOARDING_COPY.dob}>
        <Input
          required
          type="date"
          value={dateOfBirth}
          onChange={(event) => setDateOfBirth(event.target.value)}
        />
      </Field>
      <Field label={ONBOARDING_COPY.city}>
        <Input
          required
          minLength={2}
          maxLength={60}
          placeholder={ONBOARDING_COPY.cityPlaceholder}
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
      </Field>

      {error && <Notice tone="error">{error}</Notice>}

      <Button type="submit" busy={busy} className="w-full">
        {ONBOARDING_COPY.submit}
      </Button>
    </form>
  );
}
