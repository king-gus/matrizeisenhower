"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { QUADRANTS, type QuadrantId } from "@/lib/site";

type Task = {
  id: string;
  text: string;
  quadrant: QuadrantId;
};

const STORAGE_KEY = "matriz-eisenhower-tasks-v1";

const quadrantStyles: Record<
  QuadrantId,
  { panel: string; badge: string; border: string }
> = {
  do: {
    panel: "bg-q1-soft border-q1/30",
    badge: "bg-q1 text-white",
    border: "border-l-q1",
  },
  schedule: {
    panel: "bg-q2-soft border-q2/30",
    badge: "bg-q2 text-white",
    border: "border-l-q2",
  },
  delegate: {
    panel: "bg-q3-soft border-q3/30",
    badge: "bg-q3 text-white",
    border: "border-l-q3",
  },
  eliminate: {
    panel: "bg-q4-soft border-q4/30",
    badge: "bg-q4 text-white",
    border: "border-l-q4",
  },
};

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Task[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t) =>
        t &&
        typeof t.id === "string" &&
        typeof t.text === "string" &&
        QUADRANTS.some((q) => q.id === t.quadrant),
    );
  } catch {
    return [];
  }
}

export function EisenhowerMatrix() {
  const inputId = useId();
  const selectId = useId();
  const [ready, setReady] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [quadrant, setQuadrant] = useState<QuadrantId>("do");

  useEffect(() => {
    setTasks(loadTasks());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, ready]);

  function addTask(event: FormEvent) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        text: trimmed,
        quadrant,
      },
      ...prev,
    ]);
    setText("");
  }

  function moveTask(id: string, next: QuadrantId) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, quadrant: next } : task,
      ),
    );
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function clearAll() {
    if (tasks.length === 0) return;
    if (!window.confirm("Apagar todas as tarefas desta matriz?")) return;
    setTasks([]);
  }

  return (
    <section
      id="matriz"
      className="scroll-mt-6 rounded-2xl border border-line/80 bg-white/70 p-4 shadow-[0_1px_0_rgb(18_20_26/0.04)] sm:p-6"
      aria-labelledby="matriz-heading"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Ferramenta
          </p>
          <h2
            id="matriz-heading"
            className="font-display mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Sua matriz online
          </h2>
          <p className="mt-1 max-w-xl text-sm text-muted sm:text-base">
            Digite uma tarefa, escolha o quadrante e reorganize quando a
            prioridade mudar. Fica salva neste navegador.
          </p>
        </div>
        <button
          type="button"
          onClick={clearAll}
          className="cursor-pointer self-start rounded-lg border border-line px-3 py-2 text-sm text-muted transition-colors duration-200 hover:border-ink/30 hover:text-ink"
        >
          Limpar tudo
        </button>
      </div>

      <form
        onSubmit={addTask}
        className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="min-w-0 flex-1">
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium">
            Nova tarefa
          </label>
          <input
            id={inputId}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ex.: terminar relatório do cliente"
            maxLength={160}
            className="w-full rounded-xl border border-line bg-white px-3.5 py-3 text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 focus:border-q2 focus:shadow-[0_0_0_3px_rgb(30_64_175/0.15)]"
          />
        </div>
        <div className="sm:w-52">
          <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium">
            Quadrante
          </label>
          <select
            id={selectId}
            value={quadrant}
            onChange={(e) => setQuadrant(e.target.value as QuadrantId)}
            className="w-full cursor-pointer rounded-xl border border-line bg-white px-3.5 py-3 text-ink outline-none transition-[border-color] duration-200 focus:border-q2"
          >
            {QUADRANTS.map((q) => (
              <option key={q.id} value={q.id}>
                {q.short} · {q.title}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98] sm:mb-0"
        >
          Adicionar
        </button>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {QUADRANTS.map((q) => {
          const items = tasks.filter((t) => t.quadrant === q.id);
          const styles = quadrantStyles[q.id];
          return (
            <div
              key={q.id}
              className={`flex min-h-56 flex-col rounded-xl border p-3.5 sm:p-4 ${styles.panel}`}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <span
                    className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wide ${styles.badge}`}
                  >
                    {q.short}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                    {q.title}
                  </h3>
                  <p className="text-sm text-muted">{q.subtitle}</p>
                </div>
                <span className="rounded-full bg-white/70 px-2.5 py-1 text-xs font-semibold text-ink-soft">
                  {items.length}
                </span>
              </div>

              <ul className="flex flex-1 flex-col gap-2">
                {items.length === 0 ? (
                  <li className="rounded-lg border border-dashed border-line/80 bg-white/40 px-3 py-6 text-center text-sm text-muted">
                    Nenhuma tarefa aqui
                  </li>
                ) : (
                  items.map((task) => (
                    <li
                      key={task.id}
                      className={`rounded-lg border border-white/80 bg-white py-2.5 pl-3 pr-2 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 ${styles.border} border-l-4`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm leading-snug text-ink">
                          {task.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeTask(task.id)}
                          className="cursor-pointer shrink-0 rounded-md px-2 py-1 text-xs text-muted transition-colors duration-150 hover:bg-paper-deep hover:text-ink"
                          aria-label={`Remover ${task.text}`}
                        >
                          Remover
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {QUADRANTS.filter((other) => other.id !== q.id).map(
                          (other) => (
                            <button
                              key={other.id}
                              type="button"
                              onClick={() => moveTask(task.id, other.id)}
                              className="cursor-pointer rounded-md border border-line/70 bg-paper/80 px-2 py-1 text-[11px] font-medium text-ink-soft transition-colors duration-150 hover:border-ink/25 hover:bg-white"
                            >
                              → {other.short}
                            </button>
                          ),
                        )}
                      </div>
                    </li>
                  ))
                )}
              </ul>
              <p className="mt-3 text-xs font-medium text-muted">{q.action}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
