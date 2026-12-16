import type { SpeechRecognitionSession } from "./types";

interface SpeechRecognitionConstructor {
  new (): SpeechRecognitionSession;
}

export function createSpeechRecognition(
  lang: string,
): SpeechRecognitionSession | null {
  const Recognition = speechRecognitionConstructor();
  if (!Recognition) return null;
  const recognition = new Recognition();
  recognition.lang = lang;
  recognition.continuous = true;
  recognition.interimResults = true;
  return recognition;
}

export function joinSpeech(base: string, next: string): string {
  const extra = next.trim();
  if (!extra) return base;
  if (!base.trim()) return extra;
  return `${base.trim()} ${extra}`;
}

function speechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const browser = window as Window & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return browser.SpeechRecognition ?? browser.webkitSpeechRecognition ?? null;
}
