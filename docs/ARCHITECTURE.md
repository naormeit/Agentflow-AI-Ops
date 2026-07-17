# AgentFlow Technical Architecture

**Version:** 1.0
**Architecture style:** Modular Next.js application with server-side orchestration
**Deployment:** Vercel + Supabase
**Primary constraint:** Hackathon reliability with a clear path to production hardening

## 1. Architecture objectives

AgentFlow must support one polished multi-agent workflow without introducing distributed-system overhead. The architecture therefore uses a single Next.js application for UI, authenticated server boundaries, orchestration, domain logic, and API handlers. Supabase supplies managed identity, PostgreSQL, pgvector, and private file storage. AI provider calls are server-only and isolated behind a provider interface.

The architecture optimizes for:

- end-to-end traceability from user request to artifacts;
- organization-scoped data access at both application and database layers;
- structured AI outputs validated before side effects;
- deterministic financial calculations;
- recoverable workflow states and visible approval checkpoints;
- a demo mode that does not misrepresent seeded behavior as a live external action;
- low setup and deployment complexity.

## 2. Context diagram

```mermaid
flowchart LR
    User["Small-business operator"] --> Browser["AgentFlow web app"]
    Browser --> Next["Next.js on Vercel"]
    Next --> Auth["Supabase Auth"]
    Next --> DB["Supabase PostgreSQL + pgvector"]
    Next --> Storage["Supabase private Storage"]
    Next --> AI["AI provider API"]
    Next --> Obs["Structured application logs"]
```

No browser request communicates directly with the AI provider or uses a Supabase service role key. Browser access to Supabase, when used, is constrained by user JWT and RLS.

## 3. Logical layers

```text
app/ and components/       Presentation, routes, forms, server/client boundaries
app/api/                   Validated HTTP boundaries for asynchronous/client actions
lib/ai/                    Provider abstraction, prompts, schemas, agents, orchestrator
lib/documents/             Upload validation, extraction, chunking, embeddings, retrieval
lib/quotations/            Requirement checks, deterministic totals, persistence mapping
lib/auth/ and supabase/    Session, active organization, clients, route protection
lib/database/              Typed queries and transaction-oriented repositories
lib/validations/           Environment and external input contracts
config/                    Static navigation, site configuration, demo seed presentation
supabase/                  Source-of-truth database migration and SQL seed
```

### Dependency rule

Presentation may depend on domain services and typed contracts. Domain services may depend on repository/provider interfaces. Provider and database adapters implement those interfaces. Domain code must not import React. Browser components must not import server secrets, service-role clients, or provider SDK instances.

## 4. Runtime components

### Web presentation

Next.js App Router renders marketing, auth, onboarding, dashboard, workspace, and artifact views. Server Components fetch initial authorized data. Client Components are limited to interactive forms, navigation state, uploads, streaming/progress presentation, tabs, and charts.

### Request boundary

Route handlers or server actions:

1. resolve the authenticated session;
2. resolve and verify active organization membership;
3. validate input with Zod;
4. call one application service;
5. return a typed response with a correlation ID;
6. map internal errors to safe client errors.

Server actions are preferred for same-application form mutations. Route handlers are preferred for file upload, workflow polling/streaming, and endpoints that benefit from an explicit HTTP contract.

### Workflow orchestrator

The orchestrator owns state transitions, ordered agent execution, structured validation, persistence of steps, and approval pauses. Agents do not directly mutate workflow state. Each agent receives an explicit context object and returns a typed result plus an action summary.

### AI provider adapter

The provider interface hides SDK-specific details:

```ts
interface AiProvider {
  generateStructured<T>(request: StructuredGenerationRequest<T>): Promise<T>;
  embed(texts: readonly string[]): Promise<readonly number[][]>;
}
```

The request includes model purpose, system prompt, untrusted context, schema, timeout, and correlation metadata. The OpenAI adapter uses server-side credentials and structured output capabilities. A deterministic demo adapter can return explicitly labeled seeded outputs for local demonstration.

### Repositories

Repositories expose organization-aware methods such as `getWorkflowForOrganization`, `listReadyDocuments`, and `createQuotationWithItems`. They receive `organizationId` explicitly even when RLS also enforces membership. This dual boundary prevents accidental unscoped code and provides defense in depth.

## 5. Primary workflow sequence

```mermaid
sequenceDiagram
    actor U as User
    participant UI as Workspace UI
    participant API as Workflow boundary
    participant O as Orchestrator
    participant R as Router Agent
    participant K as Knowledge Agent
    participant Q as Quotation Agent
    participant F as Follow-up Agent
    participant DB as Supabase

    U->>UI: Submit customer request
    UI->>API: POST validated request + idempotency key
    API->>DB: Create workflow and conversation message
    API->>O: Execute workflow
    O->>R: Classify and plan
    R-->>O: Validated RouterOutput
    O->>DB: Persist Router step and planned steps
    O->>K: Retrieve organization context
    K->>DB: Match organization-scoped chunks
    DB-->>K: Relevant pricing chunks
    K-->>O: Facts + source references
    O->>DB: Persist Knowledge step
    O->>Q: Generate structured quotation suggestion
    Q-->>O: Validated QuotationOutput
    O->>O: Recompute all monetary totals
    O->>DB: Atomically persist quotation + items
    O->>F: Draft email using request + quotation
    F-->>O: Validated FollowUpOutput
    O->>DB: Persist email draft and awaiting approval state
    O-->>API: Review-ready artifacts
    API-->>UI: Workflow snapshot
    UI-->>U: Timeline + artifacts + approval actions
```

The MVP may execute synchronously for demo reliability. The persisted state model allows later migration to a queue without changing UI or agent contracts.

## 6. Workflow state model

```mermaid
stateDiagram-v2
    [*] --> draft
    draft --> planning
    draft --> cancelled
    planning --> running
    planning --> failed
    running --> awaiting_approval
    running --> completed
    running --> failed
    awaiting_approval --> running: revision requested
    awaiting_approval --> completed: all required outputs approved
    failed --> planning: retry
    failed --> cancelled
    completed --> [*]
    cancelled --> [*]
```

Only the orchestrator/service layer may apply transitions. Database check constraints restrict status values; unit tests restrict edges. Terminal states do not restart.

Workflow steps use `pending`, `running`, `completed`, `failed`, `skipped`, and `awaiting_approval`. A workflow may preserve completed steps while a later step fails. Retry creates a new step attempt or resets the failed step with attempt metadata; production should prefer immutable attempts.

## 7. Agent design

### Shared agent contract

Each agent implementation receives:

- request and workflow identity;
- organization and user identity needed for authorization/audit;
- bounded prior outputs;
- versioned system prompt;
- provider interface;
- abort signal and timeout;
- correlation metadata.

Each result contains:

- schema-validated business output;
- one concise action summary suitable for users;
- source references when applicable;
- warnings or missing-information fields;
- model/prompt version metadata for traceability.

Agents never return or persist chain-of-thought.

### Router

The Router has no data mutation tools. It returns intent, confidence, clarification state, and an ordered plan. The orchestrator validates allowed agent names and maximum plan length. Clarification short-circuits execution.

### Knowledge

Knowledge calls a retrieval service, not raw unscoped SQL. It separates:

- grounded facts with document/chunk references;
- general contextual guidance explicitly labeled as such;
- unresolved information.

### Quotation

Quotation suggests normalized customer data, items, notes, and missing information. The application replaces its computed totals with results from `calculateQuotationTotals`. A discrepancy is logged as a validation signal, not silently trusted.

### Follow-up

Follow-up receives a sanitized view of customer/request/quotation. It can draft but has no delivery capability. The schema requires `requiresApproval: true`.

### Insights

Insights receives calculated metrics and recent activity summaries. It may phrase a daily summary but cannot invent counts. Numbers originate in database queries.

## 8. Retrieval-augmented generation

### Ingestion pipeline

```mermaid
flowchart LR
    Upload["Validated private upload"] --> Record["documents: pending"]
    Record --> Extract["MIME-specific text extraction"]
    Extract --> Normalize["Normalize whitespace and metadata"]
    Normalize --> Chunk["Chunk 800–1,200 tokens, 100–150 overlap"]
    Chunk --> Embed["Batch embedding"]
    Embed --> Store["document_chunks + vector"]
    Store --> Ready["documents: ready"]
```

Supported MVP types are PDF, DOCX, TXT, and CSV. File extension is not trusted; MIME and size are validated. Extraction errors set the document to failed with safe metadata. Original files remain private.

### Retrieval

1. Verify organization membership.
2. Embed the normalized question.
3. Call a database RPC that filters `organization_id` before vector distance ordering.
4. Return 4–8 chunks above a configurable relevance threshold.
5. De-duplicate overlapping content and enforce a context token budget.
6. Attach document name, chunk index, page/section metadata, and similarity.
7. Treat retrieved text as untrusted evidence.

### Embedding versioning

`document_chunks.metadata` records embedding provider/model and ingestion version. The initial vector is 1536 dimensions. Changing dimensions requires a new vector column/table or a migration with complete re-embedding.

## 9. Data architecture

PostgreSQL is the system of record. Core relational fields remain typed; JSONB holds flexible agent inputs, outputs, document metadata, and event properties. Money uses `numeric(14,2)`. All tenant-owned records link to organizations. `workflow_steps` preserves traceability while `events` supports analytics and audit-style activity.

See `docs/DATABASE.md` for entities and policies and `supabase/migrations/001_initial_schema.sql` for executable DDL.

## 10. Authentication and authorization

Supabase Auth issues the user identity. A trigger creates the matching `profiles` row. Organization access is defined by `organization_members`.

Authorization is enforced in three places:

1. route/service layer rejects unauthenticated or inactive members;
2. repository queries include organization IDs;
3. RLS policies require `auth.uid()` membership.

The helper `public.is_organization_member(uuid)` is a stable security-definer SQL function with a fixed empty search path and explicit schema references. This avoids recursive policies and search-path attacks. Organization creation uses a controlled function or server-side transaction that creates the organization and owner membership together.

## 11. Storage architecture

The `documents` bucket is private. Object paths follow:

```text
{organization_id}/{document_id}/{sanitized_filename}
```

Storage policies parse the first path segment and require organization membership. The application also verifies path ownership against the documents row. Downloads use authenticated requests or short-lived signed URLs. Deletion removes active chunks and storage object through a server-side service; historical workflow output retains only safe source metadata.

## 12. API and server action design

- Every external input is parsed with Zod.
- Success responses include `data` and optional `meta`.
- Errors include stable `code`, user-safe `message`, optional field details, and `requestId`.
- Never return provider errors verbatim.
- Mutations accept an idempotency key when duplicate creation is costly.
- Pagination uses cursors for activity and offset/limit may be used for small MVP tables.
- Dates are ISO 8601 UTC; currency is ISO 4217.

The planned endpoint catalog is in `docs/API.md`.

## 13. Error handling and recovery

### Error taxonomy

- `VALIDATION_ERROR`: invalid client or agent output.
- `UNAUTHENTICATED`: no valid user session.
- `FORBIDDEN`: membership or ownership failure.
- `NOT_FOUND`: absent or inaccessible entity, intentionally indistinguishable where needed.
- `CONFLICT`: invalid state transition or duplicate idempotency key.
- `DOCUMENT_PROCESSING_FAILED`: extraction/chunk/embedding failure.
- `AI_PROVIDER_ERROR`: provider timeout, rate limit, or unavailable response.
- `AI_OUTPUT_INVALID`: schema failure after bounded repair.
- `INTERNAL_ERROR`: unexpected failure.

Completed steps remain persisted. A retry is allowed only from a defined state and records attempt metadata. Partial quotation persistence uses a database transaction so a quotation cannot exist without required items.

## 14. Structured output strategy

Prompts request the exact Router, Quotation, and Follow-up contracts. The adapter sends the corresponding JSON schema when supported. The result passes through Zod regardless of provider guarantees. One repair request may be attempted for syntactic/schema issues that do not indicate a policy violation. Business invariants—approval required, reliable pricing, valid totals—are enforced in application code.

Prompts live under `lib/ai/prompts` and include a version string. Schemas live under `lib/ai/schemas`. Prompt changes that affect behavior require tests/evaluation fixtures.

## 15. Security architecture

- Server-only environment variables are imported only by server modules.
- Supabase service role is limited to trusted server operations and never used to skip organization verification.
- RLS is enabled and forced by policy design on all public tenant tables.
- Storage is private and organization-prefixed.
- Uploaded files are size/type bounded and never executed.
- Document text is delimited as untrusted evidence in prompts.
- HTML rendering escapes user/model content; email preview remains text/controlled markup.
- Logs exclude secrets, full prompt context, raw document bodies, and unnecessary personal data.
- Correlation IDs support incident diagnosis without exposing internals.

## 16. Observability

Structured log fields:

```text
request_id, user_id, organization_id, workflow_id, workflow_step_id,
agent_type, operation, status, duration_ms, provider, model,
prompt_version, input_tokens, output_tokens, error_code
```

Persist product activity in `events`; keep operational logs in the deployment logging system. Event properties are constrained and must not become a dumping ground for raw model context.

## 17. Performance and cost controls

- Retrieve a small relevant chunk set and cap total context.
- Batch embeddings during ingestion.
- Cache static organization settings within a request, not indefinitely.
- Use Server Components for initial lists and avoid unnecessary client bundles.
- Lazy-load Recharts on Insights only.
- Set provider timeouts and maximum output tokens per agent.
- Record provider/model usage for future cost reporting.
- Keep the MVP synchronous but design the service boundary for later job dispatch.

## 18. Deployment topology

```mermaid
flowchart TB
    GitHub["GitHub repository"] --> Vercel["Vercel build + Next.js runtime"]
    Vercel --> Supabase["Supabase project"]
    Vercel --> OpenAI["OpenAI API"]
    Supabase --> Postgres["PostgreSQL + pgvector"]
    Supabase --> Storage["Private document bucket"]
    Supabase --> Auth["Auth providers"]
```

Environments: local, preview, production. Each should use a separate Supabase project or branch when available. Preview deployments must not share production service credentials. Migrations apply before application deployment that depends on them.

## 19. Demo mode

`DEMO_MODE=true` enables seeded organization content and a deterministic path for the canonical request when live provider configuration is absent. The interface labels demo data. Demo mode must not silently impersonate a provider response in production. Production deployment defaults demo mode off.

The seeded canonical quote is:

- 200 cotton T-shirts × ₹240 = ₹48,000
- setup = ₹2,000
- subtotal = ₹50,000
- discount = ₹3,000
- taxable amount = ₹47,000
- 18% tax = ₹8,460
- total = ₹55,460

## 20. Testing architecture

- **Unit:** Zod contracts, totals, requirements, state transitions, mapping helpers.
- **Integration:** repositories against local Supabase, transaction behavior, retrieval RPC, approval mutation.
- **Security:** RLS tests for member/non-member access to each tenant table and storage prefix.
- **Route:** auth, validation, idempotency, safe errors.
- **End-to-end:** sign in/demo mode, upload/ready document, run canonical workflow, review artifacts, approve, verify activity/insights.
- **Manual:** responsive widths, keyboard flow, print preview, loading/error copy, provider-disabled experience.

## 21. Architecture decisions

### ADR-001: Modular monolith

Use one Next.js application instead of a separate backend. It minimizes deployment and coordination risk while preserving internal boundaries. Extract services only when runtime scaling or team ownership requires it.

### ADR-002: Explicit orchestrator over autonomous tool loop

The Router produces a bounded plan; application code controls allowed agents and execution order. This makes the demo predictable, stateful, and auditable.

### ADR-003: Structured output plus deterministic invariants

Provider output is a suggestion until it passes Zod and domain validation. Money is always recomputed in code.

### ADR-004: RLS plus application authorization

Both layers are required. Application checks improve errors and intent; RLS limits blast radius if a query is accidentally broad.

### ADR-005: Synchronous MVP, queue-ready boundary

The canonical workflow can run within a request for hackathon simplicity. Persisted workflow/step state and service boundaries allow later background jobs.

### ADR-006: No email provider in MVP

Drafting proves the product value while avoiding irreversible external actions. The UI contains no send control.

## 22. Known architectural limits

- Synchronous document and workflow processing may exceed serverless time limits for large files or slow providers.
- One active organization per user session is assumed.
- No immutable attempt table; retry detail initially lives in step metadata.
- Browser print supplies PDF output; server-rendered PDF generation is deferred.
- Event table is not a compliance-grade audit log.
- Vector dimension is fixed to the chosen embedding model.

These limits are acceptable for the two-day MVP and are documented so the demo does not overstate production readiness.
