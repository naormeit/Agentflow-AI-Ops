# AgentFlow Database Design

**Database:** Supabase PostgreSQL 15+
**Extensions:** `pgcrypto`, `vector`
**Migration source:** `supabase/migrations/001_initial_schema.sql`
**Seed source:** `supabase/seed.sql`

## 1. Design goals

- Keep PostgreSQL as the system of record for identity-linked application data, workflow state, artifacts, retrieval metadata, and events.
- Use UUID primary keys and UTC `timestamptz` timestamps.
- Enforce organization isolation with Row Level Security on every tenant-owned table.
- Preserve explicit relational fields for query-critical data and use JSONB only for flexible metadata.
- Store currency values as `numeric`, not floating point.
- Make workflow and agent activity traceable without storing hidden model reasoning.
- Keep original files private and bind storage paths to organization IDs.

## 2. Entity relationship overview

```mermaid
erDiagram
    auth_users ||--|| profiles : has
    auth_users ||--o{ organization_members : joins
    organizations ||--o{ organization_members : contains
    organizations ||--o{ documents : owns
    documents ||--o{ document_chunks : splits_into
    organizations ||--o{ customers : serves
    organizations ||--o{ workflows : runs
    customers ||--o{ workflows : requests
    workflows ||--o{ workflow_steps : records
    workflows ||--o| quotations : produces
    customers ||--o{ quotations : receives
    quotations ||--o{ quotation_items : contains
    workflows ||--o| email_drafts : produces
    quotations ||--o{ email_drafts : informs
    workflows ||--o| conversations : has
    conversations ||--o{ messages : contains
    organizations ||--o{ events : records
```

`auth_users` represents Supabase `auth.users`; it is not created by the application migration.

## 3. Table catalog

### profiles

Application-facing extension of `auth.users`.

| Column | Type | Rules |
| --- | --- | --- |
| `id` | uuid | PK, FK to `auth.users`, cascade delete |
| `full_name` | text | Required, maximum 160 characters |
| `avatar_url` | text | Optional |
| `created_at` | timestamptz | UTC default |
| `updated_at` | timestamptz | Updated by trigger |

A trigger on `auth.users` inserts the profile from auth metadata. Users can select and update only their own profile.

### organizations

Top-level tenant and business defaults.

| Column | Type | Rules |
| --- | --- | --- |
| `id` | uuid | PK |
| `name` | text | 1–160 characters |
| `slug` | text | Unique lowercase kebab-case |
| `business_type` | text | Optional classification |
| `currency` | text | Three uppercase letters, defaults INR |
| `default_tax_rate` | numeric(5,2) | 0–100 |
| `logo_url` | text | Optional |
| timestamps | timestamptz | UTC |

Organizations are created through `create_organization_with_owner` so the organization and owner membership are atomic.

### organization_members

Many-to-many user membership.

| Column | Type | Rules |
| --- | --- | --- |
| `id` | uuid | PK |
| `organization_id` | uuid | FK, cascade delete |
| `user_id` | uuid | FK to auth user, cascade delete |
| `role` | text | owner, admin, or member |
| `created_at` | timestamptz | UTC |

The organization/user pair is unique. MVP authorization treats all members as operational users while owner-only membership management is enforced separately.

### documents

Metadata and normalized extracted content for private uploads.

| Column | Type | Notes |
| --- | --- | --- |
| `organization_id` | uuid | Tenant boundary |
| `uploaded_by` | uuid | Nullable on user deletion |
| `name` | text | Original display name |
| `storage_path` | text | Globally unique private object path |
| `mime_type` | text | Validated server-side |
| `file_size` | bigint | 0–20 MB check |
| `processing_status` | text | pending, processing, ready, failed |
| `extracted_text` | text | Normalized text; server-only use recommended |
| `metadata` | jsonb | Page count, parser version, error category, embedding version |

Do not expose full extracted text in ordinary list queries.

### document_chunks

Retrieval units with organization denormalization for secure vector filtering.

| Column | Type | Notes |
| --- | --- | --- |
| `document_id` | uuid | FK, cascade delete |
| `organization_id` | uuid | FK and retrieval filter |
| `content` | text | Non-blank chunk |
| `chunk_index` | integer | Non-negative; unique per document |
| `embedding` | vector(1536) | Nullable during processing/demo seed |
| `metadata` | jsonb | Page, section, token count, model/version |

The composite `(document_id, organization_id)` foreign key guarantees that a chunk cannot be assigned to a different tenant than its parent document. This invariant is critical because retrieval filters on the denormalized organization ID.

### customers

Minimal customer context needed by workflows and artifacts. Email is optional because missing information is a supported state. Full CRM behavior is intentionally excluded.

### workflows

Top-level unit of agent coordination.

| Field group | Purpose |
| --- | --- |
| Identity | Organization, creator, optional customer |
| Request | Title and original request |
| State | Status and current agent |
| Result | Concise summary only, never chain-of-thought |
| Timing | Started, completed, created, updated |

Allowed statuses: `draft`, `planning`, `running`, `awaiting_approval`, `completed`, `failed`, `cancelled`.

### workflow_steps

One persisted agent execution record. `input_data` and `output_data` contain bounded structured data and references; sensitive raw prompt context should not be stored. `action_summary` is safe for display. Steps have explicit timestamps and one of: pending, running, awaiting approval, completed, failed, skipped.

### quotations

Commercial document header and deterministic totals.

- `quotation_number` is unique per organization.
- Currency is an uppercase three-letter code.
- Subtotal, discount, tax, and total use `numeric(14,2)`.
- Discount cannot exceed subtotal.
- Status is draft, approved, rejected, sent, or expired. `sent` is retained for future integration/import; the MVP does not send anything.
- `created_by` may become null if a user is deleted; workflow history remains.

### quotation_items

Ordered line items. Quantity supports three decimals; price and line total support two. Application code recomputes `line_total` and all quotation header totals before persistence. Database checks prevent negative values but do not replace deterministic calculation.

### email_drafts

Draft-only customer communication. Status is draft, approved, or rejected. No sent status exists, which makes the MVP’s no-send boundary explicit. Tone is professional, warm, or concise.

### conversations and messages

Conversation owns a workflow-facing message stream. A workflow has at most one conversation in the MVP. Message roles are user, assistant, and system. System messages are not used to expose internal prompts in the UI.

### events

Organization-scoped product activity for analytics and traceability. `event_type` is queryable; `entity_type` and `entity_id` point to the subject without a polymorphic foreign key. `properties` holds small event-specific values. This is not a compliance-grade immutable audit log.

## 4. Referential behavior

- Deleting an organization cascades all tenant-owned records.
- Deleting a document cascades chunks.
- Deleting a workflow cascades steps but sets optional artifact workflow references to null, preserving commercial records when appropriate.
- Deleting a quotation cascades items and nulls references in email drafts.
- Deleting a customer nulls references in workflows/artifacts rather than deleting history.
- Deleting a conversation cascades messages.
- Deleting an auth user cascades profile/membership and nulls creator/uploader references.

Organization deletion is destructive and must require an owner confirmation flow. Production should add a retention/export window before hard deletion.

## 5. Index strategy

### Tenant and list queries

- Membership: `(user_id, organization_id)`.
- Documents: `(organization_id, processing_status, created_at desc)` and organization/name.
- Customers: organization/name and partial organization/email.
- Workflows: organization/status/recent date and customer/recent date.
- Quotations and drafts: organization/status/recent date.
- Conversations and events: organization/recent date.

### Child lookups

- Chunks: organization/document/index.
- Workflow steps: workflow/created and workflow/status.
- Quotation items: quotation/sort order.
- Messages: conversation/created.

### Vector search

An HNSW cosine index covers non-null embeddings. Retrieval always filters organization ID and applies a similarity threshold. With very small datasets PostgreSQL may choose a sequential scan; this is acceptable for the MVP.

## 6. Database functions

### `set_updated_at()`

Applies current UTC timestamp to mutable rows before update.

### `handle_new_auth_user()`

Creates a profile from trusted auth user metadata. Runs security-definer with an empty search path and explicit schemas.

### `is_organization_member(uuid)` / `is_organization_owner(uuid)`

Security-definer helpers used by RLS. They avoid recursive membership policies and fix the search path. Execute is limited to authenticated users.

### `create_organization_with_owner(...)`

Validates core defaults, creates an organization, and creates owner membership in one transaction. It uses `auth.uid()` and refuses anonymous calls.

### `match_document_chunks(...)`

Checks membership before returning content. Inputs include query vector, organization ID, count clamped to 1–20, and threshold. Results include chunk/document identity, metadata, and cosine similarity.

## 7. Row Level Security model

RLS is enabled on all public tables.

| Data | Read | Mutation |
| --- | --- | --- |
| Profile | Self | Self |
| Organization | Member | Member for MVP settings |
| Membership | Organization member | Owner |
| Documents | Member | Member; new rows require uploader = current user |
| Chunks | Member | Trusted server ingestion only |
| Customers | Member | Member |
| Workflows | Member | Member; new rows require creator = current user |
| Steps | Member of parent workflow org | Same |
| Quotations/items | Member | Member; new quotation creator must be current user |
| Email drafts | Member | Member; new draft creator must be current user |
| Conversations/messages | Member | Member; new conversation creator must be current user |
| Events | Member | Member insert; reads organization history |

Service-role operations still perform explicit organization checks in application code. Bypassing RLS is not authorization.

## 8. Storage security

Bucket: `documents`, private, 20 MB maximum, allowlisted MIME types.

Object naming convention:

```text
{organization_uuid}/{document_uuid}/{sanitized_filename}
```

Storage policies compare the first path segment to memberships for `auth.uid()`. The server must generate the organization and document path; never accept an arbitrary client storage path as authoritative.

## 9. Retrieval integrity

- The ingestion service writes the same organization ID to document and chunks.
- The RPC requires membership and organization filter before distance ordering.
- The application joins source references back to an authorized document.
- Seeded chunks have null embeddings and are for deterministic demo mode. Reprocess them to populate embeddings for live retrieval.
- Embedding provider/model/version belongs in metadata so stale vectors can be identified.

## 10. Monetary integrity

The database stores final values but the application owns the calculation algorithm:

```text
line_total = round(quantity × unit_price, 2)
subtotal = sum(line_total)
taxable_amount = subtotal − discount_amount
tax_amount = round(taxable_amount × tax_rate / 100, 2)
total = taxable_amount + tax_amount
```

The service rejects discounts above subtotal and model totals that cannot be reconciled. For currencies with non-two-decimal minor units, add a currency metadata table and integer-minor-unit calculation; the hackathon MVP uses two decimals.

## 11. Seed data

`supabase/seed.sql` creates:

- Acme Print Co. demo organization;
- Northstar Events and Mango Tree Cafe customers;
- services/pricing and brand documents with realistic extracted text;
- canonical T-shirt workflow and four agent steps;
- quotation AF-2026-0024 totaling INR 55,460;
- a professional email draft explicitly marked unsent in events/output metadata;
- conversation, messages, and activity events.

The script is idempotent for fixed IDs. If `demo@agentflow.local` already exists in Supabase Auth, rerunning the seed attaches that user as owner. This avoids inserting directly into unstable internal auth tables.

## 12. Applying migrations

Local Supabase CLI:

```bash
supabase start
supabase db reset
```

Linked remote project:

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

For production, review the generated diff and back up data before destructive migrations. Never run the seed against production unless demo records are intentionally desired.

## 13. Access-control verification

Security tests should create two auth users and two organizations, then assert:

1. Member A can read organization A records.
2. Member A receives zero rows/permission denial for organization B records.
3. Member A cannot call retrieval for organization B.
4. Member A cannot upload to organization B’s storage prefix.
5. A non-owner cannot change membership.
6. A creator cannot spoof another `created_by` or `uploaded_by` value.

Run SQL policy tests through local Supabase so JWT claims and RLS execute realistically. Unit-mocking repository filters is not sufficient proof.

## 14. Backup, retention, and deletion

Supabase project backup settings depend on plan and must be confirmed before production. The MVP uses hard deletion with cascade for organization/document removal. Before public launch, define retention periods, delayed organization deletion, customer data export, event retention, and provider data-handling terms.

## 15. Known limitations and future migrations

- Add composite constraints ensuring child/customer/workflow references belong to the same organization.
- Add immutable workflow-step attempts for detailed retry history.
- Add a quotation approval actor/timestamp field or dedicated approvals table.
- Add embedding-version columns if multiple embedding models coexist.
- Add full-text index as a hybrid retrieval fallback.
- Add organization roles/permissions only after validating team needs.
- Partition or archive events when volume justifies it.
