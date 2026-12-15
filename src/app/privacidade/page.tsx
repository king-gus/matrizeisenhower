import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidade",
  description:
    "Política de privacidade da Matriz Eisenhower: o que fica no navegador e como tratamos dados de analytics e anúncios.",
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
            O conteúdo que você digita na matriz é armazenado apenas no{" "}
            <strong className="font-semibold text-ink">localStorage</strong> do
            seu navegador. Não enviamos essas tarefas para nossos servidores.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Analytics e anúncios
          </h2>
          <p className="mt-2">
            No futuro, o site pode usar ferramentas de medição de audiência
            (como Google Analytics) e anúncios (como Google AdSense). Esses
            serviços podem usar cookies ou identificadores conforme as próprias
            políticas. Você pode controlar cookies nas configurações do
            navegador.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-ink">
            Contato
          </h2>
          <p className="mt-2">
            Para questões de privacidade relacionadas ao {SITE.name}, responda
            pelo canal indicado quando o domínio estiver em produção com e-mail
            público.
          </p>
        </section>
      </div>

      <p className="mt-10">
        <Link
          href="/"
          className="cursor-pointer font-semibold text-ink underline-offset-4 hover:underline"
        >
          ← Voltar ao início
        </Link>
      </p>
    </div>
  );
}
