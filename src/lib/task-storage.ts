import { QUADRANTS, type QuadrantId } from "@/lib/site";

export type MatrixTask = {
  id: string;
  text: string;
  quadrant: QuadrantId;
};

/** Chave estável — não renomear sem migrar dados do usuário. */
export const TASKS_STORAGE_KEY = "matriz-eisenhower-tasks-v1";

function isQuadrantId(value: unknown): value is QuadrantId {
  return QUADRANTS.some((q) => q.id === value);
}

function isMatrixTask(value: unknown): value is MatrixTask {
  if (!value || typeof value !== "object") return false;
  const task = value as Record<string, unknown>;
  return (
    typeof task.id === "string" &&
    typeof task.text === "string" &&
    task.text.trim().length > 0 &&
    isQuadrantId(task.quadrant)
  );
}

/** Lê tarefas do localStorage. Só chamar no browser. */
export function loadTasks(): MatrixTask[] {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isMatrixTask).map((task) => ({
      id: task.id,
      text: task.text.trim(),
      quadrant: task.quadrant,
    }));
  } catch {
    return [];
  }
}

/** Grava tarefas no localStorage. Só chamar no browser. */
export function saveTasks(tasks: MatrixTask[]): void {
  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Quota / modo privado: a sessão segue; só não persiste.
  }
}
