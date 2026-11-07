import { BadgeCheck } from "lucide-react";
import { VERIFIED_CHECKS, VERIFICATION_OPTIONS } from "@/lib/constants";
import type { VerificationBadgesProps } from "@/lib/types";

export function VerificationBadges({
  trust,
  badges,
  className,
}: VerificationBadgesProps) {
  if (trust) {
    const earned = VERIFIED_CHECKS.filter((item) => trust[item.key]);
    if (!earned.length) return null;

    return (
      <span className={`inline-flex flex-wrap items-center gap-1.5 ${className ?? ""}`}>
        {earned.map((item) => (
          <span
            key={item.key}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              item.quiet
                ? "bg-secondary text-muted-foreground"
                : "bg-tertiary/15 text-tertiary"
            }`}
          >
            <BadgeCheck className="size-3.5 shrink-0" />
            {item.label}
          </span>
        ))}
      </span>
    );
  }

  const earned = VERIFICATION_OPTIONS.filter((option) => badges?.includes(option.kind));
  if (!earned.length) return null;

  return (
    <span className={`inline-flex flex-wrap items-center gap-1.5 ${className ?? ""}`}>
      {earned.map((option) => (
        <span
          key={option.kind}
          title={option.title}
          className="inline-flex items-center gap-1 rounded-full bg-tertiary/15 px-2 py-0.5 text-[11px] font-semibold text-tertiary"
        >
          <BadgeCheck className="size-3.5 shrink-0" />
          {option.badge}
        </span>
      ))}
    </span>
  );
}
