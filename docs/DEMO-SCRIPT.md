# AgentFlow Demo Script

## Demo objective

Show one complete, credible business outcome in four to five minutes: a customer request becomes a grounded quotation and an unsent follow-up draft through visible specialist handoffs and human approval.

## Presenter promise

Do not claim that email is sent, live retrieval is active, or a provider is connected unless that path was verified in the deployed environment. If using `DEMO_MODE=true`, say that the canonical data and agent outputs are deterministic demo fixtures while the workflow/state/calculation behavior is real.

## Pre-demo checklist

- Production/preview URL loads in a private browser window.
- Demo user exists and belongs to Acme Print Co.
- `Services-and-Pricing-2026.pdf` is Ready, or the seeded document is visible in demo mode.
- Canonical workflow can be created without direct database edits.
- Quotation total is INR 55,460.
- Follow-up draft shows “Draft—not sent.”
- No browser extension or notification obscures the screen.
- Browser zoom is 100%; viewport is at least 1280 × 800.
- A backup recording or seeded path is available if the provider is slow.

## Exact demo flow

### 1. Set the problem — 20 seconds

Open the landing page.

Say:

> Small businesses do not need another blank chatbot. They need customer requests to move through real operational work—using their documents, their pricing, and their approval.

Point briefly to the product preview and the tagline: “An AI operations team for small businesses.”

### 2. Enter the operations workspace — 25 seconds

Sign in or use the pre-authenticated demo session. Open Overview.

Say:

> AgentFlow gives the owner one calm workspace for current work, pending reviews, quotations, and a concise daily summary.

Point to Start workflow, not every metric.

### 3. Show business context — 30 seconds

Open Documents. Highlight `Services-and-Pricing-2026.pdf` with Ready status.

Say:

> The agents can use approved company material. This document contains T-shirt pricing, the setup fee, volume discount, and delivery timing. Retrieval is scoped to this organization.

Do not open raw embeddings or infrastructure.

### 4. Start the canonical workflow — 30 seconds

Open Workspace and enter exactly:

> A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.

Submit.

Say:

> The owner describes the outcome once. The Router now turns that request into a bounded execution plan.

### 5. Narrate the handoffs — 50 seconds

As the timeline advances, describe only visible action summaries:

- Router: “Identified a combined quotation and follow-up request.”
- Knowledge: “Retrieved pricing details from Services-and-Pricing-2026.pdf, page 4.”
- Quotation: “Calculated line items, discount, tax, and total.”
- Follow-up: “Prepared a professional email draft for review.”

Say:

> We do not expose private model reasoning. We expose the useful operational facts: which specialist ran, what it used, what it produced, and where a person is needed.

### 6. Verify the quotation — 50 seconds

Move to the quotation artifact. Point to source notice and totals.

Say:

> The model structures the requirements, but it does not get the final word on money. AgentFlow recomputes every line, discount, tax, and total in application code.

Read the calculation briefly:

- T-shirts: 200 × INR 240 = INR 48,000.
- Screen setup: INR 2,000.
- Subtotal: INR 50,000.
- Documented 6% discount: INR 3,000.
- 18% tax on INR 47,000: INR 8,460.
- Total: INR 55,460.

Point to “Approval required” and the verification notice.

### 7. Review the follow-up — 35 seconds

Open the Follow-up email tab.

Say:

> The Follow-up Agent uses the customer and quotation context to draft a specific message. It can adapt tone, but it cannot send. The MVP deliberately has no email delivery endpoint.

Point to recipient, quotation number/total, and “Draft—not sent.”

### 8. Approve and close the loop — 35 seconds

Approve the quotation and draft, or approve the combined review if that is the implemented interaction.

Open Activity or Overview.

Say:

> Approval is an explicit state transition tied to the user. The completed workflow is now traceable in activity, the quotation is available for print, and the operational metrics update from persisted events.

### 9. Finish — 20 seconds

Open Insights.

Say:

> AgentFlow turns a scattered manual process into one visible, reviewable workflow. The owner responds faster without giving up control.

End with:

> AgentFlow: an AI operations team for small businesses.

## Failure fallback

### Provider is slow

Say: “The provider path is taking longer than our demo threshold, so I’ll switch to the deterministic demo fixture.” Use the same workflow snapshot. Do not imply the fixture was live-generated.

### Document processing fails

Show the Failed state and Retry if useful, then use the seeded Ready document. Say the product preserves the record and exposes a recoverable processing state.

### AI output fails validation

Show the failed timeline step and safe Retry. Explain that invalid provider output is rejected rather than persisted as a business document.

### Deployment is unavailable

Use local build or recorded run. Keep the narrative focused on the implemented workflow and disclose the fallback.

## Judge questions

### “Why multiple agents instead of one prompt?”

Responsibilities, permissions, context, validation, and user-visible state are different for routing, retrieval, quotation, communication, and reporting. The explicit orchestrator makes those boundaries testable and traceable.

### “How do you prevent hallucinated prices?”

The Knowledge Agent supplies source-linked facts. If no reliable price exists, the Quotation Agent returns missing information. The server rejects invented pricing and recomputes all totals.

### “Can it send the email?”

Not in the MVP. It drafts and requires approval. There is no send endpoint. A future integration would add a separate explicit send authorization and delivery audit.

### “How is customer data isolated?”

Every tenant record is organization-scoped. Application services verify membership, PostgreSQL RLS enforces it again, retrieval filters organization before vector search, and files use private organization-prefixed storage paths.

### “Is this production ready?”

It is a deployment-ready hackathon MVP, not an enterprise platform. Synchronous processing, limited roles, demo embeddings, and no background job system are documented limitations.
