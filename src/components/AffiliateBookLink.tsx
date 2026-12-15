import type { ReactNode } from "react";
import { amazonProductUrl } from "@/lib/amazon";

type AffiliateBookLinkProps = {
  asin: string;
  children: ReactNode;
  className?: string;
};

/** Editorial affiliate link (Amazon Associates, tag via amazonProductUrl). */
export function AffiliateBookLink({
  asin,
  children,
  className = "font-medium text-accent underline-offset-2 hover:underline",
}: AffiliateBookLinkProps) {
  return (
    <a
      href={amazonProductUrl(asin)}
      className={className}
      rel="nofollow sponsored noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}
