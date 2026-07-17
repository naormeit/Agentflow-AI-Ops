-- Organization isolation smoke test.
-- Run against a disposable local Supabase database after migrations:
-- psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/tests/rls.sql

begin;

insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
)
values
  (
    '00000000-0000-0000-0000-000000000000',
    '90000000-0000-4000-8000-000000000001',
    'authenticated',
    'authenticated',
    'rls-a@agentflow.test',
    '',
    now(),
    '{}'::jsonb,
    '{}'::jsonb,
    now(),
    now(),
    '',
    '',
    '',
    ''
  ),
  (
    '00000000-0000-0000-0000-000000000000',
    '90000000-0000-4000-8000-000000000002',
    'authenticated',
    'authenticated',
    'rls-b@agentflow.test',
    '',
    now(),
    '{}'::jsonb,
    '{}'::jsonb,
    now(),
    now(),
    '',
    '',
    '',
    ''
  );

insert into public.organizations (id, name, slug, currency, default_tax_rate)
values
  ('91000000-0000-4000-8000-000000000001', 'RLS Organization A', 'rls-organization-a', 'INR', 18),
  ('91000000-0000-4000-8000-000000000002', 'RLS Organization B', 'rls-organization-b', 'INR', 18);

insert into public.organization_members (organization_id, user_id, role)
values
  ('91000000-0000-4000-8000-000000000001', '90000000-0000-4000-8000-000000000001', 'owner'),
  ('91000000-0000-4000-8000-000000000002', '90000000-0000-4000-8000-000000000002', 'owner');

insert into public.customers (id, organization_id, name, email)
values
  ('92000000-0000-4000-8000-000000000001', '91000000-0000-4000-8000-000000000001', 'Customer A', 'a@example.test'),
  ('92000000-0000-4000-8000-000000000002', '91000000-0000-4000-8000-000000000002', 'Customer B', 'b@example.test');

set local role authenticated;
set local request.jwt.claim.sub = '90000000-0000-4000-8000-000000000001';
set local request.jwt.claims = '{"sub":"90000000-0000-4000-8000-000000000001","role":"authenticated"}';

do $$
declare
  visible_organizations integer;
  visible_customers integer;
begin
  select count(*) into visible_organizations
  from public.organizations
  where id in (
    '91000000-0000-4000-8000-000000000001',
    '91000000-0000-4000-8000-000000000002'
  );

  if visible_organizations <> 1 then
    raise exception 'RLS failure: user A should see exactly one organization, saw %.', visible_organizations;
  end if;

  select count(*) into visible_customers
  from public.customers
  where id in (
    '92000000-0000-4000-8000-000000000001',
    '92000000-0000-4000-8000-000000000002'
  );

  if visible_customers <> 1 then
    raise exception 'RLS failure: user A should see exactly one customer, saw %.', visible_customers;
  end if;
end;
$$;

do $$
begin
  begin
    insert into public.documents (
      organization_id,
      uploaded_by,
      name,
      storage_path,
      mime_type,
      file_size
    ) values (
      '91000000-0000-4000-8000-000000000002',
      '90000000-0000-4000-8000-000000000001',
      'unauthorized.txt',
      '91000000-0000-4000-8000-000000000002/test/unauthorized.txt',
      'text/plain',
      12
    );

    raise exception 'RLS failure: cross-organization document insert unexpectedly succeeded.';
  exception
    when insufficient_privilege then
      null;
  end;
end;
$$;

reset role;

rollback;
