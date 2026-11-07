"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ApiError } from "@/lib/api";
import {
  ANNUAL_INCOME_OPTIONS,
  CITY_GROUPS,
  COMMUNITIES_LIST,
  EDIT_PROFILE_TABS,
  EDUCATION_LIST,
  HEIGHTS_CM,
  INDIAN_STATES,
  MOTHER_TONGUES,
  ONBOARDING_STEPS,
  OTHER_OPTION,
  PARTNER_AGE_OPTIONS,
  PROFESSIONS,
  PROFILE_FORM_COPY,
  PROFILE_TEXT_FIELDS,
  RELIGIONS_LIST,
  HINDU_RELIGION,
  HOROSCOPE_COPY,
} from "@/lib/constants";
import {
  formatHeight,
  isListedCity,
  MANAGED_BY_LABELS,
  MARITAL_STATUS_LABELS,
  stateForCity,
  verificationHint,
} from "@/lib/format";
import { isHinduReligion } from "@/lib/horoscope";
import type {
  ManagedBy,
  OwnProfile,
  ProfileFormProps,
  ProfileFormState,
  ProfileInput,
} from "@/lib/types";
import { ChoiceField } from "@/components/choice-field";
import { Button, Field, Input, Notice, Select, Textarea } from "@/components/ui";

function initialState(profile?: OwnProfile): ProfileFormState {
  let savedGender: "male" | "female" = "female";
  let savedManagedBy: ManagedBy = "self";
  let savedReligion = HINDU_RELIGION;
  let savedPartnerAgeMin = "";
  let savedPartnerAgeMax = "";

  if (!profile && typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem("jodiyaan_journey_preferences");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lookingFor === "bride") {
          savedGender = "male";
        } else if (parsed.lookingFor === "groom") {
          savedGender = "female";
        }
        if (parsed.profileFor) {
          savedManagedBy = parsed.profileFor as ManagedBy;
        }
        if (parsed.religion) {
          savedReligion = parsed.religion;
        }
        if (parsed.ageRange) {
          const [min, max] = parsed.ageRange.split("-");
          if (min) savedPartnerAgeMin = min;
          if (max) savedPartnerAgeMax = max;
        }
      }
    } catch {
      // Ignore sessionStorage parsing errors
    }
  }

  return {
    fullName: profile?.fullName ?? "",
    gender: profile?.gender ?? savedGender,
    dateOfBirth: profile?.dateOfBirth ?? "",
    maritalStatus: profile?.maritalStatus ?? "never_married",
    managedBy: profile?.managedBy ?? savedManagedBy,
    heightCm: profile?.heightCm ? String(profile.heightCm) : "",
    religion: profile?.religion ?? savedReligion,
    community: profile?.community ?? "",
    motherTongue: profile?.motherTongue ?? "",
    city: profile?.city ?? "",
    state: profile?.state ?? "",
    education: profile?.education ?? "",
    profession: profile?.profession ?? "",
    annualIncome: profile?.annualIncome ?? "",
    about: profile?.about ?? "",
    partnerAgeMin: profile?.partnerAgeMin
      ? String(profile.partnerAgeMin)
      : savedPartnerAgeMin,
    partnerAgeMax: profile?.partnerAgeMax
      ? String(profile.partnerAgeMax)
      : savedPartnerAgeMax,
    birthTime: profile?.birthTime?.slice(0, 5) ?? "",
    birthTimeUnknown: profile?.birthTimeUnknown ?? false,
    birthCity: profile?.birthCity ?? "",
  };
}

function toInput(state: ProfileFormState, isCreate: boolean): ProfileInput {
  const input: Record<string, unknown> = {
    gender: state.gender,
    dateOfBirth: state.dateOfBirth,
    maritalStatus: state.maritalStatus,
    managedBy: state.managedBy,
  };
  for (const field of PROFILE_TEXT_FIELDS) {
    const value = state[field].trim();
    if (value || !isCreate) input[field] = value;
  }
  for (const field of ["heightCm", "partnerAgeMin", "partnerAgeMax"] as const) {
    if (state[field]) input[field] = Number(state[field]);
  }
  input.birthTimeUnknown = state.birthTimeUnknown;
  input.birthTime = state.birthTimeUnknown ? "" : state.birthTime;
  input.birthCity = state.birthCity;
  return input as unknown as ProfileInput;
}

export function ProfileForm({
  profile,
  submitLabel,
  onSubmit,
}: ProfileFormProps) {
  const isCreate = !profile;
  const [state, setState] = useState<ProfileFormState>(() =>
    initialState(profile),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("about");
  const showSection = (id: string) => isCreate || activeTab === id;

  const set =
    <K extends keyof ProfileFormState>(key: K) =>
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setState((current) => ({
        ...current,
        [key]: event.target.value as ProfileFormState[K],
      }));

  const setValue =
    <K extends keyof ProfileFormState>(key: K) =>
    (value: ProfileFormState[K]) =>
      setState((current) => ({ ...current, [key]: value }));

  function setCity(city: string) {
    const matchedState = stateForCity(city);
    setState((current) => ({
      ...current,
      city,
      ...(matchedState ? { state: matchedState } : {}),
    }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (
      state.partnerAgeMin &&
      state.partnerAgeMax &&
      Number(state.partnerAgeMin) > Number(state.partnerAgeMax)
    ) {
      setError(PROFILE_FORM_COPY.ageOrderError);
      return;
    }
    if (
      isHinduReligion(state.religion) &&
      !state.birthTimeUnknown &&
      state.birthTime &&
      !state.birthCity
    ) {
      setError(HOROSCOPE_COPY.timeNeedsCity);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await onSubmit(toInput(state, isCreate));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : String(err));
      setBusy(false);
    }
  }

  const showCustomCity = Boolean(state.city) && !isListedCity(state.city);
  const citySelectValue = showCustomCity ? OTHER_OPTION : state.city;
  const ageFromOptions = state.partnerAgeMax
    ? PARTNER_AGE_OPTIONS.filter((age) => age <= Number(state.partnerAgeMax))
    : PARTNER_AGE_OPTIONS;
  const ageToOptions = state.partnerAgeMin
    ? PARTNER_AGE_OPTIONS.filter((age) => age >= Number(state.partnerAgeMin))
    : PARTNER_AGE_OPTIONS;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {!isCreate && (
        <div className="flex gap-6 overflow-x-auto border-b border-border text-sm font-semibold">
          {EDIT_PROFILE_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 pb-3 transition-colors ${
                  active
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {showSection("about") && (
      <div className="space-y-4">
        <div className="flex items-center gap-2.5 pb-2 border-b border-border">
          <span className="size-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
            {ONBOARDING_STEPS[0].id}
          </span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
            {ONBOARDING_STEPS[0].label} · {ONBOARDING_STEPS[0].sublabel}
          </h2>
        </div>

        {/* Looking for / Gender choice */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            I am registering a
          </p>
          <div className="grid grid-cols-2 gap-3 max-w-sm">
            <button
              type="button"
              disabled={!isCreate}
              onClick={() => setState((s) => ({ ...s, gender: "female" }))}
              className={`min-h-11 rounded-xl font-semibold transition-all text-sm border ${
                state.gender === "female"
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background text-foreground border-border hover:bg-secondary/40"
              }`}
            >
              Bride (Woman)
            </button>
            <button
              type="button"
              disabled={!isCreate}
              onClick={() => setState((s) => ({ ...s, gender: "male" }))}
              className={`min-h-11 rounded-xl font-semibold transition-all text-sm border ${
                state.gender === "male"
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background text-foreground border-border hover:bg-secondary/40"
              }`}
            >
              Groom (Man)
            </button>
          </div>
        </div>

        {/* Basic Essentials */}
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Full name">
            <Input
              required
              minLength={2}
              maxLength={80}
              placeholder="First and last name"
              value={state.fullName}
              onChange={set("fullName")}
            />
          </Field>

          <Field label="Date of birth">
            <Input
              type="date"
              required
              value={state.dateOfBirth}
              onChange={set("dateOfBirth")}
            />
          </Field>

          <Field label="Marital status">
            <Select value={state.maritalStatus} onChange={set("maritalStatus")}>
              {Object.entries(MARITAL_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Height">
            <Select value={state.heightCm} onChange={set("heightCm")}>
              <option value="">Prefer not to say</option>
              {HEIGHTS_CM.map((cm) => (
                <option key={cm} value={cm}>
                  {formatHeight(cm)} ({cm} cm)
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Profile managed by">
            <Select value={state.managedBy} onChange={set("managedBy")}>
              {Object.entries(MANAGED_BY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Religion">
            <Select value={state.religion} onChange={set("religion")}>
              {RELIGIONS_LIST.map((religion) => (
                <option key={religion} value={religion}>
                  {religion}
                </option>
              ))}
            </Select>
          </Field>

          {isHinduReligion(state.religion) && (
            <div className="md:col-span-2 space-y-4 rounded-xl border border-border bg-secondary/30 p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {HOROSCOPE_COPY.sectionTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {HOROSCOPE_COPY.formHint}
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <Field label={HOROSCOPE_COPY.birthTime}>
                  <Input
                    type="time"
                    value={state.birthTime}
                    disabled={state.birthTimeUnknown}
                    onChange={set("birthTime")}
                  />
                </Field>
                <Field
                  label={HOROSCOPE_COPY.birthCity}
                  hint={HOROSCOPE_COPY.birthCityHint}
                >
                  <Select
                    value={state.birthCity}
                    onChange={(event) =>
                      setState((current) => ({
                        ...current,
                        birthCity: event.target.value,
                      }))
                    }
                  >
                    <option value="">{HOROSCOPE_COPY.birthCityPlaceholder}</option>
                    {CITY_GROUPS.map((group) => (
                      <optgroup key={group.state} label={group.state}>
                        {group.cities.map((city) => (
                          <option key={`${group.state}-${city}`} value={city}>
                            {city}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </Select>
                </Field>
              </div>
              <label className="flex items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  checked={state.birthTimeUnknown}
                  onChange={(event) =>
                    setState((current) => ({
                      ...current,
                      birthTimeUnknown: event.target.checked,
                      birthTime: event.target.checked ? "" : current.birthTime,
                    }))
                  }
                />
                <span>{HOROSCOPE_COPY.birthTimeUnknown}</span>
              </label>
            </div>
          )}
        </div>
      </div>
      )}

      {showSection("family") && (
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2.5 pb-2 border-b border-border">
          <span className="size-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
            {ONBOARDING_STEPS[1].id}
          </span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
            {ONBOARDING_STEPS[1].label} · {ONBOARDING_STEPS[1].sublabel}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <ChoiceField
            label="Community / Caste (Optional)"
            placeholder={PROFILE_FORM_COPY.communityPlaceholder}
            maxLength={60}
            options={COMMUNITIES_LIST}
            value={state.community}
            onChange={setValue("community")}
          />

          <ChoiceField
            label="Mother tongue"
            placeholder={PROFILE_FORM_COPY.motherTonguePlaceholder}
            maxLength={40}
            options={MOTHER_TONGUES}
            value={state.motherTongue}
            onChange={setValue("motherTongue")}
          />

          <Field label="Current city" hint={PROFILE_FORM_COPY.cityHint}>
            <Select
              required={!showCustomCity}
              value={citySelectValue}
              onChange={(event) => setCity(event.target.value)}
            >
              <option value="">{PROFILE_FORM_COPY.cityPlaceholder}</option>
              {CITY_GROUPS.map((group) => (
                <optgroup key={group.state} label={group.state}>
                  {group.cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
            </Select>
            {showCustomCity && (
              <Input
                className="mt-2"
                required
                minLength={2}
                maxLength={60}
                placeholder={PROFILE_FORM_COPY.cityOther}
                value={state.city === OTHER_OPTION ? "" : state.city}
                onChange={(event) =>
                  setCity(event.target.value || OTHER_OPTION)
                }
              />
            )}
          </Field>

          <ChoiceField
            label="State / Region"
            placeholder={PROFILE_FORM_COPY.statePlaceholder}
            maxLength={60}
            options={INDIAN_STATES}
            value={state.state}
            onChange={setValue("state")}
          />
        </div>
      </div>
      )}

      {showSection("education") && (
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2.5 pb-2 border-b border-border">
          <span className="size-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
            {ONBOARDING_STEPS[2].id}
          </span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
            {ONBOARDING_STEPS[2].label} · {ONBOARDING_STEPS[2].sublabel}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <ChoiceField
            label="Highest education"
            placeholder={PROFILE_FORM_COPY.educationPlaceholder}
            maxLength={120}
            options={EDUCATION_LIST}
            value={state.education}
            onChange={setValue("education")}
          />

          <ChoiceField
            label="Profession / Occupation"
            hint={verificationHint(state.profession)}
            placeholder={PROFILE_FORM_COPY.professionPlaceholder}
            maxLength={120}
            options={PROFESSIONS}
            value={state.profession}
            onChange={setValue("profession")}
          />

          <Field label="Annual income" hint="Shown as salary on your profile.">
            <Select value={state.annualIncome} onChange={set("annualIncome")}>
              <option value="">Prefer not to say</option>
              {ANNUAL_INCOME_OPTIONS.map((income) => (
                <option key={income} value={income}>
                  {income}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </div>
      )}

      {showSection("about") && (
      <div className="space-y-4 pt-2">
        {isCreate && (
          <div className="flex items-center gap-2.5 pb-2 border-b border-border">
            <span className="size-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
              {ONBOARDING_STEPS[3].id}
            </span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {ONBOARDING_STEPS[3].label} · {ONBOARDING_STEPS[3].sublabel}
            </h2>
          </div>
        )}

        <Field
          label="About you"
          hint="A few thoughtful lines about your values, lifestyle, and family background."
        >
          <Textarea
            rows={4}
            maxLength={1000}
            placeholder="Share a little about who you are, what brings you joy, and what you seek in a life partner..."
            value={state.about}
            onChange={set("about")}
          />
        </Field>
      </div>
      )}

      {showSection("partner") && (
      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-2.5 pb-2 border-b border-border">
          <span className="size-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
            {ONBOARDING_STEPS[4].id}
          </span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
            {ONBOARDING_STEPS[4].label} · {ONBOARDING_STEPS[4].sublabel}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Partner age from">
            <Select
              value={state.partnerAgeMin}
              onChange={set("partnerAgeMin")}
            >
              <option value="">{PROFILE_FORM_COPY.agePlaceholder}</option>
              {ageFromOptions.map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Partner age to">
            <Select value={state.partnerAgeMax} onChange={set("partnerAgeMax")}>
              <option value="">{PROFILE_FORM_COPY.agePlaceholder}</option>
              {ageToOptions.map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      </div>
      )}

      {error && <Notice tone="error">{error}</Notice>}

      <div className="flex justify-end pt-4">
        <Button
          type="submit"
          busy={busy}
          className="min-h-11 px-8 rounded-lg bg-primary text-primary-foreground font-semibold flex items-center gap-2"
        >
          <span>{submitLabel}</span>
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </form>
  );
}
