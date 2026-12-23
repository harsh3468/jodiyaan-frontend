import Link from "next/link";
import { PAGE_SECTIONS } from "@/lib/analytics";
import { CONTACT_EMAIL, FOOTER_COLUMNS, FOOTER_NOTE } from "@/lib/constants";
import { contactMailto, isOffsiteHref } from "@/lib/format";
import { Wordmark } from "./ui";

export function SiteFooter() {
  return (
    <footer
      data-track-section={PAGE_SECTIONS.footer}
      className="border-t border-border/60 bg-card px-6 py-12 lg:px-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Wordmark size="sm" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {FOOTER_NOTE}
          </p>
          {CONTACT_EMAIL && (
            <a
              href={contactMailto(CONTACT_EMAIL)}
              data-track-click={CONTACT_EMAIL}
              className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          )}
        </div>
        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary">
              {column.title}
            </p>
            <ul className="mt-4 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  {link.external || isOffsiteHref(link.href) ? (
                    <a
                      href={link.href}
                      data-track-click={link.href}
                      className="text-sm text-foreground/80 hover:text-primary"
                      {...(link.href.startsWith("mailto:")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      data-track-click={link.href}
                      className="text-sm text-foreground/80 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
