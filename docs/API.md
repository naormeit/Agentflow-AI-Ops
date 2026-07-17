# AgentFlow API Contract

**Version:** 1.0 draft
**Base path:** `/api`
**Transport:** HTTPS JSON, plus multipart upload
**Authentication:** Supabase session cookie/JWT

This document defines the MVP server boundary. At the initialization milestone these endpoints are contracts for implementation; the UI foundation and domain schemas exist, but the route handlers are not yet complete. Do not treat an endpoint as available until its route and tests are present.

## 1. Conventions

### Authentication and tenancy

Every non-public endpoint requires an authenticated Supabase user. The server resolves the active organization from membership; client-provided organization IDs are validated and never trusted as authorization.

### Content types

- JSON requests: `application/json`.
- Document upload: `multipart/form-data` or signed private Storage upload followed by a finalize request.
- Responses: `application/json; charset=utf-8`.

### Success envelope

```json
{
  "data": {},
  "meta": {
    "requestId": "req_01J..."
  }
}
```

### Error envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Check the highlighted fields and try again.",
    "details": {
      "fieldErrors": {
        "originalRequest": ["Request must contain at least 3 characters."]
      }
    },
    "requestId": "req_01J..."
  }
}
```

Provider payloads, stack traces, secrets, hidden prompts, and chain-of-thought never appear in errors.

### Status codes

| Code | Meaning |
| --- | --- |
| 200 | Successful read or mutation |
| 201 | Entity created |
| 202 | Accepted for processing |
| 204 | Successful deletion without body |
| 400 | Validation or unsupported input |
| 401 | No valid session |
| 403 | Authenticated but not authorized |
| 404 | Entity absent or inaccessible |
| 409 | Invalid state transition or idempotency conflict |
| 413 | File/request too large |
| 415 | Unsupported media type |
| 422 | AI output/business invariant invalid |
| 429 | Rate limited |
| 500 | Unexpected internal error |
| 502 | AI/downstream provider failure |
| 504 | Provider or processing timeout |

### Dates, money, and pagination

- Dates/times are ISO 8601 UTC.
- Currency uses ISO 4217 strings.
- JSON money values are decimal numbers for MVP display; persistence uses PostgreSQL numeric. A production public API should use decimal strings or integer minor units.
- List endpoints accept `cursor` and `limit` (default 20, maximum 100) where implemented.

### Idempotency

Creation endpoints for workflows and quotations accept `Idempotency-Key`. The key is scoped to user, organization, operation, and a bounded retention window. A repeated successful request returns the original resource; the same key with different input returns 409.

## 2. Authentication

Authentication UI uses Supabase Auth directly through server actions/SSR helpers; AgentFlow does not reimplement password handling.

### Session behavior

- Dashboard routes redirect unauthenticated users to `/sign-in` with a safe return URL.
- Auth callback exchanges OAuth code server-side.
- Cookie refresh occurs at the framework boundary.
- Sign-out invalidates the session and returns to the landing page.

## 3. Documents

### `GET /api/documents`

Lists documents for the active organization.

Query: `search`, `status`, `cursor`, `limit`.

Response item:

```json
{
  "id": "uuid",
  "name": "Services-and-Pricing-2026.pdf",
  "mimeType": "application/pdf",
  "fileSize": 1887437,
  "processingStatus": "ready",
  "metadata": { "pageCount": 6 },
  "createdAt": "2026-07-17T08:30:00.000Z",
  "updatedAt": "2026-07-17T08:31:00.000Z"
}
```

Full extracted text and storage path are omitted.

### `POST /api/documents`

Uploads one file and creates a pending document. Validate type and 20 MB limit before storage. The preferred implementation creates a server-authorized object path, uploads to the private bucket, and starts processing.

Success: 202 with document status `pending` or `processing`.

Errors: `FILE_TOO_LARGE`, `UNSUPPORTED_FILE_TYPE`, `STORAGE_ERROR`.

### `GET /api/documents/:documentId`

Returns authorized metadata, processing detail, and safe source preview. It may return a short-lived signed download URL only after membership verification.

### `POST /api/documents/:documentId/reprocess`

Moves a failed/ready document into processing and regenerates chunks. Returns 202. Reject when an attempt is already running.

### `DELETE /api/documents/:documentId`

Deletes the storage object, document row, and active chunks. Historical workflow output retains only safe source labels. Returns 204.

### `POST /api/documents/query`

Document question answering.

```json
{
  "question": "What is the price for 200 printed cotton T-shirts?",
  "documentIds": ["optional-uuid"]
}
```

Response:

```json
{
  "data": {
    "answer": "The approved price is INR 240 per piece...",
    "grounding": "document",
    "sources": [
      {
        "documentId": "uuid",
        "documentName": "Services-and-Pricing-2026.pdf",
        "page": 4,
        "chunkIndex": 0
      }
    ],
    "missingInformation": []
  }
}
```

`grounding` is `document`, `general`, or `mixed`. General content is labeled and never presented as company policy.

## 4. Workflows

### `GET /api/workflows`

Lists organization workflows with status, current agent, customer, artifact counts, duration, and recent timestamps.

### `POST /api/workflows`

Creates and begins a workflow.

```json
{
  "title": "Quotation for branded T-shirts",
  "originalRequest": "A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.",
  "customerId": "optional-uuid"
}
```

Validated constraints:

- request 3–5,000 characters;
- title optional or 1–240 characters;
- customer must belong to the active organization.

Response: 201/202 with workflow snapshot. The server creates the user message and Router step atomically before execution.

### `GET /api/workflows/:workflowId`

Returns:

```json
{
  "data": {
    "workflow": {
      "id": "uuid",
      "status": "awaiting_approval",
      "currentAgent": null,
      "title": "Quotation for 200 branded T-shirts",
      "resultSummary": "Quotation and email draft are ready for review."
    },
    "steps": [],
    "conversation": { "messages": [] },
    "artifacts": {
      "quotation": {},
      "emailDraft": {}
    }
  }
}
```

Step `inputData`/`outputData` are filtered to display-safe fields. Hidden prompts and raw context are not returned.

### `POST /api/workflows/:workflowId/retry`

Retries a failed workflow/step when its state permits. Request may include `stepId`. Returns 202. Completed or cancelled workflows return 409.

### `POST /api/workflows/:workflowId/cancel`

Cancels draft, planning, running, awaiting approval, or failed workflows. Returns the updated workflow. Terminal completed/cancelled states return 409.

## 5. Quotations

### `GET /api/quotations`

Lists authorized quotations. Filters: `search`, `status`, `customerId`, date range, cursor, limit.

### `POST /api/quotations`

Creates a manual or workflow-linked quotation from structured requirements. The server parses the request, rejects missing reliable prices when generation is requested, calculates totals, and persists header/items transactionally.

```json
{
  "workflowId": "optional-uuid",
  "customerId": "uuid",
  "currency": "INR",
  "items": [
    {
      "description": "180 GSM cotton T-shirt with two-colour print",
      "quantity": 200,
      "unit": "piece",
      "unitPrice": 240
    }
  ],
  "discountAmount": 2880,
  "taxRate": 18,
  "notes": ["Production begins after artwork approval."],
  "validityDate": "2026-07-31"
}
```

Client-supplied subtotal/tax/total are ignored if present. Response returns server-calculated values.

### `GET /api/quotations/:quotationId`

Returns company/customer information, items, deterministic totals, notes, validity, approval status, and source references. Intended for screen and print rendering.

### `POST /api/quotations/:quotationId/approve`

Requires draft state and current membership. Records event and returns approved quotation. It does not send or deliver the quotation.

### `POST /api/quotations/:quotationId/reject`

Body may contain an optional reason up to 500 characters. Sets rejected status and records an event.

## 6. Email drafts

Email draft endpoints may live under `/api/ai/follow-up` during the MVP or use a dedicated `/api/email-drafts` resource. The resource form is preferred.

### `GET /api/email-drafts/:draftId`

Returns recipient, subject, body, tone, status, related quotation, and a hardcoded `sent: false` capability signal.

### `POST /api/email-drafts/:draftId/approve`

Approves content for user use. Approval does not send email. Response copy must say “Draft approved,” never “Email sent.”

### `POST /api/email-drafts/:draftId/reject`

Marks rejected and records optional reason.

No `send` endpoint exists in the MVP.

## 7. AI route boundaries

### `POST /api/ai/router`

Internal/application endpoint for validating Router output; not intended as an unauthenticated general model proxy.

### `POST /api/ai/quotation`

Accepts requirements/workflow identity, retrieves authorized context through services, returns a structured suggestion, then passes it to deterministic calculation. Direct arbitrary prompt input is not supported.

### `POST /api/ai/follow-up`

Accepts authorized workflow/quotation context and tone. Returns an unsent draft requiring approval.

AI routes enforce organization membership, rate limits, timeout, output size, schema validation, and safe error mapping.

## 8. Insights

### `GET /api/insights/summary`

Returns calculated metrics and an optional model-phrased daily summary.

```json
{
  "data": {
    "metrics": {
      "workflowsCompleted": 24,
      "quotationsCreated": 11,
      "followUpsDrafted": 18,
      "documentsProcessed": 3,
      "estimatedMinutesSaved": 570
    },
    "workflowTrend": [
      { "date": "2026-07-11", "completed": 3 }
    ],
    "dailySummary": "Three quotations worth INR 1.67L were prepared today...",
    "generatedAt": "2026-07-17T12:00:00.000Z"
  }
}
```

All numbers come from SQL queries. The model receives metrics to phrase but cannot create counts.

## 9. Approval and concurrency

- Approval handlers update only from expected current status.
- Use conditional updates (`where status = 'draft'`) and return 409 when another actor already changed the artifact.
- Where an artifact can be edited, accept a version/updated timestamp and reject stale approval.
- Every outcome creates an event with user ID and entity ID.

## 10. Rate limits and size limits

Suggested MVP defaults per authenticated user:

- workflow creation: 10/minute;
- document questions: 20/minute;
- document upload: 10/hour, 20 MB each;
- AI repair attempts: one per agent call;
- original request: 5,000 characters;
- message content: 20,000 characters;
- generated email body: 10,000 characters.

## 11. API test matrix

Every mutation needs tests for valid request, invalid input, unauthenticated request, wrong organization, invalid state, and downstream failure. Workflow/quotation creation additionally tests duplicate idempotency keys. Document routes test unsupported type, oversize file, extraction failure, and storage cleanup. Approval tests assert no email delivery side effect exists.
