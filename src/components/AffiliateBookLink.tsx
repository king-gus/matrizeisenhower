"use client";

import type { ReactNode, MouseEvent } from "react";
import { amazonProductUrl } from "@/lib/amazon";
import { trackAmazonClick } from "@/lib/gtm";

type AffiliateBookLinkProps = {
  asin: string;
  children: ReactNode;
  className?: string;
  /** Optional product title for analytics (defaults to link text when string). */
  title?: string;
};

/** Editorial affiliate link (Amazon Associates, tag via amazonProductUrl). */
export function AffiliateBookLink({
  asin,
  children,
  className = "font-medium text-accent underline-offset-2 hover:underline",
  title,
}: AffiliateBookLinkProps) {
  function onClick(_event: MouseEvent<HTMLAnchorElement>) {
    const label =
      title ||
      (typeof children === "string" ? children : undefined) ||
      asin;
    trackAmazonClick({ asin, title: label, placement: "guide" });
  }

  return (
    <a
      href={amazonProductUrl(asin)}
      className={className}
      rel="nofollow sponsored noopener noreferrer"
      target="_blank"
      onClick={onClick}
      data-amazon-asin={asin}
      data-amazon-placement="guide"
    >
      {children}
    </a>
  );
}
