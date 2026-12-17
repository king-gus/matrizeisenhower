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

Variáveis opcionais:

| Variável | Função |
|----------|--------|
| `NEXT_PUBLIC_ADSENSE_CLIENT` | Override do `ca-pub-…` (fallback no código) |
| `NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG` | Override da tag Associates (fallback `portaldacasa-20`) |
| `NEXT_PUBLIC_GTM_ID` | Override do container GTM (fallback `GTM-KSSDPHN7`) |

Eventos `dataLayer` (pra tags no GTM → GA4): `amazon_click` (ASIN + placement `guide` \| `ferramentas`), `guide_engaged` e `matrix_used` (1× por sessão).

```bash
npm ci
npm run build
```

Passos de domínio/DNS: ver notas do projeto (store) em `docs/vercel-deploy.md`.

## Rotas MVP

| Rota | Função |
|------|--------|
| `/` | Matriz interativa + guia SEO + leituras (afiliado) |
| `/sobre` | Entidade do site |
| `/afiliados` | Política de afiliados (Amazon Associates) |
| `/privacidade` | LGPD / cookies / AdSense / GTM / afiliados |

Tarefas ficam no `localStorage` do navegador.
