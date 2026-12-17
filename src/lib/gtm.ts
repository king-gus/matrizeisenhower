/** Hardcoded GTM container ID; override with env if needed. */
export const GTM_ID_FALLBACK = "GTM-KSSDPHN7" as const;

export const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || GTM_ID_FALLBACK;
