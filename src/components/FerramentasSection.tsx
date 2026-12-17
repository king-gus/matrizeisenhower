"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AFFILIATE_PRODUCTS,
  amazonCoverUrl,
  amazonProductUrl,
} from "@/lib/amazon";
import { trackAmazonClick } from "@/lib/gtm";

export function FerramentasSection() {
  return (
    <section
      id="ferramentas"
      className="scroll-mt-6 border-t border-line/50"
      aria-labelledby="ferramentas-heading"
    >
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-16">
        <h2
          id="ferramentas-heading"
          className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Leituras que combinam com a matriz
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          A ferramenta acima já basta pra priorizar o dia. Se quiser aprofundar
          o método, estes livros conversam bem com urgente × importante:
          indicação editorial, não vitrine.
        </p>

        <ul className="mt-10 space-y-8">
          {AFFILIATE_PRODUCTS.map((product) => {
            const href = amazonProductUrl(product.asin);
            return (
              <li key={product.asin}>
                <a
                  href={href}
                  className="group flex gap-4 rounded-xl outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent sm:gap-5"
                  rel="nofollow sponsored noopener noreferrer"
                  target="_blank"
                  data-amazon-asin={product.asin}
                  data-amazon-placement="ferramentas"
                  onClick={() =>
                    trackAmazonClick({
                      asin: product.asin,
                      title: product.title,
                      placement: "ferramentas",
                    })
                  }
                >
                  <span className="relative h-[7.5rem] w-[5rem] shrink-0 overflow-hidden rounded-md bg-paper-deep ring-1 ring-line/50 transition duration-200 group-hover:-translate-y-0.5 sm:h-[8.75rem] sm:w-[5.75rem]">
                    <Image
                      src={amazonCoverUrl(product.asin)}
                      alt={`Capa do livro ${product.title}`}
                      width={160}
                      height={240}
                      className="h-full w-full object-cover"
                      sizes="(max-width: 640px) 80px, 92px"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col justify-center py-0.5">
                    <span className="font-display text-lg font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-accent">
                      {product.title}
                    </span>
                    <span className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">
                      {product.why}
                    </span>
                    <span className="mt-3 text-sm font-medium text-accent underline-offset-2 group-hover:underline">
                      Ver na Amazon
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-sm leading-relaxed text-muted">
          Como Associado da Amazon, o Matriz Eisenhower recebe comissão por
          compras elegíveis. Detalhes na{" "}
          <Link
            href="/afiliados"
            className="font-medium text-ink underline-offset-2 hover:underline"
          >
            política de afiliados
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
