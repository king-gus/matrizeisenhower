import { QUADRANTS } from "@/lib/site";

export function GuideArticle() {
  return (
    <article
      id="guia"
      className="scroll-mt-6 mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        Guia completo
      </p>
      <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        O que é a Matriz de Eisenhower e como usar
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        A Matriz de Eisenhower (também chamada de matriz urgente/importante) é
        um método de priorização atribuído a Dwight D. Eisenhower. A ideia
        central: o que é urgente quase nunca é o mais importante — e o que é
        importante quase nunca grita por atenção imediata.
      </p>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Como funciona
      </h3>
      <p className="mt-3 leading-relaxed text-ink-soft">
        Você classifica cada tarefa em dois eixos:{" "}
        <strong className="font-semibold text-ink">urgência</strong> (precisa
        de atenção agora?) e{" "}
        <strong className="font-semibold text-ink">importância</strong> (aproxima
        você das metas reais?). O cruzamento gera quatro quadrantes:
      </p>

      <ol className="mt-6 space-y-4">
        {QUADRANTS.map((q, index) => (
          <li
            key={q.id}
            className="rounded-xl border border-line/80 bg-white/60 px-4 py-4"
          >
            <p className="font-semibold text-ink">
              {index + 1}. {q.title}{" "}
              <span className="font-normal text-muted">({q.subtitle})</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
              {q.id === "do" &&
                "Crises, prazos reais e problemas que só você resolve agora. Mantenha este quadrante pequeno — se estiver sempre cheio, o Q2 está falhando."}
              {q.id === "schedule" &&
                "Planejamento, estudo, saúde, projetos de longo prazo e relações que importam. É aqui que a produtividade sustentável mora."}
              {q.id === "delegate" &&
                "Interrupções, pedidos de terceiros e tarefas que parecem urgentes mas não exigem você. Delegue, automatize ou responda em lote."}
              {q.id === "eliminate" &&
                "Distrações, rolagem sem fim e trabalho que só ocupa tempo. Corte sem culpa."}
            </p>
          </li>
        ))}
      </ol>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Passo a passo na prática
      </h3>
      <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-soft">
        <li>Liste tudo o que está na cabeça (captura rápida, sem filtrar).</li>
        <li>Para cada item, pergunte: é urgente? É importante?</li>
        <li>
          Coloque no quadrante certo na{" "}
          <a href="#matriz" className="font-medium text-q2 underline-offset-2 hover:underline">
            matriz acima
          </a>
          .
        </li>
        <li>Execute o Q1, agende o Q2, delegue o Q3 e delete o Q4.</li>
        <li>Revise a matriz no início do dia ou da semana.</li>
      </ol>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Exemplos práticos
      </h3>
      <div className="mt-4 overflow-x-auto rounded-xl border border-line/80">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="bg-paper-deep/80 text-ink">
            <tr>
              <th className="px-4 py-3 font-semibold">Tarefa</th>
              <th className="px-4 py-3 font-semibold">Quadrante</th>
            </tr>
          </thead>
          <tbody className="bg-white/70 text-ink-soft">
            <tr className="border-t border-line/60">
              <td className="px-4 py-3">Corrigir falha que derrubou o site</td>
              <td className="px-4 py-3">Q1 · Fazer agora</td>
            </tr>
            <tr className="border-t border-line/60">
              <td className="px-4 py-3">Estudar para a prova daqui a 30 dias</td>
              <td className="px-4 py-3">Q2 · Agendar</td>
            </tr>
            <tr className="border-t border-line/60">
              <td className="px-4 py-3">Responder e-mail que outra pessoa poderia tratar</td>
              <td className="px-4 py-3">Q3 · Delegar</td>
            </tr>
            <tr className="border-t border-line/60">
              <td className="px-4 py-3">Checar redes sem objetivo</td>
              <td className="px-4 py-3">Q4 · Eliminar</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Urgente versus importante
      </h3>
      <p className="mt-3 leading-relaxed text-ink-soft">
        Urgente cobra reação agora. Importante avança metas, valores e resultados
        de verdade. Confundir os dois é o caminho para um dia cheio de apagar
        incêndios e vazio de progresso. A matriz existe para forçar essa
        distinção antes de você abrir a próxima aba.
      </p>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Perguntas frequentes
      </h3>
      <div className="mt-4 space-y-4">
        <details className="group rounded-xl border border-line/80 bg-white/60 px-4 py-3 open:bg-white">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            A Matriz de Eisenhower é a mesma coisa que urgente/importante?
            <span className="ml-2 text-muted transition-transform duration-200 group-open:hidden">
              +
            </span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Sim. Os nomes variam (matriz de priorização, matriz de decisão de
            Eisenhower), mas a lógica dos quatro quadrantes é a mesma.
          </p>
        </details>
        <details className="group rounded-xl border border-line/80 bg-white/60 px-4 py-3 open:bg-white">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            Preciso criar conta para usar a matriz online?
            <span className="ml-2 text-muted group-open:hidden">+</span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Não. As tarefas ficam salvas só neste navegador, neste aparelho. Limpar
            os dados do site apaga a lista.
          </p>
        </details>
        <details className="group rounded-xl border border-line/80 bg-white/60 px-4 py-3 open:bg-white">
          <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            Com que frequência devo revisar a matriz?
            <span className="ml-2 text-muted group-open:hidden">+</span>
            <span className="ml-2 hidden text-muted group-open:inline">−</span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Uma vez por dia já funciona. Muita gente faz um ritual semanal mais
            longo no domingo ou na segunda de manhã.
          </p>
        </details>
      </div>
    </article>
  );
}
