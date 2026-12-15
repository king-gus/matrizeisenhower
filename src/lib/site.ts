export const SITE = {
  name: "Matriz Eisenhower",
  url: "https://www.matrizeisenhower.com.br",
  locale: "pt_BR",
  description:
    "Matriz de Eisenhower online e gratuita: priorize tarefas em urgente e importante. Guia completo com exemplos e ferramenta interativa.",
  tagline: "Priorize o que importa. Corte o que não importa.",
} as const;

export const QUADRANTS = [
  {
    id: "do",
    title: "Fazer agora",
    short: "Q1",
    subtitle: "Urgente e importante",
    action: "Execute imediatamente",
    color: "q1",
  },
  {
    id: "schedule",
    title: "Agendar",
    short: "Q2",
    subtitle: "Importante, não urgente",
    action: "Bloqueie tempo no calendário",
    color: "q2",
  },
  {
    id: "delegate",
    title: "Delegar",
    short: "Q3",
    subtitle: "Urgente, não importante",
    action: "Passe adiante ou automatize",
    color: "q3",
  },
  {
    id: "eliminate",
    title: "Eliminar",
    short: "Q4",
    subtitle: "Nem urgente nem importante",
    action: "Remova ou ignore",
    color: "q4",
  },
] as const;

export type QuadrantId = (typeof QUADRANTS)[number]["id"];
