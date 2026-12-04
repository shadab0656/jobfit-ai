# JobFit AI

Upload a resume, paste a job description, and get a match score, the keywords you are missing, AI-rewritten bullet points streamed live, and a chat that explains how to close each skill gap, with cited learning resources.

**Live demo:** _coming soon_ · **Status:** in active development (built in public)

## Features

- [ ] Match score and missing keywords (structured LLM output validated with Zod)
- [ ] Streaming bullet rewrites (Vercel AI SDK)
- [ ] "How do I close this gap?" chat using RAG on PostgreSQL + pgvector
- [ ] Google sign-in and saved analysis history
- [ ] Resume PDF upload to S3, text extraction in AWS Lambda

## Tech stack

| Area | Tech |
| --- | --- |
| Frontend | Next.js 16 (App Router, Server Actions), React 19, TypeScript (strict), Tailwind CSS 4 |
| AI | Vercel AI SDK, LLM API, Zod structured output, embeddings, pgvector |
| Data | PostgreSQL, Prisma |
| Auth | Auth.js (Google OAuth) |
| Testing | Vitest, React Testing Library, MSW, Playwright |
| DevOps | Docker, GitHub Actions CI/CD, AWS (S3, Lambda, App Runner/EC2) |
| Observability | Sentry, Web Vitals, structured logs |

## Architecture

_Diagram and design decisions will be added here._

## Running locally

Requires Node.js 22+.

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check, no emit |
| `npm run check` | Lint + typecheck |

## Design decisions

_Each decision with the alternative considered and the trade-off, added as the project grows._
