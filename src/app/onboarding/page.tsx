import type { Metadata } from "next";
import Link from "next/link";
import { AuthGuard } from "@/components/auth-guard";
import { Wordmark } from "@/components/ui";
import { ONBOARDING_COPY, PRIVATE_ROBOTS } from "@/lib/constants";
import { OnboardingForm } from "./onboarding-form";

export const metadata: Metadata = {
  title: ONBOARDING_COPY.eyebrow,
  robots: PRIVATE_ROBOTS,
};

export default function OnboardingPage() {
  return (
    <AuthGuard requireProfile={false}>
      <div className="flex min-h-screen w-full flex-col bg-background">
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card/95 px-6 py-4 backdrop-blur-md lg:px-12">
          <Link href="/" aria-label="Jodiyaan home">
            <Wordmark size="md" />
          </Link>
          <Link href="/" className="text-sm font-semibold text-primary hover:underline">
            {ONBOARDING_COPY.back}
          </Link>
        </header>

        <main className="flex-1 p-6 lg:p-12">
          <div className="mx-auto max-w-md">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-tertiary">
                {ONBOARDING_COPY.eyebrow}
              </p>
              <h1 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-4xl">
                {ONBOARDING_COPY.title}
              </h1>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground sm:text-base">
                {ONBOARDING_COPY.body}
              </p>
            </div>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm lg:p-8">
              <OnboardingForm />
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
