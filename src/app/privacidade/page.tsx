import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "Privacidade no Matriz Eisenhower: suas tarefas ficam no navegador. Explicamos cookies, AdSense, Analytics (GTM), afiliados Amazon e seus direitos.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
        Privacidade
      </h1>
      <p className="mt-2 text-sm text-muted">Atualizado em dezembro de 2026.</p>

      <div className="mt-8 space-y-6 leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Tarefas da matriz
          </h2>
          <p className="mt-2">
            O que você escreve na matriz fica só no{" "}
            <strong className="font-semibold text-ink">localStorage</strong> do
            navegador. A gente não envia essas tarefas pra nenhum servidor.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Anúncios (Google AdSense)
          </h2>
          <p className="mt-2">
            Este site usa o{" "}
            <strong className="font-semibold text-ink">Google AdSense</strong>{" "}
            para exibir anúncios. O Google e parceiros podem usar cookies e
            identificadores (incluindo o cookie DoubleClick / DART na rede de
            anúncios) pra mostrar anúncios mais relevantes e medir resultados.
          </p>
          <p className="mt-2">
            Você pode desativar anúncios personalizados nas{" "}
            <a
              href="https://www.google.com/settings/ads"
              className="cursor-pointer font-semibold text-ink underline-offset-4 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              configurações de anúncios do Google
            </a>
            . Também dá pra controlar cookies nas opções do navegador.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Links de afiliados (Amazon)
          </h2>
          <p className="mt-2">
            Em algumas páginas há links de produtos da Amazon (programa
            Associates). Se você clicar e comprar algo elegível, podemos
            receber comissão. A Amazon pode usar cookies pra atribuir essa
            compra. Mais detalhes na{" "}
            <Link
              href="/afiliados"
              className="cursor-pointer font-semibold text-ink underline-offset-4 hover:underline"
            >
              política de afiliados
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Analytics (Google Tag Manager / Google Analytics)
          </h2>
          <p className="mt-2">
            Usamos o{" "}
            <strong className="font-semibold text-ink">
              Google Tag Manager
            </strong>{" "}
            (container no site) e, por meio dele, o{" "}
            <strong className="font-semibold text-ink">Google Analytics</strong>{" "}
            para medir visitas, origem de tráfego e interações agregadas (por
            exemplo, cliques em links de afiliados e uso da matriz). Isso pode
            usar cookies e identificadores, conforme as regras do Google.
          </p>
          <p className="mt-2">
            Nada disso muda as tarefas da matriz: elas continuam só no seu
            navegador. Não enviamos o texto das suas tarefas aos serviços de
            analytics.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Seus direitos (LGPD)
          </h2>
          <p className="mt-2">
            Se você estiver no Brasil, pode pedir acesso, correção ou exclusão
            de dados pessoais que a gente trate, e se opor a tratamentos em
            certos casos. As tarefas da matriz ficam só no seu aparelho; o
            AdSense, o Tag Manager e o Analytics são operados pelo Google; os
            links de afiliado, pela Amazon. Cada um sob as políticas deles.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Contato
          </h2>
          <p className="mt-2">
            Ainda não temos e-mail público de privacidade pro {SITE.name}.
            Quando tiver, colocamos aqui.
          </p>
        </section>
      </div>

      <p className="mt-10">
        <Link
          href="/"
          className="cursor-pointer font-semibold text-ink underline-offset-4 hover:underline"
        >
          ← Voltar pro início
        </Link>
      </p>
    </div>
  );
}
