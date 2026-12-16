import { Suspense } from "react";
import {
  EisenhowerMatrix,
  EisenhowerMatrixFallback,
} from "@/components/EisenhowerMatrix";
import { FerramentasSection } from "@/components/FerramentasSection";
import { GuideArticle } from "@/components/GuideArticle";
import { GUIDE_FAQS, SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE.url}/#app`,
      name: "Matriz de Eisenhower online",
      url: SITE.url,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BRL",
      },
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE.url}/#webpage`,
      url: SITE.url,
      name: "Matriz de Eisenhower online e grátis",
      description: SITE.description,
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: {
        "@type": "Thing",
        name: "Matriz de Eisenhower",
        alternateName: [
          "Matriz urgente importante",
          "Eisenhower Matrix",
          "Matriz de priorização",
        ],
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE.url}/opengraph-image`,
      },
      inLanguage: "pt-BR",
    },
    {
      "@type": "HowTo",
      name: "Como usar a Matriz de Eisenhower online",
      description: SITE.verdict,
      inLanguage: "pt-BR",
      totalTime: "PT10M",
      step: [
        {
          "@type": "HowToStep",
          name: "Anotar as tarefas",
          text: "Anote tudo o que está na cabeça, sem filtrar ainda.",
        },
        {
          "@type": "HowToStep",
          name: "Classificar urgente e importante",
          text: "Para cada item, pergunte: é urgente? É importante?",
        },
        {
          "@type": "HowToStep",
          name: "Colocar no quadrante",
          text: "Jogue a tarefa no quadrante certo na matriz online: Fazer agora, Agendar, Delegar ou Eliminar.",
        },
        {
          "@type": "HowToStep",
          name: "Revisar com frequência",
          text: "Revise no começo do dia ou da semana e proteja tempo do quadrante Agendar.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: GUIDE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto max-w-5xl px-4 pb-8 pt-7 sm:px-6 sm:pt-10">
        <div className="max-w-2xl" data-enter>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            {SITE.name}
          </h1>
          <p
            className="mt-2 max-w-xl text-base leading-relaxed text-ink-soft sm:mt-3 sm:text-xl"
            data-enter="2"
          >
            {SITE.tagline}
          </p>
          <p
            className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
            data-enter="3"
          >
            Matriz de Eisenhower online e grátis pra priorizar tarefas no
            navegador. Suas tarefas ficam neste aparelho — sem criar conta.
          </p>
        </div>

        <div className="mt-6 sm:mt-8" data-enter="4">
          <Suspense fallback={<EisenhowerMatrixFallback />}>
            <EisenhowerMatrix />
          </Suspense>
        </div>
      </section>

      <div className="border-t border-line/50 bg-white/25">
        <GuideArticle />
      </div>

      <FerramentasSection />
    </>
  );
}
