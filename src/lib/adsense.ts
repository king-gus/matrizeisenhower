/** Hardcoded publisher ID — keep aligned with public/ads.txt. */
export const ADSENSE_CLIENT_FALLBACK = "ca-pub-8128333027229130" as const;

export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || ADSENSE_CLIENT_FALLBACK;
