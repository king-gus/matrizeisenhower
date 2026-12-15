import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "Privacidade no Matriz Eisenhower: suas tarefas ficam no navegador. Analytics e anúncios, se existirem, são explicados aqui.",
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
            Analytics e anúncios
          </h2>
          <p className="mt-2">
            Mais pra frente o site pode usar medição de visitas (tipo Google
            Analytics) e anúncios (tipo Google AdSense). Esses serviços podem
            usar cookies, segundo as regras deles. Dá pra controlar isso nas
            configurações do navegador.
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
