import { EisenhowerMatrix } from "@/components/EisenhowerMatrix";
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
            text: "Sim. Os nomes variam, mas a lógica dos quatro quadrantes é a mesma.",
          },
        },
        {
          "@type": "Question",
          name: "Preciso criar conta para usar a matriz online?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Não. As tarefas ficam salvas apenas neste navegador.",
          },
        },
        {
          "@type": "Question",
          name: "Com que frequência devo revisar a matriz?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Uma vez por dia já funciona; muitos fazem um ritual semanal.",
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

      <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <div className="max-w-3xl" data-enter>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {SITE.name}
          </p>
          <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.1]">
            Matriz de Eisenhower
          </h1>
          <p
            className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl"
            data-enter="2"
          >
            {SITE.tagline} Use a matriz online para separar o urgente do
            importante — e decidir o que fazer, agendar, delegar ou eliminar.
          </p>
        </div>

        <div className="mt-10" data-enter="3">
          <EisenhowerMatrix />
        </div>
      </section>

      <div className="border-t border-line/70 bg-white/35">
        <GuideArticle />
      </div>
    </>
  );
}
