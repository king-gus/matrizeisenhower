import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-line/50 bg-paper/70 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="font-display text-base font-semibold tracking-tight text-ink transition-opacity duration-200 hover:opacity-70"
        >
          {SITE.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm text-muted">
          <a
            href="#guia"
            className="cursor-pointer transition-colors duration-200 hover:text-ink"
          >
            Como usar
          </a>
          <Link
            href="/sobre"
            className="cursor-pointer transition-colors duration-200 hover:text-ink"
          >
            Sobre
          </Link>
        </nav>
      </div>
    </header>
  );
}
