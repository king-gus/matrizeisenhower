import { AffiliateBookLink } from "@/components/AffiliateBookLink";
import { GuideEngagement } from "@/components/GuideEngagement";
import { GUIDE_FAQS, QUADRANTS, SITE } from "@/lib/site";

export function GuideArticle() {
  return (
    <article
      id="guia"
      className="scroll-mt-6 mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <GuideEngagement />
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Como usar a Matriz de Eisenhower
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        A Matriz de Eisenhower (também chamada de matriz urgente × importante)
        organiza tarefas em quatro quadrantes pra você decidir o que fazer
        agora, o que agendar, o que delegar e o que cortar. Pra cada item,
        pergunte só duas coisas: é urgente? É importante? A resposta coloca a
        tarefa no lugar certo.
      </p>

      <aside
        className="mt-8 rounded-2xl border border-line/70 bg-accent-soft/40 px-5 py-5"
        aria-label="Veredito"
      >
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          Em uma frase
        </p>
        <p className="mt-2 text-base leading-relaxed text-ink">{SITE.verdict}</p>
      </aside>

      <h3 className="font-display mt-10 text-xl font-semibold text-ink">
        O que levar daqui
      </h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft">
        {SITE.keyTakeaways.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <ol className="mt-10 space-y-5">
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
              {q.id === "schedule" && (
                <>
                  O que importa de verdade, mas pode esperar: estudar, planejar,
                  cuidar da saúde. É aqui que a vida melhora. Se quiser
                  aprofundar o “menos, porém melhor”,{" "}
                  <AffiliateBookLink asin="8543102146">
                    Essencialismo
                  </AffiliateBookLink>{" "}
                  conversa bem com este quadrante.
                </>
              )}
              {q.id === "delegate" &&
                "Apressa, mas não precisa ser você. Peça ajuda, passe adiante ou responda em lote."}
              {q.id === "eliminate" &&
                "Só atrapalha: rede social sem motivo, tarefa que não muda nada. Pode cortar."}
            </p>
          </li>
        ))}
      </ol>

      <h3
        id="urgente-importante"
        className="font-display mt-12 scroll-mt-6 text-2xl font-semibold text-ink"
      >
        Urgente e importante: qual a diferença?
      </h3>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Urgente é o que cobra agora: prazo, cliente no pé, sistema fora do ar.
        Importante é o que muda o jogo no médio prazo: estudo, saúde,
        relacionamento, projeto estratégico. O erro clássico é tratar tudo que
        chega no WhatsApp como importante só porque chega gritando.
      </p>
      <p className="mt-3 leading-relaxed text-ink-soft">
        Uma regra prática: se adiar um dia quase não muda o resultado, provavelmente
        não é urgente. Se adiar um mês e nada de valor muda na sua vida, talvez
        nem seja importante. A matriz existe pra forçar essa conversa antes de
        você abrir mais uma aba.
      </p>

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
        <li>
          Protege pelo menos um bloco do quadrante Agendar. Sem isso, o urgente
          come o dia inteiro.
        </li>
      </ol>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Quer transformar essa revisão em hábito pequeno?{" "}
        <AffiliateBookLink asin="8550807567">Hábitos Atômicos</AffiliateBookLink>{" "}
        e{" "}
        <AffiliateBookLink asin="6555641231">A única coisa</AffiliateBookLink>{" "}
        ajudam a não espalhar foco em dez prioridades médias. Detalhes nas{" "}
        <a
          href="#ferramentas"
          className="font-medium text-accent underline-offset-2 hover:underline"
        >
          leituras no fim da página
        </a>
        .
      </p>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Exemplos
      </h3>
      <ul className="mt-4 space-y-3 text-ink-soft">
        <li>
          <span className="font-medium text-ink">Fazer agora:</span> site fora
          do ar e você precisa corrigir
        </li>
        <li>
          <span className="font-medium text-ink">Agendar:</span> estudar pra
          prova daqui a um mês
        </li>
        <li>
          <span className="font-medium text-ink">Delegar:</span> e-mail que
          outra pessoa pode responder
        </li>
        <li>
          <span className="font-medium text-ink">Eliminar:</span> abrir o
          Instagram sem motivo
        </li>
      </ul>

      <h3
        id="erros-comuns"
        className="font-display mt-12 scroll-mt-6 text-2xl font-semibold text-ink"
      >
        Erros comuns ao usar a matriz
      </h3>
      <ul className="mt-4 space-y-4 leading-relaxed text-ink-soft">
        <li>
          <span className="font-medium text-ink">Marcar tudo como Fazer agora.</span>{" "}
          Se quase tudo é Q1, a matriz vira lista de pânico. Seja cruel com o
          que realmente queima hoje.
        </li>
        <li>
          <span className="font-medium text-ink">Esquecer o Agendar.</span>{" "}
          Estudos, saúde e projetos longos não gritam. Sem tempo marcado, eles
          somem.{" "}
          <AffiliateBookLink asin="8550802328">Trabalho Focado</AffiliateBookLink>{" "}
          é uma boa companhia se a distração come o bloco que você reservou.
        </li>
        <li>
          <span className="font-medium text-ink">Delegar sem critério.</span>{" "}
          Passar adiante não é sumir com a responsabilidade: é escolher quem
          resolve melhor (ou mais barato) o urgente que não é seu forte.
        </li>
        <li>
          <span className="font-medium text-ink">Nunca eliminar.</span> Sem Q4, a
          matriz só acumula. Cortar o que não importa é parte do método, não
          preguiça.
        </li>
      </ul>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Se quiser o mapa mental completo por trás dos quatro quadrantes, o
        clássico é{" "}
        <AffiliateBookLink asin="8576840626">
          Os 7 Hábitos das Pessoas Altamente Eficazes
        </AffiliateBookLink>
        . A ferramenta acima já basta pra o dia a dia; o livro é aprofundamento.
      </p>

      <h3 className="font-display mt-12 text-2xl font-semibold text-ink">
        Perguntas frequentes
      </h3>
      <div className="mt-4 space-y-2">
        {GUIDE_FAQS.map((faq) => (
          <details
            key={faq.question}
            className="group border-b border-line/60 py-3"
          >
            <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span className="ml-2 text-muted transition-transform duration-200 group-open:hidden">
                +
              </span>
              <span className="ml-2 hidden text-muted group-open:inline">−</span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </article>
  );
}
