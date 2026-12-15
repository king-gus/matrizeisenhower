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
        Classifique cada tarefa em urgente e importante. O cruzamento cria
        quatro caminhos: fazer agora, agendar, delegar ou eliminar.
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
                "Crises e prazos reais. Mantenha este quadrante pequeno."}
              {q.id === "schedule" &&
                "Planejamento, estudo e o que importa a longo prazo."}
              {q.id === "delegate" &&
                "Parece urgente, mas outra pessoa pode resolver."}
              {q.id === "eliminate" &&
                "Distrações e trabalho que só ocupa tempo. Corte."}
            </p>
          </li>
        ))}
      </ol>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Na prática
      </h3>
      <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-soft">
        <li>Liste o que está na cabeça.</li>
        <li>Pergunte: é urgente? É importante?</li>
        <li>
          Coloque no quadrante certo na{" "}
          <a
            href="#matriz"
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            matriz acima
          </a>
          .
        </li>
        <li>Revise no início do dia ou da semana.</li>
      </ol>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Exemplos
      </h3>
      <ul className="mt-4 space-y-3 text-ink-soft">
        <li>
          <span className="font-medium text-ink">Fazer agora —</span> corrigir
          falha que derrubou o site
        </li>
        <li>
          <span className="font-medium text-ink">Agendar —</span> estudar para a
          prova daqui a 30 dias
        </li>
        <li>
          <span className="font-medium text-ink">Delegar —</span> e-mail que
          outra pessoa poderia tratar
        </li>
        <li>
          <span className="font-medium text-ink">Eliminar —</span> checar redes
          sem objetivo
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
            Sim. Os nomes variam, mas a lógica dos quatro quadrantes é a mesma.
          </p>
        </details>
        <details className="group border-b border-line/60 py-3">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            Preciso criar conta?
            <span className="ml-2 text-muted group-open:hidden">+</span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Não. As tarefas ficam salvas só neste navegador.
          </p>
        </details>
        <details className="group border-b border-line/60 py-3">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            Com que frequência revisar?
            <span className="ml-2 text-muted group-open:hidden">+</span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Uma vez por dia já funciona. Muitos fazem um ritual semanal.
          </p>
        </details>
      </div>
    </article>
  );
}
