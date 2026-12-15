import Link from "next/link";
import { AFFILIATE_PRODUCTS, amazonProductUrl } from "@/lib/amazon";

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
          o método, estes livros conversam bem com urgente × importante —
          indicação editorial, não vitrine.
        </p>

        <ul className="mt-8 space-y-7">
          {AFFILIATE_PRODUCTS.map((product) => (
            <li key={product.asin}>
              <a
                href={amazonProductUrl(product.asin)}
                className="font-display text-lg font-semibold text-ink underline-offset-4 transition-colors duration-200 hover:text-accent hover:underline"
                rel="nofollow sponsored noopener noreferrer"
                target="_blank"
              >
                {product.title}
              </a>
              <p className="mt-1 leading-relaxed text-ink-soft">{product.why}</p>
            </li>
          ))}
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
