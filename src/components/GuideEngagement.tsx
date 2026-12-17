"use client";

import { useEffect } from "react";
import { trackGuideEngagedOnce } from "@/lib/gtm";

/**
 * Fires `guide_engaged` once per session when the guide section
 * is meaningfully in view (IntersectionObserver).
 */
export function GuideEngagement() {
  useEffect(() => {
    const target = document.getElementById("guia");
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackGuideEngagedOnce();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return null;
}
