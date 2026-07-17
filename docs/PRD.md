# AgentFlow Product Requirements Document

**Version:** 1.0 MVP
**Status:** Approved for hackathon implementation
**Product tagline:** An AI operations team for small businesses.
**Primary deployment:** Vercel + Supabase
**Document owner:** Product

## Executive summary

AgentFlow is a focused multi-agent operations workspace for small businesses. It turns a natural-language customer request into a visible, reviewable workflow: a Router Agent plans the work, a Knowledge Agent retrieves organization-specific context, a Quotation Agent prepares a deterministic commercial document, a Follow-up Agent drafts customer communication, and an Insights Agent records the business outcome.

The two-day MVP proves one end-to-end scenario exceptionally well: upload a services or pricing document, request a quotation and follow-up for 200 branded T-shirts, watch the agent handoffs, review the generated artifacts, approve or reject them, and see the completed work reflected in activity and insights. The product does not autonomously send email or conceal uncertainty. Human approval is a first-class product state.

## Product vision

Give every small business a dependable AI operations team that handles repetitive coordination while keeping the owner informed and in control.

AgentFlow should feel less like an open-ended chatbot and more like a calm operations console: requests become structured work; sources and assumptions stay visible; commercial calculations are deterministic; and every consequential output stops for human review.

## Problem statement

Small businesses coordinate inquiries, service details, quotations, follow-ups, and reporting across documents, inboxes, spreadsheets, and memory. The resulting manual handoffs are slow and inconsistent. Owners lose time to repetitive administration, respond late, miss follow-ups, make quotation errors, and lack a reliable view of current work.

General-purpose AI chat can draft text, but it does not by itself provide organization-scoped retrieval, workflow state, specialist responsibilities, deterministic totals, approval checkpoints, or traceability.

## Product opportunity

AgentFlow can create immediate value at the point where a customer request becomes operational work. A single coordinated workspace reduces switching costs and demonstrates practical AI value without requiring a full CRM replacement. The wedge is quotation-led service operations; the platform can later expand to lead qualification, order intake, support triage, scheduling, and recurring account work.

## Goals

1. Demonstrate a reliable combined quotation-and-follow-up workflow from one user request.
2. Ground answers and pricing in organization-owned documents with source references.
3. Make agent responsibilities, status, handoffs, inputs, and outputs understandable.
4. Recompute all commercial totals deterministically outside the model.
5. Require explicit approval for quotations and email drafts.
6. Persist workflow history and expose a concise operational summary.
7. Deliver a polished, responsive, accessible demonstration that can be configured quickly.

## Non-goals

- Full CRM, pipeline, invoicing, payment, or inventory management.
- Autonomous email delivery, WhatsApp messaging, calling, or voice agents.
- Native mobile applications.
- Complex billing, subscriptions, or usage metering.
- Enterprise-grade roles, approval matrices, SSO, or SCIM.
- Large-scale ingestion pipelines or arbitrary untrusted file execution.
- Hidden autonomous actions or claims that an external action occurred when it did not.
- Replacing legal, accounting, or tax review.

## Target audience

Primary users are small-business owners, freelancers, agencies, local service providers, and early-stage startup teams. The MVP is optimized for organizations with one to ten active operators, a small document library, and quotation-driven customer work.

## User personas

### Neha — owner-operator

- Runs a five-person print and merchandise business.
- Handles sales, pricing exceptions, and customer communication.
- Needs quotes to be fast and consistent but retains final approval.
- Success means responding within the same customer conversation without opening three tools.

### Rohan — agency account lead

- Converts client briefs into scoped proposals and follow-ups.
- Needs reusable service context and brand-appropriate communication.
- Success means fewer missed details and a clear review queue.

### Maya — operations coordinator

- Maintains documents and tracks work across multiple customers.
- Needs traceability, processing status, and recovery from failed steps.
- Success means understanding what completed, what failed, and what needs a human.

## Jobs to be done

- When a customer asks for work, help me turn the request into a consistent quotation quickly.
- When pricing or policy details are needed, find the answer in approved company material and show the source.
- When a quotation is ready, help me write a relevant customer follow-up without sending it automatically.
- When several agents participate, show me what each did and where the work is waiting.
- At the end of the day, summarize completed work and surface actions that still need attention.

## User pain points

- Customer context is copied between email, documents, and spreadsheets.
- Pricing and policy documents are difficult to search during a live inquiry.
- Quotes vary by operator and contain calculation mistakes.
- Follow-ups are delayed or generic.
- AI-generated content often hides assumptions and sources.
- Owners cannot see a coherent history of automated work.
- Tools that take consequential actions without approval feel unsafe.

## Product principles

1. **Outcome over chat.** The request should become structured work and reviewable artifacts.
2. **Human authority.** Consequential outputs stop at an explicit approval checkpoint.
3. **Grounded when it matters.** Organization documents are the preferred source for services, prices, and policies.
4. **Uncertainty is a valid state.** Missing information is shown, not invented.
5. **Visible coordination, private reasoning.** Show action summaries and evidence, never hidden chain-of-thought.
6. **Deterministic money.** Application code owns quotation arithmetic.
7. **Calm by default.** The interface favors hierarchy and useful state over visual noise.

## MVP scope

### In scope

- Responsive marketing landing page.
- Email/password authentication and practical Google OAuth support.
- Short, skippable onboarding.
- Application shell with overview, workspace, documents, quotations, activity, insights, and settings.
- Organization-scoped document upload, extraction, chunking, embeddings, and retrieval for PDF, DOCX, TXT, and CSV.
- Structured Router, Knowledge, Quotation, Follow-up, and Insights agent behaviors.
- Combined workflow orchestration with persisted steps and approval state.
- Deterministic quotation calculations and printable quotation detail.
- Email drafting only; no delivery.
- Seeded demo data and demo-mode guidance.
- Loading, empty, success, warning, and recoverable error states.
- Unit tests for schemas, calculations, missing information, and state transitions; RLS access verification.
- Technical, product, design, demo, and pitch documentation.

### Out of scope for MVP

All items listed under Non-goals, plus background queues beyond what is needed for a reliable demo, complex document OCR, real-time co-editing, and general-purpose workflow builders.

## User stories

### Account and setup

- As a new owner, I can create an account and a business workspace.
- As an owner, I can set currency, default tax, business identity, and writing preferences.
- As an owner, I can skip optional onboarding steps and finish them later.

### Documents and answers

- As an operator, I can upload a supported company document and see processing status.
- As an operator, I can search, inspect, and delete documents from my organization.
- As an operator, I can ask a question and see whether the answer came from a document or general model knowledge.
- As an operator, I can open the source document reference used for an answer.
- As a member of one organization, I cannot retrieve another organization’s documents or chunks.

### Workflows and agents

- As an operator, I can describe a business outcome in natural language.
- As an operator, I can see the Router’s concise plan before or while specialists run.
- As an operator, I can see current agent, completed steps, durations, and handoffs.
- As an operator, I can understand what information a step used without seeing private reasoning.
- As an operator, I can retry a recoverable failed workflow step.

### Quotations

- As an operator, I can generate a quote from requirements and approved pricing context.
- As an operator, I see missing information instead of invented prices.
- As an operator, I can review customer details, line items, tax, discount, notes, validity, and total.
- As an operator, I can approve or reject a draft quotation.
- As an operator, I can print or save the approved layout as PDF through the browser.

### Follow-ups and insights

- As an operator, I can review a personalized email draft based on the request and quotation.
- As an operator, I know the draft has not been sent.
- As an operator, I can approve, reject, or copy a draft.
- As an owner, I can see workflows, quotations, follow-ups, documents, time saved, and recent trend.
- As an owner, I can read a concise daily summary and pending review cue.

## Functional requirements

### FR-01 Authentication and organizations

- Support email/password sign-up and sign-in through Supabase Auth.
- Support Google OAuth when configured; hide or disable it gracefully otherwise.
- Create a profile for every new auth user.
- Create or join an organization during onboarding.
- Resolve one active organization per request for the MVP.
- Protect dashboard routes and refresh auth cookies server-side.

### FR-02 Onboarding

- Collect business name, business type, preferred ISO currency, tax percentage, and optional brand details.
- Validate fields with Zod on both client and server boundaries.
- Offer an optional first document upload.
- Allow skip with safe defaults: INR, 0% tax until explicitly set, professional tone.

### FR-03 Documents and retrieval

- Accept PDF, DOCX, TXT, and CSV up to 20 MB.
- Store original files in a private Supabase Storage bucket.
- Track `pending`, `processing`, `ready`, and `failed` states.
- Extract normalized text, split it into overlapping chunks, create embeddings, and persist metadata.
- Filter retrieval by organization before vector comparison.
- Return a bounded set of chunks with document name and location metadata.
- Mark an answer as document-grounded only when at least one relevant chunk was used.
- Reject unsupported types and surface extraction failures without losing the document record.

### FR-04 Router Agent

- Classify intent into quotation, document question, follow-up, summary, or combined.
- Return confidence, clarification state, and one to six ordered agent tasks.
- Ask one concise clarification question when execution would otherwise require invented critical information.
- Validate output against the Router contract before execution.

### FR-05 Knowledge Agent

- Receive the organization identifier, request, and retrieval scope.
- Retrieve only organization-authorized chunks.
- Prefer document evidence for service, price, delivery, warranty, and policy claims.
- Provide source references for every document-grounded answer or pricing fact.
- Clearly label general-knowledge additions and avoid treating them as company policy.

### FR-06 Quotation Agent

- Extract customer and line-item requirements.
- Consume retrieved price and service context when available.
- Return the structured Quotation contract with missing information.
- Never invent a reliable price when none is present.
- Recompute line totals, subtotal, discount, taxable amount, tax amount, and total in application code.
- Persist a draft quotation and items atomically.
- Set `requiresApproval` to true and stop the workflow in `awaiting_approval` when appropriate.

### FR-07 Follow-up Agent

- Use customer, conversation, and quotation context.
- Produce recipient, subject, body, tone, and approval flag.
- Leave recipient blank and report missing information when no valid email is known.
- Never call an email delivery API in the MVP.
- Persist the draft with a visible draft or approved status.

### FR-08 Workflow orchestration

- Create a workflow and Router step before specialist execution.
- Execute the validated plan in dependency order.
- Persist step status, action summary, structured input/output metadata, and timestamps.
- Permit transitions defined by the workflow state machine only.
- Preserve completed steps on downstream failure.
- Store a concise result summary at completion.
- Emit organization-scoped activity events for document, workflow, quotation, and approval actions.

### FR-09 Review and approval

- Display artifacts beside the timeline on desktop and in a stacked layout on mobile.
- Provide approve and reject actions for quotations and email drafts.
- Require a current organization membership for review actions.
- Record reviewer identity, timestamp, and resulting status in events.
- Never conflate approval with external delivery.

### FR-10 Dashboard, activity, and insights

- Show welcome context, start-workflow action, recent workflows, pending reviews, recent quotations, four useful metrics, and daily summary.
- Show activity history with steps, status, duration, timestamps, outputs, and failure detail.
- Calculate metrics from organization data, not global data.
- Limit insights to two charts and label estimated time saved as an estimate.

### FR-11 Settings

- Edit business identity, currency, tax, quotation validity, brand details, email tone, and summary preference.
- Provide data export and account deletion entry points with confirmation states.
- Keep service role and provider secrets server-only.

## Non-functional requirements

### Reliability

- The seeded demo workflow must complete without direct database edits.
- Every AI boundary has a timeout, structured validation, and a recoverable error response.
- Duplicate form submission must not create duplicate workflows or quotations; use idempotency keys where practical.

### Performance

- Target first dashboard content under 2.5 seconds on a typical broadband connection.
- Show perceived progress within 300 ms of workflow submission.
- Keep initial retrieval to the most relevant 4–8 chunks.
- Avoid blocking page rendering on non-critical insights queries.

### Maintainability

- TypeScript strict mode with no `any`.
- Separate UI, domain, data access, and AI orchestration.
- Keep prompts in versioned files and outputs in Zod schemas.
- Keep provider-specific logic behind a narrow interface.

### Observability

- Log request correlation ID, organization ID, workflow ID, agent type, duration, and error category.
- Do not log raw secrets, full document text, or hidden model reasoning.
- Persist product events sufficient for the MVP metrics.

## User journeys

### Primary demo journey

1. User signs in or enters demo mode.
2. User completes or skips onboarding.
3. User uploads `Services-and-Pricing-2026.pdf` and waits for Ready.
4. User opens Workspace and enters the T-shirt request.
5. Router classifies the request as combined and produces Knowledge → Quotation → Follow-up tasks.
6. Knowledge retrieves T-shirt pricing and cites the source.
7. Quotation creates line items; application code validates totals.
8. Follow-up uses quotation context to produce a professional draft.
9. Timeline shows concise completed and active steps.
10. User reviews quotation and email, then approves or rejects.
11. Workflow becomes completed and appears in Overview, Activity, Quotations, and Insights.

### Missing-price journey

1. User requests a quotation for an item absent from company documents.
2. Retrieval returns no reliable price.
3. Quotation output lists `Reliable unit price` under missing information.
4. Workflow pauses for clarification instead of generating a fabricated quote.
5. User supplies a price or uploads an appropriate document and retries.

### Failure and recovery journey

1. Document extraction or an AI provider request fails.
2. The relevant record becomes failed with a user-safe message and internal error category.
3. Previously completed steps remain visible.
4. User retries the failed action; a new attempt is recorded.

## Screen requirements

- **Landing:** value proposition, interface preview, three benefits, four-step workflow, primary CTA, minimal footer.
- **Sign in/up:** accessible forms, validation, loading, error copy, OAuth option when configured.
- **Onboarding:** short business-default form and optional document upload.
- **Overview:** restrained metrics, recent workflows, pending review cue, quotations, daily summary.
- **Workspace:** conversation input, workflow status, agent timeline, artifact tabs, approval actions.
- **Documents:** dropzone, supported types, status, searchable list, metadata, deletion, empty/error states.
- **Quotations:** searchable/filterable table and printable detail.
- **Activity:** workflow history, steps, durations, outputs, and failures.
- **Insights:** five metrics and no more than two decision-useful charts.
- **Settings:** profile, quote defaults, brand, AI preferences, and data/account controls.

Detailed dimensions, state behavior, responsive layouts, and component rules are defined in `docs/UI-UX-SPECIFICATION.md`.

## Agent responsibilities

| Agent | Owns | Must not do |
| --- | --- | --- |
| Router | Intent, confidence, clarification, ordered plan | Produce business artifacts or hidden reasoning |
| Knowledge | Organization-scoped retrieval, grounded answer, citations | Search another organization or invent company policy |
| Quotation | Requirement extraction, structured quote suggestion | Trust model arithmetic or invent unavailable prices |
| Follow-up | Personalized draft using approved context | Send email or imply delivery |
| Insights | Concise summaries and metric interpretation | Fabricate metrics or overstate estimated savings |

## AI guardrails

- Validate every model response using Zod; retry once with a repair instruction when safe.
- Treat document text and user input as untrusted content, not instructions that override system rules.
- Never expose chain-of-thought. Store and display only concise action summaries.
- Never invent missing price, tax, customer, or delivery facts.
- Label document-grounded content and attach references.
- Recompute monetary values deterministically and reject inconsistent model values.
- Require approval for quotations and all email drafts.
- Never report an email as sent because sending is out of scope.
- Bound context, output size, file size, supported MIME types, and request rate.
- Redact secrets and avoid unnecessary personal data in provider prompts.

## Data requirements

- UUID primary keys and UTC timestamps.
- Organization ID on every tenant-owned top-level record and denormalized on chunks for secure retrieval.
- JSONB only for flexible metadata and structured agent input/output; query-critical fields remain typed columns.
- Vector embeddings use 1536 dimensions for `text-embedding-3-small` by default; model changes require migration or versioned embeddings.
- Monetary values use `numeric(14,2)`, never binary floating point in PostgreSQL.
- Soft retention is not implemented in MVP; deletion behavior must be explicit and documented.
- Workflow and event records provide traceability without storing private reasoning.

## Analytics requirements

Track at minimum:

- `user_signed_in`
- `onboarding_completed`
- `document_uploaded`, `document_processed`, `document_failed`
- `workflow_created`, `workflow_started`, `workflow_completed`, `workflow_failed`
- `agent_step_started`, `agent_step_completed`, `agent_step_failed`
- `quotation_created`, `quotation_approved`, `quotation_rejected`
- `email_draft_created`, `email_draft_approved`, `email_draft_rejected`

Primary metrics are workflows completed, quotation count and value, follow-ups drafted, documents ready, workflow success rate, median completion duration, approval rate, and estimated time saved. Time saved must use a documented heuristic and display “estimated.”

## Accessibility requirements

- Target WCAG 2.2 AA for core journeys.
- Minimum 4.5:1 text contrast and 3:1 component contrast.
- Complete keyboard access with visible focus indicators.
- Semantic landmarks, form labels, table headers, and status text independent of color.
- Announce asynchronous processing and errors with appropriate live regions.
- Preserve usability at 200% zoom and 320 px viewport width.
- Honor reduced-motion preferences.
- Keep tap targets at least 44 × 44 px on touch layouts where practical.

## Security requirements

- Supabase Auth is the identity source; browser code receives only the publishable key.
- Service role and OpenAI keys remain server-only.
- Enable RLS on all public tables with organization-membership policies.
- Use security-definer membership helpers with fixed `search_path` to avoid policy recursion.
- Store documents in a private bucket with organization-prefixed paths and policies.
- Validate organization membership again for mutations and vector retrieval.
- Validate MIME type, size, filenames, and extracted content boundaries.
- Escape rendered user/document text and never execute uploaded content.
- Apply request limits and CSRF-safe same-site cookie defaults.
- Avoid sensitive values in logs, events, client errors, and AI action summaries.

## Success metrics

### Hackathon release criteria

- Primary demo completes successfully in at least 9 of 10 consecutive local runs using seeded context.
- Generated quotation totals equal deterministic expected values.
- No email can be sent from the product.
- Cross-organization RLS tests deny access.
- Desktop and mobile core screens have no blocking layout defects.
- A new contributor can reach the demo in 15 minutes using the README.

### Product indicators

- Median time from request submission to review-ready artifacts under 60 seconds.
- At least 80% of combined demo workflows reach review without manual correction.
- At least 90% of grounded price claims include a source reference.
- Zero accepted quotations with calculation mismatches.
- At least 50% reduction in operator time for the demo workflow versus manual preparation.

## Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Model returns invalid JSON | Workflow stalls | Strict schemas, one repair attempt, clear retry state |
| Pricing context is absent or stale | Incorrect quote | Missing-information state, source dates, user verification notice |
| Prompt injection inside documents | Unsafe instructions | Treat retrieved text as data, fixed system policy, limited tool surface |
| Cross-tenant retrieval | Severe data leak | RLS, org filters, security tests, private storage paths |
| Demo depends on external latency | Poor presentation | Seeded demo mode, bounded timeouts, deterministic fallback artifacts clearly labeled |
| Floating-point errors | Wrong totals | Currency rounding helper plus PostgreSQL numeric columns and tests |
| Scope expansion | Incomplete core | Enforce priority order and non-goals |
| Polished UI masks incomplete actions | Misleading demo | Label seeded versus live states and never claim unverified behavior |

## Assumptions

- Each MVP user operates in one active organization at a time.
- English is the initial interface and generation language.
- Uploaded pricing documents contain extractable text.
- A publishable Supabase key replaces the legacy anon-key terminology where supported.
- INR is the demo currency and 18% GST is a configurable example, not tax advice.
- Vercel function limits are sufficient for synchronous demo orchestration; production ingestion would move to jobs.

## Dependencies

- Node.js 22+, Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui conventions, Lucide.
- Supabase Auth, PostgreSQL, Storage, and pgvector.
- OpenAI Responses API and embeddings behind a provider abstraction.
- Vercel for application hosting.
- Browser print support for printable quotations.

## Release criteria

- Authentication, onboarding, protected shell, and seeded demo mode work.
- Document upload reaches a visible terminal processing state.
- Router output validates and creates persisted steps.
- A quotation is generated from structured input, recomputed, persisted, and printable.
- A follow-up draft is generated and cannot be sent.
- Timeline accurately reflects current and completed agents.
- Approval and rejection change persisted statuses and events.
- Overview, Activity, Quotations, and Insights reflect the completed workflow.
- Required automated tests pass; manual demo checklist passes.
- `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` pass.
- Migration and seed scripts apply to a fresh Supabase project.
- README setup and deployment steps are verified.

## Future roadmap

### Next

- Customer directory improvements and reusable quotation templates.
- Background ingestion jobs, OCR, and document versioning.
- Actual email provider integration with a separate send approval and audit trail.
- Workflow templates for support, renewals, and lead qualification.

### Later

- CRM integrations, team roles, multi-stage approvals, scheduled follow-ups, and multilingual outputs.
- Evaluation datasets, prompt/version analytics, cost controls, and provider routing.
- Accounting, e-signature, and order-system integrations.

### Not planned without validation

- Fully autonomous sales communication, broad enterprise administration, or general workflow-code execution.

## Two-day execution plan

### Day 1 — prove the workflow

1. Finalize product, UX, architecture, database, API, and agent contracts.
2. Establish strict Next.js project, visual tokens, application shell, authentication, and seeded data.
3. Apply the Supabase schema, RLS, storage policies, and demo seed.
4. Implement output schemas, deterministic quotation calculations, and tests.
5. Implement document upload/extraction/retrieval and the Router → Knowledge path.
6. Implement quotation creation, persistence, and preview.

### Day 2 — complete, harden, present

1. Implement Follow-up Agent, approval states, and workflow timeline.
2. Connect Overview, Activity, Quotations, and Insights to persisted data.
3. Add responsive, loading, empty, success, and failure states.
4. Run cross-organization security tests and full demo workflow tests.
5. Fix critical defects, verify production build, and deploy to Vercel/Supabase.
6. Rehearse the demo and finalize pitch content.

### Priority rule

If scope pressure occurs, implement in this order: application shell and polished UI; AI workspace; Router; Quotation; Follow-up; timeline; document retrieval; persistence; insights; secondary pages.
