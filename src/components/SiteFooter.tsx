import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/50">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © 2026 {SITE.name}
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/sobre"
            className="cursor-pointer transition-colors duration-200 hover:text-ink"
          >
            Sobre
          </Link>
          <Link
            href="/afiliados"
            className="cursor-pointer transition-colors duration-200 hover:text-ink"
          >
            Afiliados
          </Link>
          <Link
            href="/privacidade"
            className="cursor-pointer transition-colors duration-200 hover:text-ink"
          >
            Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
