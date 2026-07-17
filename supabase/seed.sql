-- AgentFlow deterministic demonstration data
-- Safe to run repeatedly after 001_initial_schema.sql.

insert into public.organizations (
  id,
  name,
  slug,
  business_type,
  currency,
  default_tax_rate,
  created_at,
  updated_at
)
values (
  '10000000-0000-4000-8000-000000000001',
  'Acme Print Co.',
  'acme-print-demo',
  'Printing & merchandise',
  'INR',
  18.00,
  '2026-07-01T09:00:00Z',
  '2026-07-17T09:00:00Z'
)
on conflict (id) do update set
  name = excluded.name,
  business_type = excluded.business_type,
  currency = excluded.currency,
  default_tax_rate = excluded.default_tax_rate,
  updated_at = excluded.updated_at;

insert into public.customers (
  id,
  organization_id,
  name,
  company_name,
  email,
  phone,
  address,
  notes,
  created_at,
  updated_at
)
values
  (
    '20000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'Aarav Mehta',
    'Northstar Events',
    'aarav@northstar.example',
    '+91 98765 43210',
    'Indiranagar, Bengaluru, Karnataka',
    'Prefers concise email and needs delivery before the August conference.',
    '2026-07-12T10:00:00Z',
    '2026-07-17T09:00:00Z'
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    'Meera Shah',
    'Mango Tree Cafe',
    'meera@mangotree.example',
    '+91 99887 76655',
    'Koramangala, Bengaluru, Karnataka',
    'Repeat customer for staff merchandise.',
    '2026-07-10T10:00:00Z',
    '2026-07-16T10:00:00Z'
  )
on conflict (id) do update set
  name = excluded.name,
  company_name = excluded.company_name,
  email = excluded.email,
  phone = excluded.phone,
  address = excluded.address,
  notes = excluded.notes,
  updated_at = excluded.updated_at;

insert into public.documents (
  id,
  organization_id,
  uploaded_by,
  name,
  storage_path,
  mime_type,
  file_size,
  processing_status,
  extracted_text,
  metadata,
  created_at,
  updated_at
)
values
  (
    '30000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    null,
    'Services-and-Pricing-2026.pdf',
    '10000000-0000-4000-8000-000000000001/30000000-0000-4000-8000-000000000001/Services-and-Pricing-2026.pdf',
    'application/pdf',
    1887437,
    'ready',
    E'Acme Print Co. — Services and Pricing 2026\n\nBranded apparel\n180 GSM combed cotton crew-neck T-shirt: INR 240 per piece for quantities of 100–499. Price includes a two-colour screen print on the front. Screen setup is INR 2,000 per design. Orders of 200 or more receive a 6% volume discount on product and setup subtotal. Standard production is 10–12 business days after artwork approval. GST is additional at the configured applicable rate.\n\nArtwork requirements\nProvide vector artwork in AI, EPS, SVG, or print-ready PDF. One digital proof is included. Production begins only after written proof approval.',
    '{"seeded": true, "page_count": 6, "extraction_version": "demo-v1", "embedding_status": "demo_text_only"}'::jsonb,
    '2026-07-17T08:30:00Z',
    '2026-07-17T08:31:00Z'
  ),
  (
    '30000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    null,
    'Brand-Guidelines.docx',
    '10000000-0000-4000-8000-000000000001/30000000-0000-4000-8000-000000000002/Brand-Guidelines.docx',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    866304,
    'ready',
    'Acme Print Co. communicates with a helpful, precise, and professional tone. Avoid hype. Confirm scope and approval requirements clearly.',
    '{"seeded": true, "extraction_version": "demo-v1", "embedding_status": "demo_text_only"}'::jsonb,
    '2026-07-16T08:30:00Z',
    '2026-07-16T08:31:00Z'
  )
on conflict (id) do update set
  name = excluded.name,
  processing_status = excluded.processing_status,
  extracted_text = excluded.extracted_text,
  metadata = excluded.metadata,
  updated_at = excluded.updated_at;

insert into public.document_chunks (
  id,
  document_id,
  organization_id,
  content,
  chunk_index,
  embedding,
  metadata,
  created_at
)
values
  (
    '31000000-0000-4000-8000-000000000001',
    '30000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    '180 GSM combed cotton crew-neck T-shirt: INR 240 per piece for quantities of 100–499. Price includes a two-colour screen print on the front. Screen setup is INR 2,000 per design.',
    0,
    null,
    '{"page": 4, "section": "Branded apparel", "seeded": true}'::jsonb,
    '2026-07-17T08:31:00Z'
  ),
  (
    '31000000-0000-4000-8000-000000000002',
    '30000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'Orders of 200 or more receive a 6% volume discount on product and setup subtotal. Standard production is 10–12 business days after artwork approval. GST is additional at the configured applicable rate.',
    1,
    null,
    '{"page": 4, "section": "Volume pricing and delivery", "seeded": true}'::jsonb,
    '2026-07-17T08:31:00Z'
  ),
  (
    '31000000-0000-4000-8000-000000000003',
    '30000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    'Use a helpful, precise, and professional tone. Avoid hype. Confirm scope and approval requirements clearly.',
    0,
    null,
    '{"section": "Customer communication", "seeded": true}'::jsonb,
    '2026-07-16T08:31:00Z'
  )
on conflict (document_id, chunk_index) do update set
  content = excluded.content,
  metadata = excluded.metadata;

insert into public.workflows (
  id,
  organization_id,
  created_by,
  customer_id,
  title,
  original_request,
  status,
  current_agent,
  result_summary,
  started_at,
  completed_at,
  created_at,
  updated_at
)
values
  (
    '40000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    null,
    '20000000-0000-4000-8000-000000000001',
    'Quotation for 200 branded T-shirts',
    'A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.',
    'completed',
    null,
    'Prepared quotation AF-2026-0024 for INR 55,460 and a professional follow-up draft for Northstar Events.',
    '2026-07-17T09:00:00Z',
    '2026-07-17T09:00:07Z',
    '2026-07-17T09:00:00Z',
    '2026-07-17T09:00:07Z'
  ),
  (
    '40000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    null,
    '20000000-0000-4000-8000-000000000002',
    'Website maintenance renewal',
    'Prepare a renewal quotation and follow-up for the cafe website maintenance plan.',
    'awaiting_approval',
    'follow_up',
    'Quotation is ready; follow-up draft requires review.',
    '2026-07-16T10:00:00Z',
    null,
    '2026-07-16T10:00:00Z',
    '2026-07-16T10:00:05Z'
  )
on conflict (id) do update set
  status = excluded.status,
  current_agent = excluded.current_agent,
  result_summary = excluded.result_summary,
  completed_at = excluded.completed_at,
  updated_at = excluded.updated_at;

insert into public.workflow_steps (
  id,
  workflow_id,
  agent_type,
  title,
  action_summary,
  status,
  input_data,
  output_data,
  started_at,
  completed_at,
  created_at
)
values
  (
    '41000000-0000-4000-8000-000000000001',
    '40000000-0000-4000-8000-000000000001',
    'router',
    'Plan combined customer workflow',
    'Identified a combined quotation and follow-up request.',
    'completed',
    '{"request": "A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email."}'::jsonb,
    '{"intent": "combined", "confidence": 0.97, "executionPlan": ["knowledge", "quotation", "follow_up"]}'::jsonb,
    '2026-07-17T09:00:00Z',
    '2026-07-17T09:00:01Z',
    '2026-07-17T09:00:00Z'
  ),
  (
    '41000000-0000-4000-8000-000000000002',
    '40000000-0000-4000-8000-000000000001',
    'knowledge',
    'Retrieve T-shirt pricing',
    'Retrieved pricing details from Services-and-Pricing-2026.pdf, page 4.',
    'completed',
    '{"query": "200 branded T-shirts pricing, discount, delivery"}'::jsonb,
    '{"sources": [{"documentId": "30000000-0000-4000-8000-000000000001", "page": 4, "chunks": [0, 1]}]}'::jsonb,
    '2026-07-17T09:00:01Z',
    '2026-07-17T09:00:03Z',
    '2026-07-17T09:00:01Z'
  ),
  (
    '41000000-0000-4000-8000-000000000003',
    '40000000-0000-4000-8000-000000000001',
    'quotation',
    'Generate quotation',
    'Calculated line items, discount, tax, and INR 55,460 total.',
    'completed',
    '{"quantity": 200, "currency": "INR", "taxRate": 18}'::jsonb,
    '{"quotationId": "50000000-0000-4000-8000-000000000001", "total": 55460, "requiresApproval": true}'::jsonb,
    '2026-07-17T09:00:03Z',
    '2026-07-17T09:00:05Z',
    '2026-07-17T09:00:03Z'
  ),
  (
    '41000000-0000-4000-8000-000000000004',
    '40000000-0000-4000-8000-000000000001',
    'follow_up',
    'Draft customer follow-up',
    'Prepared a professional email draft for review; no email was sent.',
    'completed',
    '{"tone": "professional", "quotationNumber": "AF-2026-0024"}'::jsonb,
    '{"emailDraftId": "60000000-0000-4000-8000-000000000001", "requiresApproval": true, "sent": false}'::jsonb,
    '2026-07-17T09:00:05Z',
    '2026-07-17T09:00:07Z',
    '2026-07-17T09:00:05Z'
  )
on conflict (id) do update set
  action_summary = excluded.action_summary,
  status = excluded.status,
  input_data = excluded.input_data,
  output_data = excluded.output_data,
  completed_at = excluded.completed_at;

insert into public.quotations (
  id,
  organization_id,
  workflow_id,
  customer_id,
  quotation_number,
  status,
  currency,
  subtotal,
  discount_amount,
  tax_rate,
  tax_amount,
  total,
  notes,
  validity_date,
  created_by,
  created_at,
  updated_at
)
values (
  '50000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  '40000000-0000-4000-8000-000000000001',
  '20000000-0000-4000-8000-000000000001',
  'AF-2026-0024',
  'approved',
  'INR',
  50000.00,
  3000.00,
  18.00,
  8460.00,
  55460.00,
  E'Production begins after written artwork approval.\nEstimated production: 10–12 business days.',
  '2026-07-31',
  null,
  '2026-07-17T09:00:05Z',
  '2026-07-17T09:02:00Z'
)
on conflict (id) do update set
  status = excluded.status,
  subtotal = excluded.subtotal,
  discount_amount = excluded.discount_amount,
  tax_rate = excluded.tax_rate,
  tax_amount = excluded.tax_amount,
  total = excluded.total,
  updated_at = excluded.updated_at;

insert into public.quotation_items (
  id,
  quotation_id,
  description,
  quantity,
  unit,
  unit_price,
  line_total,
  sort_order,
  created_at
)
values
  (
    '51000000-0000-4000-8000-000000000001',
    '50000000-0000-4000-8000-000000000001',
    '180 GSM combed cotton T-shirts with two-colour front print',
    200,
    'piece',
    240.00,
    48000.00,
    0,
    '2026-07-17T09:00:05Z'
  ),
  (
    '51000000-0000-4000-8000-000000000002',
    '50000000-0000-4000-8000-000000000001',
    'Two-colour screen setup',
    1,
    'set',
    2000.00,
    2000.00,
    1,
    '2026-07-17T09:00:05Z'
  )
on conflict (id) do update set
  description = excluded.description,
  quantity = excluded.quantity,
  unit_price = excluded.unit_price,
  line_total = excluded.line_total,
  sort_order = excluded.sort_order;

insert into public.email_drafts (
  id,
  organization_id,
  workflow_id,
  customer_id,
  quotation_id,
  recipient_email,
  subject,
  body,
  tone,
  status,
  created_by,
  created_at,
  updated_at
)
values (
  '60000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  '40000000-0000-4000-8000-000000000001',
  '20000000-0000-4000-8000-000000000001',
  '50000000-0000-4000-8000-000000000001',
  'aarav@northstar.example',
  'Quotation for 200 branded T-shirts — Northstar Events',
  E'Hi Aarav,\n\nThank you for sharing your branded T-shirt requirements. I’ve prepared quotation AF-2026-0024 for 200 cotton T-shirts with a two-colour front print. The total is INR 55,460 including the volume discount and 18% GST.\n\nProduction is estimated at 10–12 business days after artwork approval. Please review the quotation and let me know if you would like any changes to the garment or print specification.\n\nBest regards,\nNeha\nAcme Print Co.',
  'professional',
  'approved',
  null,
  '2026-07-17T09:00:07Z',
  '2026-07-17T09:02:10Z'
)
on conflict (id) do update set
  subject = excluded.subject,
  body = excluded.body,
  tone = excluded.tone,
  status = excluded.status,
  updated_at = excluded.updated_at;

insert into public.conversations (
  id,
  organization_id,
  workflow_id,
  created_by,
  title,
  created_at,
  updated_at
)
values (
  '70000000-0000-4000-8000-000000000001',
  '10000000-0000-4000-8000-000000000001',
  '40000000-0000-4000-8000-000000000001',
  null,
  'Northstar Events T-shirt quotation',
  '2026-07-17T09:00:00Z',
  '2026-07-17T09:00:07Z'
)
on conflict (id) do update set
  title = excluded.title,
  updated_at = excluded.updated_at;

insert into public.messages (
  id,
  conversation_id,
  role,
  content,
  metadata,
  created_at
)
values
  (
    '71000000-0000-4000-8000-000000000001',
    '70000000-0000-4000-8000-000000000001',
    'user',
    'A customer wants 200 branded T-shirts. Prepare a quotation and a follow-up email.',
    '{}'::jsonb,
    '2026-07-17T09:00:00Z'
  ),
  (
    '71000000-0000-4000-8000-000000000002',
    '70000000-0000-4000-8000-000000000001',
    'assistant',
    'I retrieved the approved T-shirt pricing, prepared quotation AF-2026-0024, and created a follow-up email draft. Both outputs require review; no email has been sent.',
    '{"actionSummary": true, "quotationId": "50000000-0000-4000-8000-000000000001", "emailDraftId": "60000000-0000-4000-8000-000000000001"}'::jsonb,
    '2026-07-17T09:00:07Z'
  )
on conflict (id) do update set
  content = excluded.content,
  metadata = excluded.metadata;

insert into public.events (
  id,
  organization_id,
  user_id,
  event_type,
  entity_type,
  entity_id,
  properties,
  created_at
)
values
  (
    '80000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    null,
    'document_processed',
    'document',
    '30000000-0000-4000-8000-000000000001',
    '{"chunks": 2, "seeded": true}'::jsonb,
    '2026-07-17T08:31:00Z'
  ),
  (
    '80000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    null,
    'quotation_created',
    'quotation',
    '50000000-0000-4000-8000-000000000001',
    '{"currency": "INR", "total": 55460}'::jsonb,
    '2026-07-17T09:00:05Z'
  ),
  (
    '80000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000001',
    null,
    'email_draft_created',
    'email_draft',
    '60000000-0000-4000-8000-000000000001',
    '{"sent": false, "tone": "professional"}'::jsonb,
    '2026-07-17T09:00:07Z'
  ),
  (
    '80000000-0000-4000-8000-000000000004',
    '10000000-0000-4000-8000-000000000001',
    null,
    'workflow_completed',
    'workflow',
    '40000000-0000-4000-8000-000000000001',
    '{"durationMs": 7000, "agentCount": 4}'::jsonb,
    '2026-07-17T09:00:07Z'
  )
on conflict (id) do update set
  event_type = excluded.event_type,
  properties = excluded.properties,
  created_at = excluded.created_at;

-- Attach the seed organization to a pre-created demo auth user when present.
-- Create demo@agentflow.local through Supabase Auth, then re-run this seed.
do $$
declare
  demo_user_id uuid;
begin
  select id
  into demo_user_id
  from auth.users
  where lower(email) = 'demo@agentflow.local'
  order by created_at
  limit 1;

  if demo_user_id is not null then
    insert into public.organization_members (organization_id, user_id, role)
    values ('10000000-0000-4000-8000-000000000001', demo_user_id, 'owner')
    on conflict (organization_id, user_id) do update set role = excluded.role;

    update public.workflows
    set created_by = demo_user_id
    where organization_id = '10000000-0000-4000-8000-000000000001'
      and created_by is null;

    update public.quotations
    set created_by = demo_user_id
    where organization_id = '10000000-0000-4000-8000-000000000001'
      and created_by is null;

    update public.email_drafts
    set created_by = demo_user_id
    where organization_id = '10000000-0000-4000-8000-000000000001'
      and created_by is null;
  end if;
end;
$$;
