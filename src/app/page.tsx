import { EisenhowerMatrix } from "@/components/EisenhowerMatrix";
import { FerramentasSection } from "@/components/FerramentasSection";
import { GuideArticle } from "@/components/GuideArticle";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      inLanguage: "pt-BR",
    },
    {
      "@type": "WebApplication",
      name: "Matriz de Eisenhower online",
      url: SITE.url,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BRL",
      },
      description: SITE.description,
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "A Matriz de Eisenhower é a mesma coisa que urgente/importante?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sim. O nome muda, a ideia dos quatro quadrantes é a mesma.",
          },
        },
        {
          "@type": "Question",
          name: "Preciso criar conta para usar a matriz online?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Não. As tarefas ficam só neste navegador.",
          },
        },
        {
          "@type": "Question",
          name: "De quanto em quanto tempo reviso a matriz?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Uma vez por dia já resolve. Tem gente que prefere olhar na segunda de manhã.",
          },
        },
      ],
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
        </div>

        <div className="mt-6 sm:mt-8" data-enter="3">
          <EisenhowerMatrix />
        </div>
      </section>

      <div className="border-t border-line/50 bg-white/25">
        <GuideArticle />
      </div>

      <FerramentasSection />
    </>
  );
}
