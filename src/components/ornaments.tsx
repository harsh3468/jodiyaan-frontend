import type { OrnamentProps } from "@/lib/types";

export function FloralSpray({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 160 200" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M82 190c8-38 6-62-8-88-12-22-10-48 6-74" />
        <path d="M80 146c-28-6-42-2-58 16" />
        <path d="M78 118c26-2 40 8 52 24" />
        <path d="M84 86c-24-10-34-6-48 8" />
      </g>
      <g fill="currentColor">
        <ellipse cx="28" cy="158" rx="16" ry="7" transform="rotate(-28 28 158)" opacity="0.85" />
        <ellipse cx="124" cy="138" rx="18" ry="7" transform="rotate(24 124 138)" opacity="0.75" />
        <ellipse cx="40" cy="90" rx="15" ry="6" transform="rotate(-18 40 90)" opacity="0.7" />
        <circle cx="78" cy="34" r="7" />
        <ellipse cx="78" cy="18" rx="5" ry="10" />
        <ellipse cx="92" cy="26" rx="5" ry="10" transform="rotate(55 92 26)" />
        <ellipse cx="90" cy="42" rx="5" ry="10" transform="rotate(120 90 42)" />
        <ellipse cx="66" cy="42" rx="5" ry="10" transform="rotate(60 66 42)" />
        <ellipse cx="64" cy="26" rx="5" ry="10" transform="rotate(-50 64 26)" />
      </g>
    </svg>
  );
}

export function Marigold({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <g fill="currentColor" transform="translate(60 60)">
        <ellipse cx="0" cy="-34" rx="7" ry="16" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(30)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(60)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(90)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(120)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(150)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(180)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(210)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(240)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(270)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(300)" />
        <ellipse cx="0" cy="-34" rx="7" ry="16" transform="rotate(330)" />
        <circle r="14" className="text-card" fill="currentColor" opacity="0.35" />
        <circle r="7" />
      </g>
    </svg>
  );
}

export function Lotus({ className }: OrnamentProps) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden>
      <g fill="currentColor">
        <ellipse cx="60" cy="58" rx="16" ry="26" />
        <ellipse cx="38" cy="62" rx="14" ry="22" transform="rotate(-28 38 62)" opacity="0.8" />
        <ellipse cx="82" cy="62" rx="14" ry="22" transform="rotate(28 82 62)" opacity="0.8" />
        <ellipse cx="22" cy="70" rx="12" ry="18" transform="rotate(-48 22 70)" opacity="0.55" />
        <ellipse cx="98" cy="70" rx="12" ry="18" transform="rotate(48 98 70)" opacity="0.55" />
        <circle cx="60" cy="64" r="6" opacity="0.45" />
      </g>
    </svg>
  );
}
