import type { Metadata } from "next";
import Link from "next/link";
import {
  CONTACT_EMAIL,
  PRIVACY_COPY,
  PRIVACY_HREF,
  PRIVACY_SECTIONS,
} from "@/lib/constants";
import { contactMailto } from "@/lib/format";
import { SiteFooter } from "@/components/site-footer";
import { Wordmark } from "@/components/ui";

export const metadata: Metadata = {
  title: PRIVACY_COPY.title,
  description: PRIVACY_COPY.intro,
  alternates: { canonical: PRIVACY_HREF },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FDF8F3] text-foreground">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#EAD6C6]/60 bg-[#FFFBF6]/95 px-6 py-4.5 backdrop-blur-md lg:px-16">
        <Link href="/" aria-label="Jodiyaan">
          <Wordmark size="md" />
        </Link>
        <Link href="/" className="text-sm font-semibold text-primary hover:underline">
          {PRIVACY_COPY.back}
        </Link>
      </header>

      <main className="flex-1 px-6 py-16 lg:px-16 lg:py-24">
        <article className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-tertiary">
            {PRIVACY_COPY.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-primary sm:text-4xl">
            {PRIVACY_COPY.title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">{PRIVACY_COPY.updated}</p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {PRIVACY_COPY.intro}
          </p>

          <div className="mt-10 space-y-8">
            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="font-heading text-xl font-bold text-foreground">
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            {CONTACT_EMAIL ? (
              <section>
                <h2 className="font-heading text-xl font-bold text-foreground">Contact</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {PRIVACY_COPY.contactLead}{" "}
                  <a
                    href={contactMailto(CONTACT_EMAIL)}
                    className="font-semibold text-primary hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </section>
            ) : null}
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
