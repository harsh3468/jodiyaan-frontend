import {
  HINDU_RELIGION,
  HOROSCOPE_COPY,
  KOOTA_LABELS,
  MANGLIK_LABELS,
  NAKSHATRA_NAMES,
  RASHI_NAMES,
} from "./constants";
import type { GunaMilan, HoroscopeSummary, ManglikStatus } from "./types";

export function isHinduReligion(religion: string | null | undefined): boolean {
  return religion?.trim().toLowerCase() === HINDU_RELIGION.toLowerCase();
}

export function rashiName(index: number): string | null {
  return RASHI_NAMES[index] ?? null;
}

export function formatNakshatra(horoscope: HoroscopeSummary): string | null {
  const name = NAKSHATRA_NAMES[horoscope.nakshatraIndex];
  if (!name) return null;
  return `${name}, ${HOROSCOPE_COPY.pada} ${horoscope.pada}`;
}

export function formatHoroscopeBadge(
  horoscope: HoroscopeSummary,
): string | null {
  const rashi = rashiName(horoscope.rashiIndex);
  const manglik = MANGLIK_LABELS[horoscope.manglik];
  if (!rashi || !manglik) return null;
  return `${rashi} · ${manglik}`;
}

export function formatGunaScore(score: number): string {
  return Number.isInteger(score) ? String(score) : score.toFixed(1);
}

export function kootaLabel(key: string): string {
  return KOOTA_LABELS[key] ?? key;
}

export function manglikMatchNote(match: GunaMilan): string | null {
  const marked = (status: ManglikStatus) => status !== "no";
  if (marked(match.yourManglik) && marked(match.theirManglik)) {
    return HOROSCOPE_COPY.bothManglik;
  }
  if (marked(match.yourManglik) !== marked(match.theirManglik)) {
    return HOROSCOPE_COPY.manglikDiffer;
  }
  return null;
}
