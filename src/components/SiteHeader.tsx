import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="border-b border-line/70 bg-paper/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-ink transition-opacity duration-200 hover:opacity-80"
        >
          {SITE.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm text-muted">
          <a
            href="#matriz"
            className="cursor-pointer transition-colors duration-200 hover:text-ink"
          >
            Matriz
          </a>
          <a
            href="#guia"
            className="cursor-pointer transition-colors duration-200 hover:text-ink"
          >
            Guia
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
