# Matriz Eisenhower

Matriz de Eisenhower online (urgente × importante) com guia em português.

**Domínio:** [www.matrizeisenhower.com.br](https://www.matrizeisenhower.com.br)

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS 4

## Desenvolvimento

```bash
npm install
npm run dev
```

## Deploy (Vercel)

Produção na Vercel, branch `master`, canônico em `https://www.matrizeisenhower.com.br`.

Não há variáveis de ambiente obrigatórias (tarefas só no `localStorage`).

```bash
npm ci
npm run build
```

Passos de domínio/DNS: ver notas do projeto (store) em `docs/vercel-deploy.md`.

## Rotas MVP

| Rota | Função |
|------|--------|
| `/` | Matriz interativa + guia SEO |
| `/sobre` | Entidade do site |
| `/privacidade` | LGPD / cookies |

Tarefas ficam no `localStorage` do navegador.
