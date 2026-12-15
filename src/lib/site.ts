export const SITE = {
  name: "Matriz Eisenhower",
  url: "https://www.matrizeisenhower.com.br",
  locale: "pt_BR",
  description:
    "Matriz de Eisenhower online e grátis. Separe o urgente do importante e organize suas tarefas no navegador.",
  tagline: "Separe o urgente do importante.",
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
