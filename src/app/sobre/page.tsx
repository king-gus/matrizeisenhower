import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Quem mantém a Matriz Eisenhower online e qual o objetivo desta ferramenta gratuita de priorização.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
        Sobre
      </h1>
      <p className="mt-4 leading-relaxed text-ink-soft">
        O {SITE.name} é uma ferramenta gratuita para aplicar o método de
        priorização urgente × importante no navegador. O objetivo é simples:
        explicar o método com clareza e oferecer uma matriz utilizável na hora,
        sem cadastro.
      </p>
      <p className="mt-4 leading-relaxed text-ink-soft">
        As tarefas ficam apenas no seu aparelho. Não vendemos listas de
        contatos e não pedimos login para usar a matriz.
      </p>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Dúvidas ou sugestões: use a página de{" "}
        <Link
          href="/privacidade"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          privacidade
        </Link>{" "}
        para entender como tratamos dados do site.
      </p>
      <p className="mt-8">
        <Link
          href="/#matriz"
          className="cursor-pointer font-semibold text-ink underline-offset-4 hover:underline"
        >
          ← Voltar à matriz
        </Link>
      </p>
    </div>
  );
}
