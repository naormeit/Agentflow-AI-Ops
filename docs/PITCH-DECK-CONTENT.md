# AgentFlow Pitch Deck Content

## Slide 1 — Title

**AgentFlow**
An AI operations team for small businesses.

**One-line pitch:** Turn customer requests into grounded quotations, personalized follow-ups, and visible completed workflows.

Visual: the real AgentFlow workspace with agent timeline and quotation preview.

## Slide 2 — The problem

Small businesses run customer operations across inboxes, documents, spreadsheets, and memory.

- Responses are slow.
- Follow-ups get missed.
- Quotations vary and contain errors.
- Owners repeat administrative work.
- No one can see the full workflow.

Speaker note: A single customer request can require searching a price list, calculating a quote, writing an email, and recording what happened.

## Slide 3 — The product insight

**Small businesses do not need another blank chatbot. They need coordinated work.**

AgentFlow converts an outcome request into a bounded plan, routes it to specialist agents, and pauses for human approval at consequential moments.

Visual: Request → Router → Knowledge → Quotation → Follow-up → Approval.

## Slide 4 — Meet the AI operations team

- **Router Agent:** understands intent and creates the execution plan.
- **Knowledge Agent:** retrieves organization documents and cites sources.
- **Quotation Agent:** structures the quote; application code verifies the money.
- **Follow-up Agent:** drafts customer communication but never sends it.
- **Insights Agent:** summarizes completed work from real metrics.

Speaker note: These are constrained responsibilities with separate contracts—not an unbounded autonomous loop.

## Slide 5 — The hero workflow

> “A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.”

AgentFlow:

1. Finds INR 240 unit pricing, INR 2,000 setup, 6% volume discount, and delivery terms in the uploaded document.
2. Calculates INR 55,460 including configured tax.
3. Creates a professional customer email draft.
4. Shows every agent handoff and source.
5. Waits for approval.

Visual: real quotation and timeline screenshots.

## Slide 6 — Trust is a product feature

- Organization-scoped retrieval and private storage.
- Source references for document-grounded claims.
- Missing information instead of invented prices.
- Zod-validated structured model output.
- Deterministic quotation calculations.
- No chain-of-thought exposure.
- No autonomous email sending.
- Persisted workflow steps and approval events.

Headline: **Fast enough to help. Controlled enough to trust.**

## Slide 7 — Designed for daily operations

The workspace is deliberately calm:

- one primary workflow action;
- visible active agent and concise task summary;
- artifact review beside execution state;
- approval where the decision happens;
- useful metrics without dashboard clutter;
- responsive and keyboard-accessible.

Visual: overview, workspace, and mobile frames.

## Slide 8 — Architecture

**Frontend and orchestration:** Next.js App Router + TypeScript
**Design system:** Tailwind CSS + shadcn/ui patterns + Lucide
**Identity and data:** Supabase Auth + PostgreSQL + RLS
**Documents:** Private Storage + extraction + pgvector retrieval
**AI:** Provider abstraction + structured outputs + versioned prompts
**Deployment:** Vercel + Supabase

Speaker note: The modular monolith keeps the two-day build reliable while preserving boundaries for queues and integrations later.

## Slide 9 — Who it serves

Initial users:

- local service and merchandise businesses;
- freelancers and agencies;
- early-stage startup operations teams;
- any small team that turns inquiries into scoped, priced work.

Wedge: quotation-led service operations.
Expansion: support triage, renewals, lead qualification, scheduling, and approved outbound actions.

## Slide 10 — Business value

AgentFlow aims to improve:

- request-to-quote time;
- quotation consistency and calculation accuracy;
- follow-up completion;
- visibility into pending work;
- estimated operator time saved.

MVP proof target: complete the canonical workflow in under one minute with 100% deterministic total agreement and zero false “sent” claims.

Do not present seeded metrics as customer traction. Label demo/target values clearly.

## Slide 11 — What we intentionally did not build

- Full CRM.
- Billing and invoicing platform.
- WhatsApp or voice automation.
- Complex enterprise permissions.
- Autonomous email delivery.
- Decorative AI theater.

Speaker note: The scope choice is the strategy. We completed one valuable workflow with strong trust boundaries.

## Slide 12 — Roadmap and ask

### Next

- production background ingestion and OCR;
- reusable quotation templates and revisions;
- evaluated provider fallback and cost controls;
- customer-approved email integration with a separate send action;
- CRM/accounting connectors.

### Ask

Partner with small service businesses to validate the quotation-led workflow and measure time-to-response, approval rate, and time saved.

Closing line: **AgentFlow gives small teams the operational leverage of an AI team—without taking control away from the owner.**

## Optional 30-second pitch

Small businesses lose hours moving customer requests between documents, spreadsheets, and email. AgentFlow is an AI operations team that coordinates specialized agents to find approved company information, prepare a structured quotation, draft a personalized follow-up, and show every handoff in one workspace. Prices stay grounded, totals are recomputed in code, and nothing consequential moves without human approval. One request becomes completed, traceable operational work.
