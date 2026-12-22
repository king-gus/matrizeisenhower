"use client";

import {
  FormEvent,
  use,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { browser } from "react-dom";
import { trackMatrixUsedOnce } from "@/lib/gtm";
import { QUADRANTS, type QuadrantId } from "@/lib/site";
import {
  loadTasks,
  saveTasks,
  type MatrixTask,
} from "@/lib/task-storage";

const accentByQuadrant: Record<QuadrantId, string> = {
  do: "var(--q1)",
  schedule: "var(--q2)",
  delegate: "var(--q3)",
  eliminate: "var(--q4)",
};

const softByQuadrant: Record<QuadrantId, string> = {
  do: "bg-q1-soft",
  schedule: "bg-q2-soft",
  delegate: "bg-q3-soft",
  eliminate: "bg-q4-soft",
};

/** Shell estático pro Suspense — mesmo layout, sem tarefas (evita salto). */
export function EisenhowerMatrixFallback() {
  return (
    <section
      id="matriz"
      className="scroll-mt-6"
      aria-labelledby="matriz-heading"
      aria-busy="true"
    >
      <h2 id="matriz-heading" className="sr-only">
        Matriz de Eisenhower
      </h2>

      <div className="mb-3 flex flex-col gap-2 sm:mb-4 sm:flex-row sm:items-stretch">
        <div className="min-h-[3.25rem] min-w-0 flex-1 rounded-xl border border-line bg-white/80" />
        <div className="min-h-[3.25rem] w-full rounded-xl bg-ink/90 sm:w-28" />
      </div>

      <p className="mb-3 text-sm text-muted">Um segundo…</p>

      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {QUADRANTS.map((q) => (
          <div
            key={q.id}
            className={`flex min-h-40 flex-col rounded-2xl border-2 border-transparent p-3 sm:min-h-44 sm:p-3.5 ${softByQuadrant[q.id]}`}
          >
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: accentByQuadrant[q.id] }}
            >
              {q.short} · {q.subtitle}
            </p>
            <h3 className="font-display mt-0.5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {q.title}
            </h3>
            <div className="mt-2 flex-1 rounded-xl border border-dashed border-line/50" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function EisenhowerMatrix() {
  // Render só no browser: lê localStorage no primeiro paint sem mismatch.
  use(browser("Tarefas da matriz vêm do localStorage do aparelho."));

  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [tasks, setTasks] = useState<MatrixTask[]>(() => loadTasks());
  const [text, setText] = useState("");
  const [active, setActive] = useState<QuadrantId>("do");

  function updateTasks(updater: (prev: MatrixTask[]) => MatrixTask[]) {
    setTasks((prev) => {
      const next = updater(prev);
      saveTasks(next);
      return next;
    });
  }

  function addTask(event?: FormEvent) {
    event?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    updateTasks((prev) => [
      {
        id: crypto.randomUUID(),
        text: trimmed,
        quadrant: active,
      },
      ...prev,
    ]);
    trackMatrixUsedOnce();
    setText("");
    inputRef.current?.focus();
  }

  function selectQuadrant(id: QuadrantId) {
    setActive(id);
    inputRef.current?.focus();
  }

  function moveTask(id: string, next: QuadrantId) {
    updateTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, quadrant: next } : task,
      ),
    );
    trackMatrixUsedOnce();
  }

  function removeTask(id: string) {
    updateTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function clearAll() {
    if (tasks.length === 0) return;
    if (!window.confirm("Quer apagar todas as tarefas?")) return;
    updateTasks(() => []);
  }

  const activeMeta = QUADRANTS.find((q) => q.id === active)!;

  return (
    <section id="matriz" className="scroll-mt-6" aria-labelledby="matriz-heading">
      <h2 id="matriz-heading" className="sr-only">
        Matriz de Eisenhower
      </h2>

      <form
        onSubmit={addTask}
        className="mb-3 flex flex-col gap-2 sm:mb-4 sm:flex-row sm:items-stretch"
      >
        <label htmlFor={inputId} className="sr-only">
          Nova tarefa
        </label>
        <input
          ref={inputRef}
          id={inputId}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="O que você precisa fazer?"
          maxLength={160}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-xl border border-line bg-white/80 px-4 py-3.5 text-base text-ink outline-none transition-[border-color,background-color] duration-200 placeholder:text-muted/65 focus:border-accent focus:bg-white"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-150 hover:bg-ink-soft active:scale-[0.98]"
        >
          Adicionar
        </button>
      </form>

      <p className="mb-3 text-sm text-muted">
        Vai para{" "}
        <span className="font-medium text-ink">{activeMeta.title}</span>
        . Clique num quadrante pra mudar.
        {" · "}
        <span>Ficam só neste aparelho.</span>
        {tasks.length > 0 && (
          <>
            {" · "}
            <button
              type="button"
              onClick={clearAll}
              className="cursor-pointer text-muted underline-offset-2 transition-colors duration-150 hover:text-ink hover:underline"
            >
              Limpar
            </button>
          </>
        )}
      </p>

      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {QUADRANTS.map((q) => {
          const items = tasks.filter((t) => t.quadrant === q.id);
          const isActive = active === q.id;
          return (
            <div
              key={q.id}
              className={`flex min-h-40 flex-col rounded-2xl border-2 p-3 transition-[border-color,background-color] duration-200 sm:min-h-44 sm:p-3.5 ${softByQuadrant[q.id]} ${
                isActive ? "" : "border-transparent hover:border-line/50"
              }`}
              style={
                isActive
                  ? ({
                      borderColor: accentByQuadrant[q.id],
                    } as CSSProperties)
                  : undefined
              }
            >
              <button
                type="button"
                onClick={() => selectQuadrant(q.id)}
                className="mb-2 cursor-pointer rounded-lg text-left transition-opacity duration-150 hover:opacity-80"
                aria-pressed={isActive}
                aria-label={`Selecionar ${q.title}`}
              >
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.12em]"
                  style={{ color: accentByQuadrant[q.id] }}
                >
                  {q.short} · {q.subtitle}
                </p>
                <h3 className="font-display mt-0.5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {q.title}
                </h3>
              </button>

              <ul className="flex flex-1 flex-col gap-2">
                {items.length === 0 ? (
                  <li>
                    <button
                      type="button"
                      onClick={() => selectQuadrant(q.id)}
                      className="w-full cursor-pointer rounded-xl border border-dashed border-line/70 px-3 py-5 text-center text-sm text-muted transition-colors duration-150 hover:border-ink/25 hover:text-ink-soft sm:py-6"
                    >
                      Nada aqui ainda. Clique pra adicionar.
                    </button>
                  </li>
                ) : (
                  items.map((task) => (
                    <li
                      key={task.id}
                      data-task-in
                      className="rounded-xl bg-white/90 px-3 py-2.5 transition-transform duration-150 hover:-translate-y-px"
                      style={{
                        borderLeft: `3px solid ${accentByQuadrant[q.id]}`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm leading-snug text-ink">
                          {task.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeTask(task.id)}
                          className="cursor-pointer shrink-0 rounded-md px-1.5 py-0.5 text-lg leading-none text-muted transition-colors duration-150 hover:text-ink"
                          aria-label={`Remover ${task.text}`}
                        >
                          ×
                        </button>
                      </div>
                      <label className="mt-2 flex items-center gap-2 text-xs text-muted">
                        <span className="sr-only">Mover para</span>
                        <select
                          value={task.quadrant}
                          onChange={(e) =>
                            moveTask(task.id, e.target.value as QuadrantId)
                          }
                          className="cursor-pointer rounded-md border border-line/60 bg-paper/60 px-2 py-1 text-xs text-ink-soft outline-none transition-colors duration-150 hover:border-line focus:border-accent"
                          aria-label={`Mover ${task.text}`}
                        >
                          {QUADRANTS.map((other) => (
                            <option key={other.id} value={other.id}>
                              {other.title}
                            </option>
                          ))}
                        </select>
                      </label>
                    </li>
                  ))
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
