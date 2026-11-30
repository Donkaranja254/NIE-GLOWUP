-- Run this ONCE in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists public.records (
  coll text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (coll, id)
);
alter table public.records enable row level security;
drop policy if exists "glowup open access" on public.records;
create policy "glowup open access" on public.records
  for all to anon using (true) with check (true);
