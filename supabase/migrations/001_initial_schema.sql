-- AgentFlow initial schema
-- PostgreSQL 15+ / Supabase

create extension if not exists pgcrypto;
create extension if not exists vector with schema extensions;

-- ---------------------------------------------------------------------------
-- Shared helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Identity and tenancy
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_full_name_length check (char_length(full_name) <= 160)
);

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  business_type text,
  currency text not null default 'INR',
  default_tax_rate numeric(5,2) not null default 0,
  logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint organizations_name_length check (char_length(name) between 1 and 160),
  constraint organizations_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint organizations_slug_unique unique (slug),
  constraint organizations_currency_format check (currency ~ '^[A-Z]{3}$'),
  constraint organizations_tax_rate_range check (default_tax_rate between 0 and 100)
);

create table public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member',
  created_at timestamptz not null default now(),
  constraint organization_members_role check (role in ('owner', 'admin', 'member')),
  constraint organization_members_unique unique (organization_id, user_id)
);

create index organization_members_user_id_idx
  on public.organization_members(user_id, organization_id);

create or replace function public.is_organization_member(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_members as membership
    where membership.organization_id = target_organization_id
      and membership.user_id = auth.uid()
  );
$$;

revoke all on function public.is_organization_member(uuid) from public;
grant execute on function public.is_organization_member(uuid) to authenticated;

create or replace function public.is_organization_owner(target_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organization_members as membership
    where membership.organization_id = target_organization_id
      and membership.user_id = auth.uid()
      and membership.role = 'owner'
  );
$$;

revoke all on function public.is_organization_owner(uuid) from public;
grant execute on function public.is_organization_owner(uuid) to authenticated;

create or replace function public.create_organization_with_owner(
  organization_name text,
  organization_slug text,
  organization_business_type text default null,
  organization_currency text default 'INR',
  organization_default_tax_rate numeric default 0
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  created_organization_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Authentication is required.' using errcode = '42501';
  end if;

  if organization_name is null or char_length(trim(organization_name)) = 0 then
    raise exception 'Organization name is required.' using errcode = '22023';
  end if;

  if organization_slug !~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' then
    raise exception 'Organization slug is invalid.' using errcode = '22023';
  end if;

  if organization_currency !~ '^[A-Z]{3}$' then
    raise exception 'Currency must be a three-letter ISO code.' using errcode = '22023';
  end if;

  if organization_default_tax_rate < 0 or organization_default_tax_rate > 100 then
    raise exception 'Tax rate must be between 0 and 100.' using errcode = '22023';
  end if;

  insert into public.organizations (
    name,
    slug,
    business_type,
    currency,
    default_tax_rate
  ) values (
    trim(organization_name),
    organization_slug,
    organization_business_type,
    organization_currency,
    organization_default_tax_rate
  )
  returning id into created_organization_id;

  insert into public.organization_members (organization_id, user_id, role)
  values (created_organization_id, auth.uid(), 'owner');

  return created_organization_id;
end;
$$;

revoke all on function public.create_organization_with_owner(text, text, text, text, numeric) from public;
grant execute on function public.create_organization_with_owner(text, text, text, text, numeric) to authenticated;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_auth_user();

-- ---------------------------------------------------------------------------
-- Knowledge base
-- ---------------------------------------------------------------------------

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  uploaded_by uuid references auth.users(id) on delete set null,
  name text not null,
  storage_path text not null,
  mime_type text not null,
  file_size bigint not null,
  processing_status text not null default 'pending',
  extracted_text text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint documents_name_length check (char_length(name) between 1 and 255),
  constraint documents_storage_path_unique unique (storage_path),
  constraint documents_id_organization_unique unique (id, organization_id),
  constraint documents_file_size_valid check (file_size between 0 and 20971520),
  constraint documents_processing_status check (
    processing_status in ('pending', 'processing', 'ready', 'failed')
  ),
  constraint documents_metadata_object check (jsonb_typeof(metadata) = 'object')
);

create index documents_organization_status_idx
  on public.documents(organization_id, processing_status, created_at desc);
create index documents_organization_name_idx
  on public.documents(organization_id, lower(name));

create table public.document_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  content text not null,
  chunk_index integer not null,
  embedding extensions.vector(1536),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint document_chunks_document_organization_fk
    foreign key (document_id, organization_id)
    references public.documents(id, organization_id)
    on delete cascade,
  constraint document_chunks_content_not_blank check (char_length(trim(content)) > 0),
  constraint document_chunks_index_nonnegative check (chunk_index >= 0),
  constraint document_chunks_metadata_object check (jsonb_typeof(metadata) = 'object'),
  constraint document_chunks_document_index_unique unique (document_id, chunk_index)
);

create index document_chunks_organization_document_idx
  on public.document_chunks(organization_id, document_id, chunk_index);
create index document_chunks_embedding_hnsw_idx
  on public.document_chunks using hnsw (embedding extensions.vector_cosine_ops)
  where embedding is not null;

create or replace function public.match_document_chunks(
  query_embedding extensions.vector(1536),
  match_organization_id uuid,
  match_count integer default 6,
  match_threshold double precision default 0.62
)
returns table (
  id uuid,
  document_id uuid,
  content text,
  chunk_index integer,
  metadata jsonb,
  similarity double precision
)
language plpgsql
stable
security invoker
set search_path = ''
as $$
begin
  if not public.is_organization_member(match_organization_id) then
    raise exception 'Access denied.' using errcode = '42501';
  end if;

  return query
  select
    chunk.id,
    chunk.document_id,
    chunk.content,
    chunk.chunk_index,
    chunk.metadata,
    1 - (chunk.embedding OPERATOR(extensions.<=>) query_embedding) as similarity
  from public.document_chunks as chunk
  where chunk.organization_id = match_organization_id
    and chunk.embedding is not null
    and 1 - (chunk.embedding OPERATOR(extensions.<=>) query_embedding) >= match_threshold
  order by chunk.embedding OPERATOR(extensions.<=>) query_embedding
  limit least(greatest(match_count, 1), 20);
end;
$$;

revoke all on function public.match_document_chunks(extensions.vector, uuid, integer, double precision) from public;
grant execute on function public.match_document_chunks(extensions.vector, uuid, integer, double precision) to authenticated;

-- ---------------------------------------------------------------------------
-- Customers and workflows
-- ---------------------------------------------------------------------------

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  company_name text,
  email text,
  phone text,
  address text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customers_name_length check (char_length(name) between 1 and 160),
  constraint customers_email_length check (email is null or char_length(email) <= 320)
);

create index customers_organization_name_idx
  on public.customers(organization_id, lower(name));
create index customers_organization_email_idx
  on public.customers(organization_id, lower(email))
  where email is not null;

create table public.workflows (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid references auth.users(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  title text not null,
  original_request text not null,
  status text not null default 'draft',
  current_agent text,
  result_summary text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint workflows_title_length check (char_length(title) between 1 and 240),
  constraint workflows_request_not_blank check (char_length(trim(original_request)) > 0),
  constraint workflows_status check (
    status in ('draft', 'planning', 'running', 'awaiting_approval', 'completed', 'failed', 'cancelled')
  ),
  constraint workflows_current_agent check (
    current_agent is null or current_agent in ('router', 'knowledge', 'quotation', 'follow_up', 'insights')
  ),
  constraint workflows_time_order check (
    completed_at is null or started_at is null or completed_at >= started_at
  )
);

create index workflows_organization_status_idx
  on public.workflows(organization_id, status, created_at desc);
create index workflows_customer_idx
  on public.workflows(customer_id, created_at desc)
  where customer_id is not null;

create table public.workflow_steps (
  id uuid primary key default gen_random_uuid(),
  workflow_id uuid not null references public.workflows(id) on delete cascade,
  agent_type text not null,
  title text not null,
  action_summary text,
  status text not null default 'pending',
  input_data jsonb not null default '{}'::jsonb,
  output_data jsonb not null default '{}'::jsonb,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint workflow_steps_agent_type check (
    agent_type in ('router', 'knowledge', 'quotation', 'follow_up', 'insights')
  ),
  constraint workflow_steps_title_length check (char_length(title) between 1 and 240),
  constraint workflow_steps_status check (
    status in ('pending', 'running', 'awaiting_approval', 'completed', 'failed', 'skipped')
  ),
  constraint workflow_steps_input_object check (jsonb_typeof(input_data) = 'object'),
  constraint workflow_steps_output_object check (jsonb_typeof(output_data) = 'object'),
  constraint workflow_steps_time_order check (
    completed_at is null or started_at is null or completed_at >= started_at
  )
);

create index workflow_steps_workflow_created_idx
  on public.workflow_steps(workflow_id, created_at);
create index workflow_steps_workflow_status_idx
  on public.workflow_steps(workflow_id, status);

-- ---------------------------------------------------------------------------
-- Quotations and email drafts
-- ---------------------------------------------------------------------------

create table public.quotations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  workflow_id uuid references public.workflows(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  quotation_number text not null,
  status text not null default 'draft',
  currency text not null default 'INR',
  subtotal numeric(14,2) not null default 0,
  discount_amount numeric(14,2) not null default 0,
  tax_rate numeric(5,2) not null default 0,
  tax_amount numeric(14,2) not null default 0,
  total numeric(14,2) not null default 0,
  notes text,
  validity_date date,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint quotations_number_length check (char_length(quotation_number) between 1 and 80),
  constraint quotations_number_per_org_unique unique (organization_id, quotation_number),
  constraint quotations_status check (status in ('draft', 'approved', 'rejected', 'sent', 'expired')),
  constraint quotations_currency_format check (currency ~ '^[A-Z]{3}$'),
  constraint quotations_subtotal_nonnegative check (subtotal >= 0),
  constraint quotations_discount_valid check (discount_amount >= 0 and discount_amount <= subtotal),
  constraint quotations_tax_rate_range check (tax_rate between 0 and 100),
  constraint quotations_tax_nonnegative check (tax_amount >= 0),
  constraint quotations_total_nonnegative check (total >= 0)
);

create index quotations_organization_status_idx
  on public.quotations(organization_id, status, created_at desc);
create index quotations_workflow_idx
  on public.quotations(workflow_id)
  where workflow_id is not null;

create table public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations(id) on delete cascade,
  description text not null,
  quantity numeric(14,3) not null,
  unit text not null default 'item',
  unit_price numeric(14,2) not null,
  line_total numeric(14,2) not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint quotation_items_description_not_blank check (char_length(trim(description)) > 0),
  constraint quotation_items_quantity_positive check (quantity > 0),
  constraint quotation_items_unit_not_blank check (char_length(trim(unit)) > 0),
  constraint quotation_items_unit_price_nonnegative check (unit_price >= 0),
  constraint quotation_items_line_total_nonnegative check (line_total >= 0),
  constraint quotation_items_sort_nonnegative check (sort_order >= 0)
);

create index quotation_items_quotation_sort_idx
  on public.quotation_items(quotation_id, sort_order, created_at);

create table public.email_drafts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  workflow_id uuid references public.workflows(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  quotation_id uuid references public.quotations(id) on delete set null,
  recipient_email text,
  subject text not null,
  body text not null,
  tone text not null default 'professional',
  status text not null default 'draft',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint email_drafts_recipient_length check (
    recipient_email is null or char_length(recipient_email) <= 320
  ),
  constraint email_drafts_subject_length check (char_length(subject) between 1 and 200),
  constraint email_drafts_body_not_blank check (char_length(trim(body)) > 0),
  constraint email_drafts_tone check (tone in ('professional', 'warm', 'concise')),
  constraint email_drafts_status check (status in ('draft', 'approved', 'rejected'))
);

create index email_drafts_organization_status_idx
  on public.email_drafts(organization_id, status, created_at desc);
create index email_drafts_workflow_idx
  on public.email_drafts(workflow_id)
  where workflow_id is not null;

-- ---------------------------------------------------------------------------
-- Conversations and events
-- ---------------------------------------------------------------------------

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  workflow_id uuid references public.workflows(id) on delete set null,
  created_by uuid references auth.users(id) on delete set null,
  title text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint conversations_title_length check (char_length(title) between 1 and 240)
);

create index conversations_organization_created_idx
  on public.conversations(organization_id, created_at desc);
create unique index conversations_workflow_unique_idx
  on public.conversations(workflow_id)
  where workflow_id is not null;

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  role text not null,
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint messages_role check (role in ('user', 'assistant', 'system')),
  constraint messages_content_not_blank check (char_length(trim(content)) > 0),
  constraint messages_metadata_object check (jsonb_typeof(metadata) = 'object')
);

create index messages_conversation_created_idx
  on public.messages(conversation_id, created_at);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  entity_type text,
  entity_id uuid,
  properties jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint events_type_length check (char_length(event_type) between 1 and 120),
  constraint events_entity_type_length check (entity_type is null or char_length(entity_type) <= 80),
  constraint events_properties_object check (jsonb_typeof(properties) = 'object')
);

create index events_organization_created_idx
  on public.events(organization_id, created_at desc);
create index events_organization_type_idx
  on public.events(organization_id, event_type, created_at desc);
create index events_entity_idx
  on public.events(entity_type, entity_id)
  where entity_id is not null;

-- ---------------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------------

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();
create trigger organizations_set_updated_at
  before update on public.organizations
  for each row execute procedure public.set_updated_at();
create trigger documents_set_updated_at
  before update on public.documents
  for each row execute procedure public.set_updated_at();
create trigger customers_set_updated_at
  before update on public.customers
  for each row execute procedure public.set_updated_at();
create trigger workflows_set_updated_at
  before update on public.workflows
  for each row execute procedure public.set_updated_at();
create trigger quotations_set_updated_at
  before update on public.quotations
  for each row execute procedure public.set_updated_at();
create trigger email_drafts_set_updated_at
  before update on public.email_drafts
  for each row execute procedure public.set_updated_at();
create trigger conversations_set_updated_at
  before update on public.conversations
  for each row execute procedure public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.documents enable row level security;
alter table public.document_chunks enable row level security;
alter table public.customers enable row level security;
alter table public.workflows enable row level security;
alter table public.workflow_steps enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_items enable row level security;
alter table public.email_drafts enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.events enable row level security;

create policy "Users can read their own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid());

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "Members can read their organizations"
  on public.organizations for select
  to authenticated
  using (public.is_organization_member(id));

create policy "Members can update their organizations"
  on public.organizations for update
  to authenticated
  using (public.is_organization_member(id))
  with check (public.is_organization_member(id));

create policy "Members can read organization membership"
  on public.organization_members for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Owners can manage organization membership"
  on public.organization_members for all
  to authenticated
  using (public.is_organization_owner(organization_id))
  with check (public.is_organization_owner(organization_id));

create policy "Members can read organization documents"
  on public.documents for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can create organization documents"
  on public.documents for insert
  to authenticated
  with check (
    public.is_organization_member(organization_id)
    and uploaded_by = auth.uid()
  );

create policy "Members can update organization documents"
  on public.documents for update
  to authenticated
  using (public.is_organization_member(organization_id))
  with check (public.is_organization_member(organization_id));

create policy "Members can delete organization documents"
  on public.documents for delete
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can read organization document chunks"
  on public.document_chunks for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can manage organization customers"
  on public.customers for all
  to authenticated
  using (public.is_organization_member(organization_id))
  with check (public.is_organization_member(organization_id));

create policy "Members can read organization workflows"
  on public.workflows for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can create organization workflows"
  on public.workflows for insert
  to authenticated
  with check (
    public.is_organization_member(organization_id)
    and created_by = auth.uid()
  );

create policy "Members can update organization workflows"
  on public.workflows for update
  to authenticated
  using (public.is_organization_member(organization_id))
  with check (public.is_organization_member(organization_id));

create policy "Members can delete organization workflows"
  on public.workflows for delete
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can manage workflow steps"
  on public.workflow_steps for all
  to authenticated
  using (
    exists (
      select 1 from public.workflows as workflow
      where workflow.id = workflow_steps.workflow_id
        and public.is_organization_member(workflow.organization_id)
    )
  )
  with check (
    exists (
      select 1 from public.workflows as workflow
      where workflow.id = workflow_steps.workflow_id
        and public.is_organization_member(workflow.organization_id)
    )
  );

create policy "Members can read organization quotations"
  on public.quotations for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can create organization quotations"
  on public.quotations for insert
  to authenticated
  with check (
    public.is_organization_member(organization_id)
    and created_by = auth.uid()
  );

create policy "Members can update organization quotations"
  on public.quotations for update
  to authenticated
  using (public.is_organization_member(organization_id))
  with check (public.is_organization_member(organization_id));

create policy "Members can delete organization quotations"
  on public.quotations for delete
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can manage quotation items"
  on public.quotation_items for all
  to authenticated
  using (
    exists (
      select 1 from public.quotations as quotation
      where quotation.id = quotation_items.quotation_id
        and public.is_organization_member(quotation.organization_id)
    )
  )
  with check (
    exists (
      select 1 from public.quotations as quotation
      where quotation.id = quotation_items.quotation_id
        and public.is_organization_member(quotation.organization_id)
    )
  );

create policy "Members can read organization email drafts"
  on public.email_drafts for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can create organization email drafts"
  on public.email_drafts for insert
  to authenticated
  with check (
    public.is_organization_member(organization_id)
    and created_by = auth.uid()
  );

create policy "Members can update organization email drafts"
  on public.email_drafts for update
  to authenticated
  using (public.is_organization_member(organization_id))
  with check (public.is_organization_member(organization_id));

create policy "Members can delete organization email drafts"
  on public.email_drafts for delete
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can read organization conversations"
  on public.conversations for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can create organization conversations"
  on public.conversations for insert
  to authenticated
  with check (
    public.is_organization_member(organization_id)
    and created_by = auth.uid()
  );

create policy "Members can update organization conversations"
  on public.conversations for update
  to authenticated
  using (public.is_organization_member(organization_id))
  with check (public.is_organization_member(organization_id));

create policy "Members can delete organization conversations"
  on public.conversations for delete
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can manage conversation messages"
  on public.messages for all
  to authenticated
  using (
    exists (
      select 1 from public.conversations as conversation
      where conversation.id = messages.conversation_id
        and public.is_organization_member(conversation.organization_id)
    )
  )
  with check (
    exists (
      select 1 from public.conversations as conversation
      where conversation.id = messages.conversation_id
        and public.is_organization_member(conversation.organization_id)
    )
  );

create policy "Members can read organization events"
  on public.events for select
  to authenticated
  using (public.is_organization_member(organization_id));

create policy "Members can create organization events"
  on public.events for insert
  to authenticated
  with check (
    public.is_organization_member(organization_id)
    and (user_id is null or user_id = auth.uid())
  );

-- ---------------------------------------------------------------------------
-- Private document storage
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'documents',
  'documents',
  false,
  20971520,
  array[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/csv'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Members can read organization document objects"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'documents'
    and exists (
      select 1
      from public.organization_members as membership
      where membership.user_id = auth.uid()
        and membership.organization_id::text = (storage.foldername(name))[1]
    )
  );

create policy "Members can upload organization document objects"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'documents'
    and exists (
      select 1
      from public.organization_members as membership
      where membership.user_id = auth.uid()
        and membership.organization_id::text = (storage.foldername(name))[1]
    )
  );

create policy "Members can update organization document objects"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'documents'
    and exists (
      select 1
      from public.organization_members as membership
      where membership.user_id = auth.uid()
        and membership.organization_id::text = (storage.foldername(name))[1]
    )
  )
  with check (
    bucket_id = 'documents'
    and exists (
      select 1
      from public.organization_members as membership
      where membership.user_id = auth.uid()
        and membership.organization_id::text = (storage.foldername(name))[1]
    )
  );

create policy "Members can delete organization document objects"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'documents'
    and exists (
      select 1
      from public.organization_members as membership
      where membership.user_id = auth.uid()
        and membership.organization_id::text = (storage.foldername(name))[1]
    )
  );
