# AgentFlow Development Plan

## Outcome

Ship a hackathon-ready MVP that reliably demonstrates the complete request-to-review workflow: a user uploads company pricing, asks for a quotation and follow-up, watches agent handoffs, verifies grounded and calculated outputs, approves or rejects them, and sees the completed activity reflected in operational metrics.

## Delivery principles

- Prove the canonical workflow before adding secondary capability.
- Build vertical slices that can be demonstrated and tested end to end.
- Keep AI bounded by structured contracts and deterministic domain logic.
- Preserve a functioning seeded demo path when external services are unavailable.
- Do not show a control or claim for an action the system cannot perform.
- Keep each branch focused and mergeable into `develop`; promote tested milestones to `main`.

## Branch strategy

| Branch | Purpose |
| --- | --- |
| `main` | Stable, deployable hackathon release |
| `develop` | Integrated implementation branch |
| `feature/authentication` | Supabase SSR auth, onboarding, route protection |
| `feature/dashboard` | App shell, overview, seeded data surfaces |
| `feature/ai-workspace` | Workspace composer, timeline, approvals, artifacts |
| `feature/document-rag` | Upload, extraction, chunks, embeddings, retrieval |
| `feature/quotation-agent` | Quote schema, generation, calculation, persistence, preview |
| `feature/presentation` | Responsive polish, demo, pitch, deployment verification |

Create feature branches when work begins; do not keep empty branches. Merge features into `develop` after local quality gates. Merge `develop` into `main` for verified release candidates.

## Phase 1 — foundation and decisions

### Deliverables

- Complete PRD, UI/UX specification, architecture, database, API, agent, demo, pitch, and development documentation.
- Strict Next.js + TypeScript project configuration.
- Tailwind/shadcn-aligned design tokens and reusable primitives.
- Responsive landing, auth, onboarding, dashboard shell, and seeded static screens.
- Supabase migration with tables, constraints, indexes, RLS, storage policies, functions, triggers, and seed.
- Initial Zod output schemas, deterministic calculation, state transition logic, and unit tests.

### Verification

- Dependency installation succeeds on Node 22+.
- Lint, typecheck, tests, and production build pass.
- SQL receives a structural review and applies to a fresh local Supabase project when CLI/Docker are available.
- All required repository files are present and no secrets are committed.

## Phase 2 — authentication and application shell

### Work items

1. Add environment validation and Supabase browser/server clients.
2. Implement session refresh at the framework boundary.
3. Implement email/password sign-up, sign-in, sign-out, callback, and Google OAuth capability detection.
4. Implement onboarding server action using `create_organization_with_owner`.
5. Protect dashboard routes and resolve active organization.
6. Replace shell demo identity with authorized profile/organization data.
7. Add route-level loading and auth error states.

### Tests

- Invalid auth form input.
- Authenticated and unauthenticated route behavior.
- Organization creation and membership.
- User A cannot resolve organization B.

## Phase 3 — documents and retrieval

### Work items

1. Validate file size, MIME type, and sanitized name.
2. Create private organization-prefixed upload flow.
3. Persist processing state and implement extractors for PDF, DOCX, TXT, and CSV.
4. Normalize and chunk text with page/section metadata.
5. Add embedding batches through the provider interface.
6. Persist chunks and implement authorized vector RPC calls.
7. Add document list, search, status polling, deletion, and reprocess.
8. Implement Knowledge Agent output and citation verification.

### Tests

- Unsupported and oversize file rejection.
- Extraction success/failure.
- Chunk boundaries and metadata.
- Retrieval is organization-scoped.
- Prompt-injection fixture remains evidence, not instruction.

## Phase 4 — orchestration and artifacts

### Work items

1. Implement AI provider abstraction and OpenAI adapter.
2. Add versioned prompts for Router, Knowledge, Quotation, Follow-up, and Insights.
3. Implement workflow/conversation creation with idempotency.
4. Execute Router output through validated allowed steps.
5. Persist step state, timings, summaries, sources, and safe errors.
6. Implement Quotation Agent and deterministic replacement of model totals.
7. Persist quotation/items transactionally and render printable detail.
8. Implement Follow-up Agent with no delivery capability.
9. Implement approval/rejection state transitions and events.
10. Connect the workspace timeline and artifact tabs to live workflow data.

### Tests

- Router contract and plan order.
- Missing-price clarification behavior.
- Canonical INR 55,460 calculation.
- Invalid transitions and approval races.
- Failed downstream step preserves completed steps.
- Follow-up never has `requiresApproval: false` and no send route exists.

## Phase 5 — insights, resilience, and accessibility

### Work items

1. Query recent workflows, pending reviews, quotations, document count, and estimated time saved.
2. Generate daily summary only from calculated metrics.
3. Connect Overview, Activity, Quotations, and Insights to live data.
4. Add empty, skeleton, loading, success, warning, failure, retry, and offline states.
5. Complete responsive sidebar drawer and mobile workspace review behavior.
6. Verify focus order, labels, contrast, live regions, reduced motion, and 200% zoom.
7. Add safe logging/correlation IDs and basic rate limits.

## Phase 6 — quality and release

### Automated gates

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Run local Supabase reset and security tests when the CLI and Docker are available.

### Manual gates

- New user authentication and onboarding.
- Upload to Ready document state.
- Canonical combined workflow.
- Source reference visibility.
- Correct quotation and print preview.
- Email draft clearly unsent.
- Approval/rejection reflected across screens.
- Responsive views at 1440, 1024, 768, 390, and 320 px.
- Keyboard-only path through sign-in, workflow submit, artifact review, and approval.
- Vercel preview with production-like environment variables.

## Two-day execution schedule

### Day 1: foundation to quotation

**Block 1 — contracts and setup**
Finalize documents, schema, strict project configuration, design tokens, application shell, and seed.

**Block 2 — identity and tenancy**
Implement auth, onboarding, session refresh, organization resolution, and RLS proof.

**Block 3 — knowledge path**
Implement upload, processing, chunking, provider embeddings, retrieval, and source references.

**Block 4 — first vertical slice**
Implement Router and Quotation through persisted workflow steps and a calculated preview.

End-of-day checkpoint: signed-in user can upload a pricing document and produce a reviewable, correctly calculated quotation from the canonical request.

### Day 2: complete workflow to presentation

**Block 5 — follow-up and approval**
Implement draft generation, approval/rejection, events, and explicit no-send behavior.

**Block 6 — visibility**
Finish timeline, activity, insights, and daily summary using persisted data.

**Block 7 — hardening**
Add failure recovery, empty/loading states, responsive behavior, accessibility, and security tests.

**Block 8 — release**
Run complete quality gates, deploy, rehearse exact demo, and finalize pitch.

End-of-day checkpoint: the canonical demo completes without database editing and the build is deployable.

## Priority and cut line

Implement in this exact order:

1. Application shell and polished UI.
2. AI workspace.
3. Router Agent.
4. Quotation Agent.
5. Follow-up Agent.
6. Agent timeline.
7. Document retrieval.
8. Workflow persistence.
9. Insights.
10. Secondary pages.

If schedule pressure occurs, reduce secondary page depth and provider flexibility. Do not cut deterministic totals, approval, organization isolation, source visibility, or the no-send boundary.

## Suggested commit sequence

1. `chore: initialize AgentFlow project structure and documentation`
2. `feat(auth): add Supabase authentication and onboarding`
3. `feat(dashboard): connect the operations dashboard to seeded data`
4. `feat(documents): add organization-scoped ingestion and retrieval`
5. `feat(agents): orchestrate structured multi-agent workflows`
6. `feat(quotations): generate and verify reviewable quotations`
7. `feat(workspace): add agent timeline and approval workflow`
8. `feat(insights): summarize operational activity`
9. `test: cover the end-to-end AgentFlow demo workflow`
10. `docs: finalize deployment demo and pitch guidance`

## Definition of done

The MVP is done only when the canonical request can move from authenticated input to a grounded quote, deterministic total, unsent follow-up draft, visible agent timeline, explicit approval, persisted completion, and updated activity/insights. The production build, automated gates, migration, seed, and README setup must be verified. Known limitations must be stated plainly.
