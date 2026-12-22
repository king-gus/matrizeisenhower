"use client";

import { useEffect } from "react";
import { trackGuideEngagedOnce } from "@/lib/gtm";

/**
 * Fires `guide_engaged` once per session when the guide heading
 * is meaningfully in view. Observes the title, not the whole article:
 * the guide is taller than the viewport, so a ratio on `#guia` never
 * reaches a mid threshold.
 */
export function GuideEngagement() {
  useEffect(() => {
    const section = document.getElementById("guia");
    const target = section?.querySelector("h2") ?? section;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackGuideEngagedOnce();
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return null;
}
