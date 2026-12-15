import type { Metadata } from "next";
import Link from "next/link";
import { AMAZON_STORE_HOST } from "@/lib/amazon";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Afiliados",
  description:
    "Política de afiliados do Matriz Eisenhower: links da Amazon Associates, transparência e o que isso significa pra você.",
  alternates: { canonical: "/afiliados" },
};

export default function AfiliadosPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
        Política de afiliados
      </h1>
      <p className="mt-2 text-sm text-muted">Atualizado em dezembro de 2026.</p>

      <div className="mt-8 space-y-6 leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Transparência
          </h2>
          <p className="mt-2">
            O {SITE.name} participa do programa{" "}
            <strong className="font-semibold text-ink">
              Amazon Associates
            </strong>
            . Quando você clica em um link de produto da Amazon neste site e
            compra algo elegível, podemos receber uma comissão — sem custo
            extra pra você.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            O que indicamos
          </h2>
          <p className="mt-2">
            Só sugerimos livros e materiais que fazem sentido com priorização e
            a Matriz de Eisenhower. A ferramenta online continua grátis e
            completa sem comprar nada. Afiliado é apoio editorial, não o
            conteúdo principal do site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Onde compramos / loja
          </h2>
          <p className="mt-2">
            Os links apontam pra{" "}
            <strong className="font-semibold text-ink">{AMAZON_STORE_HOST}</strong>
            . Preços, estoque e frete são da Amazon; a gente não controla isso.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Privacidade
          </h2>
          <p className="mt-2">
            Ao seguir um link de afiliado, a Amazon pode usar cookies e
            tecnologias semelhantes pra atribuir a compra. Veja também a nossa
            página de{" "}
            <Link
              href="/privacidade"
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              privacidade
            </Link>
            .
          </p>
        </section>
      </div>

      <p className="mt-10">
        <Link
          href="/#ferramentas"
          className="cursor-pointer font-semibold text-ink underline-offset-4 hover:underline"
        >
          ← Voltar pras leituras
        </Link>
      </p>
    </div>
  );
}
