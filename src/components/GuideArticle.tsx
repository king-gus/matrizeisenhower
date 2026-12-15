import { QUADRANTS } from "@/lib/site";

export function GuideArticle() {
  return (
    <article
      id="guia"
      className="scroll-mt-6 mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Como usar a Matriz de Eisenhower
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        Pra cada tarefa, pergunte: é urgente? É importante? A resposta coloca
        ela em um dos quatro quadrantes — e fica mais fácil decidir o que fazer.
      </p>

      <ol className="mt-8 space-y-5">
        {QUADRANTS.map((q, index) => (
          <li key={q.id}>
            <p className="font-display text-lg font-semibold text-ink">
              {index + 1}. {q.title}
              <span className="ml-2 font-sans text-sm font-normal text-muted">
                {q.subtitle}
              </span>
            </p>
            <p className="mt-1 leading-relaxed text-ink-soft">
              {q.id === "do" &&
                "Incêndio de verdade: prazo apertado, problema que só você resolve. Tente não deixar esse quadrante lotar."}
              {q.id === "schedule" &&
                "O que importa de verdade, mas pode esperar: estudar, planejar, cuidar da saúde. É aqui que a vida melhora."}
              {q.id === "delegate" &&
                "Apressa, mas não precisa ser você. Peça ajuda, passe adiante ou responda em lote."}
              {q.id === "eliminate" &&
                "Só atrapalha: rede social sem motivo, tarefa que não muda nada. Pode cortar."}
            </p>
          </li>
        ))}
      </ol>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Na prática
      </h3>
      <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-soft">
        <li>Anota tudo o que está na cabeça.</li>
        <li>Pra cada item: é urgente? É importante?</li>
        <li>
          Joga no quadrante certo na{" "}
          <a
            href="#matriz"
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            matriz acima
          </a>
          .
        </li>
        <li>Olha de novo no começo do dia ou da semana.</li>
      </ol>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Exemplos
      </h3>
      <ul className="mt-4 space-y-3 text-ink-soft">
        <li>
          <span className="font-medium text-ink">Fazer agora —</span> site fora
          do ar e você precisa corrigir
        </li>
        <li>
          <span className="font-medium text-ink">Agendar —</span> estudar pra
          prova daqui a um mês
        </li>
        <li>
          <span className="font-medium text-ink">Delegar —</span> e-mail que
          outra pessoa pode responder
        </li>
        <li>
          <span className="font-medium text-ink">Eliminar —</span> abrir o
          Instagram sem motivo
        </li>
      </ul>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Perguntas frequentes
      </h3>
      <div className="mt-4 space-y-2">
        <details className="group border-b border-line/60 py-3">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            É a mesma coisa que urgente/importante?
            <span className="ml-2 text-muted transition-transform duration-200 group-open:hidden">
              +
            </span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Sim. O nome muda, a ideia dos quatro quadrantes é a mesma.
          </p>
        </details>
        <details className="group border-b border-line/60 py-3">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            Preciso criar conta?
            <span className="ml-2 text-muted group-open:hidden">+</span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Não. As tarefas ficam só neste navegador.
          </p>
        </details>
        <details className="group border-b border-line/60 py-3">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            De quanto em quanto tempo revisar?
            <span className="ml-2 text-muted group-open:hidden">+</span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Uma vez por dia já resolve. Tem gente que prefere olhar na segunda
            de manhã.
          </p>
        </details>
      </div>
    </article>
  );
}
