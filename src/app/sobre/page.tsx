import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "O que é o Matriz Eisenhower: uma matriz online, grátis, pra organizar o urgente e o importante.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink">
        Sobre
      </h1>
      <p className="mt-4 leading-relaxed text-ink-soft">
        O {SITE.name} é uma matriz de Eisenhower pra usar no navegador, sem
        criar conta. A gente explica o método e deixa a ferramenta pronta pra
        você organizar as tarefas na hora.
      </p>
      <p className="mt-4 leading-relaxed text-ink-soft">
        O que você digita fica só no seu aparelho. Sem login. O guia completo
        (urgente × importante, erros comuns e FAQ) fica na{" "}
        <Link
          href="/#guia"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          home
        </Link>
        , numa página só.
      </p>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Quer saber o que fazemos com dados do site? Tem tudo na página de{" "}
        <Link
          href="/privacidade"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          privacidade
        </Link>
        . Links de produtos da Amazon (quando houver) estão explicados na{" "}
        <Link
          href="/afiliados"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          política de afiliados
        </Link>
        .
      </p>
      <p className="mt-8">
        <Link
          href="/#matriz"
          className="cursor-pointer font-semibold text-ink underline-offset-4 hover:underline"
        >
          ← Voltar pra matriz
        </Link>
      </p>
    </div>
  );
}
