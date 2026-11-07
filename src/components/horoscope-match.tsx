import Link from "next/link";
import {
  HOROSCOPE_COPY,
  MANGLIK_LABELS,
  PROFILE_EDIT_HREF,
} from "@/lib/constants";
import {
  formatGunaScore,
  formatNakshatra,
  isHinduReligion,
  kootaLabel,
  manglikMatchNote,
  rashiName,
} from "@/lib/horoscope";
import type { HoroscopeMatchProps } from "@/lib/types";

export function HoroscopeMatch({
  religion,
  horoscope,
  match,
  isOwn = false,
}: HoroscopeMatchProps) {
  if (!isHinduReligion(religion)) return null;
  if (!horoscope && !match && !isOwn) return null;

  const rashi = horoscope ? rashiName(horoscope.rashiIndex) : null;
  const nakshatra = horoscope ? formatNakshatra(horoscope) : null;
  const manglik = horoscope ? MANGLIK_LABELS[horoscope.manglik] : null;
  const guna = match?.status === "ready" ? match.gunaMilan : null;
  const note = guna ? manglikMatchNote(guna) : null;

  return (
    <section className="rounded-2xl border border-border bg-card p-4 shadow-sm space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-tertiary">
          {HOROSCOPE_COPY.sectionTitle}
        </p>
        {rashi && nakshatra && manglik && horoscope ? (
          <dl className="mt-2 space-y-1.5 text-sm">
            {(
              [
                [HOROSCOPE_COPY.rashi, rashi],
                [HOROSCOPE_COPY.nakshatra, nakshatra],
                [HOROSCOPE_COPY.manglik, manglik],
                [HOROSCOPE_COPY.bornIn, horoscope.birthCity],
              ] as const
            ).map(([label, value]) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4"
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right font-semibold text-foreground">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          isOwn && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {HOROSCOPE_COPY.ownMissing}
            </p>
          )
        )}
      </div>

      {guna && (
        <div className="space-y-3 border-t border-border pt-3">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-heading text-lg font-bold text-foreground">
              {HOROSCOPE_COPY.gunaTitle}
            </h2>
            <p className="font-heading text-2xl font-bold text-primary">
              {formatGunaScore(guna.total)}
              <span className="text-base font-semibold text-muted-foreground">
                {" "}
                / {formatGunaScore(guna.max)}
              </span>
            </p>
          </div>
          <ul className="space-y-2.5">
            {guna.kootas.map((koota) => {
              const segments = Math.max(1, koota.max * 2);
              const filled = Math.min(
                segments,
                Math.max(0, Math.round(koota.score * 2)),
              );
              return (
                <li key={koota.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">
                      {kootaLabel(koota.key)}
                    </span>
                    <span className="text-muted-foreground">
                      {formatGunaScore(koota.score)} / {formatGunaScore(koota.max)}
                    </span>
                  </div>
                  <div className="flex gap-0.5" aria-hidden>
                    {Array.from({ length: segments }, (_, index) => (
                      <span
                        key={index}
                        className={`h-1.5 flex-1 rounded-full ${
                          index < filled ? "bg-primary" : "bg-secondary"
                        }`}
                      />
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
          {note && (
            <p className="text-sm leading-relaxed text-foreground">{note}</p>
          )}
        </div>
      )}

      {match?.status === "add_birth_details" && (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {HOROSCOPE_COPY.addYours}{" "}
          <Link href={PROFILE_EDIT_HREF} className="font-semibold text-primary underline">
            {HOROSCOPE_COPY.addYoursLink}
          </Link>
        </p>
      )}

      {match?.status === "their_birth_details_missing" && (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {HOROSCOPE_COPY.missingTheirs}
        </p>
      )}

      {(horoscope || guna) && (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {HOROSCOPE_COPY.disclaimer}
        </p>
      )}
    </section>
  );
}
