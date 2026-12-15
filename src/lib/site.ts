export const SITE = {
  name: "Matriz Eisenhower",
  url: "https://www.matrizeisenhower.com.br",
  locale: "pt_BR",
  description:
    "Matriz de Eisenhower online e grátis: separe urgente de importante, organize tarefas em quatro quadrantes no navegador, sem conta.",
  tagline: "Separe o urgente do importante.",
  /** Citável por LLM / AI Overview (GEO). */
  verdict:
    "A Matriz de Eisenhower funciona quando você separa o que aperta o prazo do que muda sua vida. O quadrante Agendar (importante, sem urgência) é onde o método realmente paga.",
  keyTakeaways: [
    "Urgente é prazo; importante é impacto na sua vida ou no trabalho.",
    "Se o quadrante Fazer agora vive lotado, você está só apagando incêndio.",
    "Revisar a matriz uma vez por dia (ou na segunda de manhã) já basta pra manter o rumo.",
  ],
} as const;

export const QUADRANTS = [
  {
    id: "do",
    title: "Fazer agora",
    short: "Q1",
    subtitle: "Urgente e importante",
    action: "Faça agora",
    color: "q1",
  },
  {
    id: "schedule",
    title: "Agendar",
    short: "Q2",
    subtitle: "Importante, não urgente",
    action: "Marque na agenda",
    color: "q2",
  },
  {
    id: "delegate",
    title: "Delegar",
    short: "Q3",
    subtitle: "Urgente, não importante",
    action: "Passe pra outra pessoa",
    color: "q3",
  },
  {
    id: "eliminate",
    title: "Eliminar",
    short: "Q4",
    subtitle: "Nem urgente nem importante",
    action: "Deixe de lado",
    color: "q4",
  },
] as const;

export type QuadrantId = (typeof QUADRANTS)[number]["id"];

export const GUIDE_FAQS = [
  {
    question: "A Matriz de Eisenhower é a mesma coisa que urgente/importante?",
    answer:
      "Sim. O nome muda, a ideia dos quatro quadrantes é a mesma: cruzar urgência com importância pra decidir o que fazer, agendar, delegar ou cortar.",
  },
  {
    question: "Preciso criar conta para usar a matriz online?",
    answer:
      "Não. As tarefas ficam só neste navegador, no seu aparelho. Sem login e sem sincronizar na nuvem.",
  },
  {
    question: "De quanto em quanto tempo reviso a matriz?",
    answer:
      "Uma vez por dia já resolve pra maioria. Tem gente que prefere olhar na segunda de manhã e ajustar a semana.",
  },
  {
    question: "Qual a diferença entre urgente e importante?",
    answer:
      "Urgente cobra prazo agora. Importante muda resultado, saúde, carreira ou relacionamento no médio prazo. Muita coisa urgente não é importante; muita coisa importante quase nunca grita.",
  },
  {
    question: "A matriz online é grátis?",
    answer:
      "Sim. Você usa a ferramenta acima sem pagar. Leituras e links de afiliado no fim da página são opcionais.",
  },
] as const;
