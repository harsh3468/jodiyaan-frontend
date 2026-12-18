"use client";

import { useEffect } from "react";
import {
  ANALYTICS_EVENTS,
  SECTION_VIEW_OPTIONS,
  trackEvent,
} from "@/lib/analytics";

export function PageActivity() {
  useEffect(() => {
    const seen = new Set<string>();
    const sections = document.querySelectorAll<HTMLElement>("[data-track-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = entry.target.getAttribute("data-track-section");
          if (!section || seen.has(section)) continue;
          seen.add(section);
          trackEvent(ANALYTICS_EVENTS.sectionView, { section });
        }
      },
      SECTION_VIEW_OPTIONS,
    );
    sections.forEach((section) => observer.observe(section));

    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLElement>("[data-track-click]");
      const cta = link?.getAttribute("data-track-click");
      if (!cta) return;
      trackEvent(ANALYTICS_EVENTS.ctaClick, { cta });
    }

    document.addEventListener("click", onClick);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
