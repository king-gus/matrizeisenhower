/** Hardcoded GTM container ID; override with env if needed. */
export const GTM_ID_FALLBACK = "GTM-KSSDPHN7" as const;

export const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || GTM_ID_FALLBACK;

/** Placement labels for Amazon affiliate clicks (GTM → GA4). */
export type AmazonClickPlacement = "guide" | "ferramentas";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Safe dataLayer push — never throws; no-op outside the browser. */
export function pushDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  } catch {
    // Analytics must never break UX
  }
}

export function trackAmazonClick(options: {
  asin: string;
  title?: string;
  placement: AmazonClickPlacement;
}): void {
  pushDataLayer({
    event: "amazon_click",
    amazon_asin: options.asin,
    amazon_title: options.title ?? "",
    amazon_placement: options.placement,
    amazon_page:
      typeof window !== "undefined" ? window.location.pathname : "",
  });
}

const SESSION_KEYS = {
  guideEngaged: "matriz:guide_engaged",
  matrixUsed: "matriz:matrix_used",
} as const;

function oncePerSession(key: string, event: string): void {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // Private mode / blocked storage — still fire once this call
  }
  pushDataLayer({ event });
}

/** Light engagement: first meaningful guide scroll in the session. */
export function trackGuideEngagedOnce(): void {
  oncePerSession(SESSION_KEYS.guideEngaged, "guide_engaged");
}

/** Light engagement: first matrix task add/move in the session. */
export function trackMatrixUsedOnce(): void {
  oncePerSession(SESSION_KEYS.matrixUsed, "matrix_used");
}
