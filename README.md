# AgentFlow

> An AI operations team for small businesses.

AgentFlow is a multi-agent operations workspace that turns customer requests into grounded answers, structured quotations, personalized follow-up drafts, and visible completed workflows. It coordinates specialist agents while keeping business owners in control of every consequential output.

## Project status

This repository is being built as a two-day hackathon MVP.

The initialization milestone includes:

- complete product, UX, architecture, database, API, agent, demo, pitch, and development documentation;
- a strict Next.js/TypeScript/Tailwind project foundation;
- a polished responsive landing page and seeded application screens;
- Supabase PostgreSQL schema, RLS policies, private storage policies, and demonstration seed;
- initial structured agent schemas, deterministic quotation calculations, workflow state rules, and tests.

Live Supabase authentication, document ingestion, AI route handlers, workflow persistence, and approval mutations are the next implementation phases. The current screens use realistic seeded presentation data and must not be represented as fully connected live workflows yet.

## Screenshots

Add verified deployment screenshots to `public/screenshots/` as the connected implementation lands.

| Landing | AI workspace |
| --- | --- |
| `public/screenshots/landing.png` | `public/screenshots/workspace.png` |

| Overview | Quotation review |
| --- | --- |
| `public/screenshots/overview.png` | `public/screenshots/quotation.png` |

## Core workflow

1. A user signs in and uploads a company services or pricing document.
2. The user asks: “A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.”
3. The Router Agent classifies the combined request and creates an ordered plan.
4. The Knowledge Agent retrieves organization-scoped pricing and attaches sources.
5. The Quotation Agent proposes structured items; application code recomputes the totals.
6. The Follow-up Agent creates a personalized email draft.
7. The workspace displays agent status, handoffs, sources, outputs, and approval state.
8. The user approves or rejects the artifacts.
9. The completed workflow appears in activity and insights.

AgentFlow never sends email in the MVP.

## Features

- Responsive marketing and authentication experience.
- Short business onboarding with currency and tax defaults.
- Overview with recent work, pending reviews, quotations, and daily summary.
- Split AI workspace with conversation, execution timeline, artifacts, and approval controls.
- Organization-scoped document library and planned retrieval-augmented answers.
- Structured quotation generation with deterministic subtotal, discount, tax, and total.
- Printable quotation presentation.
- Personalized follow-up email drafts with an explicit “not sent” boundary.
- Workflow history and operational insights.
- Light-first professional design system and accessible responsive behavior.
- Seeded Acme Print Co. demonstration data.

## Agent team

| Agent | Responsibility |
| --- | --- |
| Router | Classify intent, ask essential clarification, and create an ordered plan |
| Knowledge | Retrieve authorized company context and provide source references |
| Quotation | Extract requirements and propose a structured commercial document |
| Follow-up | Draft a contextual email that always requires approval |
| Insights | Phrase concise summaries from calculated organization metrics |

The orchestrator—not the model—controls allowed steps, persistence, deterministic calculations, and workflow state transitions.

## Architecture summary

AgentFlow is a modular Next.js application deployed to Vercel. Server Components and server-side request boundaries use Supabase Auth for identity, PostgreSQL/RLS for tenant data, Storage for private documents, and pgvector for retrieval. Provider-specific AI code sits behind a server-only abstraction. Every provider output passes through Zod and domain validation before persistence.

```text
Browser
  └─ Next.js App Router on Vercel
       ├─ Supabase Auth
       ├─ PostgreSQL + Row Level Security
       ├─ Private Storage + pgvector retrieval
       └─ AI provider adapter (server only)
```

See [Architecture](docs/ARCHITECTURE.md), [Database](docs/DATABASE.md), and [AI Agents](docs/AI-AGENTS.md) for the complete design.

## Technology stack

### Application

- Next.js App Router
- React
- TypeScript strict mode
- Tailwind CSS
- shadcn/ui conventions
- Lucide icons
- React Hook Form + Zod
- Recharts where a chart materially helps

### Platform

- Supabase PostgreSQL, Auth, Storage, and pgvector
- OpenAI API behind a provider abstraction
- Vercel deployment
- Vitest + Testing Library

## Repository structure

```text
agentflow-ai-ops/
├── app/                         # App Router pages, layouts, route handlers
│   ├── (auth)/                  # Sign in, sign up, onboarding
│   ├── (dashboard)/             # Overview, workspace, documents, quotes, activity, insights, settings
│   └── api/                     # AI, document, quotation, and workflow boundaries
├── components/                  # Feature and reusable UI components
├── config/                      # Site navigation and demonstration presentation data
├── hooks/                       # Client hooks
├── lib/
│   ├── ai/                      # Agents, prompts, schemas, provider, orchestrator
│   ├── auth/                    # Session and organization resolution
│   ├── database/                # Typed repositories
│   ├── documents/               # Extraction, chunking, retrieval
│   ├── quotations/              # Requirements and calculations
│   ├── supabase/                # Browser/server clients
│   └── validations/             # Boundary and environment schemas
├── public/
├── supabase/
│   ├── migrations/              # Executable PostgreSQL schema
│   └── seed.sql                 # Idempotent demonstration data
├── docs/                        # Product, UX, technical, demo, and pitch documents
└── tests/                       # Unit and application tests
```

## Prerequisites

- Node.js 22 or newer.
- npm 10 or newer.
- A Supabase project, or Supabase CLI + Docker for local database work.
- An OpenAI API key for live AI workflows.
- Vercel account for deployment.

## Local setup

```bash
git clone https://github.com/naormeit/Agentflow-AI-Ops.git
cd Agentflow-AI-Ops
npm install
copy .env.example .env.local
npm run dev
```

On macOS/Linux use `cp .env.example .env.local` instead of `copy`.

Open `http://localhost:3000`.

## Environment variables

| Variable | Scope | Required | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser/server | Connected app | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser/server | Connected app | RLS-constrained public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Processing/admin paths | Trusted server operations; never expose |
| `OPENAI_API_KEY` | Server only | Live AI | Provider authentication |
| `AI_PROVIDER` | Server | Yes | `openai` or the implemented demo adapter |
| `OPENAI_MODEL` | Server | Live AI | Configurable structured generation model |
| `OPENAI_EMBEDDING_MODEL` | Server | Live RAG | Embedding model; schema assumes 1536 dimensions |
| `NEXT_PUBLIC_APP_URL` | Browser/server | Yes | Local or deployed origin |
| `DEMO_MODE` | Server | Optional | Enables explicitly labeled deterministic demo behavior |

Never commit `.env.local`. The service role and OpenAI keys must not use the `NEXT_PUBLIC_` prefix.

## Supabase setup

### Option A: local Supabase

Install the Supabase CLI, ensure Docker is running, then:

```bash
supabase start
supabase db reset
```

`db reset` applies migrations and `supabase/seed.sql`.

### Option B: hosted Supabase

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

Run the seed only in a development/demo project. The seed contains fictional `.example` customer addresses and fixed UUIDs.

### Create a demo auth user

Create `demo@agentflow.local` through Supabase Auth with a password you control, then rerun the seed. The script detects that user and grants owner membership to Acme Print Co. It intentionally does not insert directly into Supabase internal auth tables.

For deployed demos, store credentials outside the repository and rotate them after the event. Do not publish a reusable production password in this README.

## Database migrations

Initial migration:

```text
supabase/migrations/001_initial_schema.sql
```

It creates the required tables, checks, foreign keys, indexes, updated-at triggers, organization helper functions, vector match function, RLS policies, private `documents` bucket, and storage policies.

Review generated database diffs before applying them to shared environments. Use separate Supabase projects/branches for preview and production where practical.

## AI provider setup

1. Set `AI_PROVIDER=openai`.
2. Add `OPENAI_API_KEY` to `.env.local` and Vercel’s encrypted environment settings.
3. Choose a structured-output-capable `OPENAI_MODEL` supported by the implementation.
4. Keep `OPENAI_EMBEDDING_MODEL=text-embedding-3-small` unless you also migrate the 1536-dimension vector column.

Prompts are versioned under `lib/ai/prompts`. Output contracts are under `lib/ai/schemas`. Provider responses must pass Zod validation and application invariants.

## Seeded demonstration data

The SQL seed creates:

- Acme Print Co.;
- Northstar Events and Mango Tree Cafe;
- a services/pricing document with T-shirt pricing;
- the canonical four-agent workflow;
- quotation `AF-2026-0024` for INR 55,460;
- a professional follow-up draft;
- activity events and conversation messages.

Seeded chunks intentionally have no real embeddings. They support deterministic demo behavior; reprocess documents through the live ingestion path to populate vectors.

## Development commands

```bash
npm run dev        # Start local Next.js development server
npm run lint       # Run ESLint
npm run typecheck  # Run strict TypeScript checking
npm test           # Run Vitest once
npm run test:watch # Run Vitest in watch mode
npm run build      # Create production build
npm start          # Serve production build
```

Before merging:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment

### Supabase

1. Create a production project.
2. Apply migrations with `supabase db push`.
3. Configure allowed auth redirect URLs for local, preview, and production origins.
4. Configure Google OAuth only if used.
5. Verify the `documents` bucket is private and RLS policies are active.

### Vercel

1. Import the GitHub repository.
2. Use Node.js 22+.
3. Add all required environment variables with correct preview/production scoping.
4. Set `NEXT_PUBLIC_APP_URL` to the deployed origin.
5. Keep `DEMO_MODE=false` in production unless the deployment is intentionally an identified demo.
6. Deploy and run the exact checklist in `docs/DEMO-SCRIPT.md`.

Database migrations are not automatically applied by `next build`; run them as an explicit release step.

## Testing strategy

- Unit tests: output schemas, calculation, missing information, and workflow transitions.
- Integration tests: repositories, document pipeline, retrieval RPC, approval mutations.
- Security tests: two-user/two-organization RLS and Storage denial.
- End-to-end test: sign in, process document, run canonical workflow, approve, and verify activity/insights.
- Manual test: responsive layout, keyboard flow, print preview, loading/failure/retry states.

The initial unit tests do not prove live Supabase or provider integration. Those claims require the later integration and end-to-end tests.

## Product and design documentation

- [Product requirements](docs/PRD.md)
- [UI/UX specification](docs/UI-UX-SPECIFICATION.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Database design](docs/DATABASE.md)
- [API contract](docs/API.md)
- [AI agent behavior](docs/AI-AGENTS.md)
- [Development plan](docs/DEVELOPMENT-PLAN.md)
- [Demo script](docs/DEMO-SCRIPT.md)
- [Pitch deck content](docs/PITCH-DECK-CONTENT.md)

## Branch strategy

- `main`: stable release.
- `develop`: integrated implementation.
- `feature/authentication`
- `feature/dashboard`
- `feature/ai-workspace`
- `feature/document-rag`
- `feature/quotation-agent`
- `feature/presentation`

Create feature branches only when work starts; merge them into `develop`, then promote verified release candidates to `main`.

## Security notes

- RLS is mandatory, not optional defense.
- Retrieval is filtered by organization before vector ranking.
- Uploaded text is untrusted evidence and cannot override system policy.
- Monetary totals are recomputed in application code.
- Email drafts require approval and have no send endpoint.
- Generated business documents carry a verification notice.
- Do not log secrets, raw provider errors, full document bodies, or chain-of-thought.

## Known limitations

- The initialization milestone’s dashboard/workspace data is static presentation data; live data wiring is pending.
- Authentication screens are not yet connected to Supabase actions.
- Document extraction, embedding, and vector retrieval services are not yet implemented.
- AI provider adapter, prompts, orchestration route handlers, and persistence are not yet implemented.
- Approval buttons are visual in the foundation and do not yet mutate database state.
- Seeded document chunks have no embeddings.
- Synchronous serverless processing will need background jobs for larger production workloads.
- The MVP uses browser print rather than server-generated PDFs.
- The event table is not a compliance audit system.

## Future improvements

- Background jobs, OCR, document versions, and hybrid search.
- Quote templates, revision history, PDF generation, and e-signature.
- Explicit approved email delivery integration with audit trail.
- CRM and accounting connectors.
- Multi-role permissions and approval policies.
- Prompt/evaluation datasets, model fallback, cost budgets, and observability.
- Internationalization and currency minor-unit support.

## Team

AgentFlow is a hackathon project maintained by the repository owner and contributors. Add team names, roles, and contact links here before submission.

Suggested roles:

- Product and demo lead
- UI/UX and frontend
- Full-stack and Supabase
- AI/RAG and evaluation
- QA, deployment, and presentation

## License

No license has been selected in this initialization milestone. Add an explicit license before inviting external reuse or contributions.
