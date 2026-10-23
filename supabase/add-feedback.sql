-- Run once in Supabase → SQL editor to store feedback form answers.
create table if not exists feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  rating int,
  reason text,
  completed text,
  why text,
  more text,
  name text,
  email text,
  page text
);
alter table feedback enable row level security;
-- Only the server (service role) writes/reads; no public policies needed.
