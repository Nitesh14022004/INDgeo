create extension if not exists "pgcrypto";

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text not null,
  phone text,
  service text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  constraint contact_submissions_status_check check (status in ('new', 'contacted', 'closed'))
);

alter table public.contact_submissions enable row level security;

revoke all on table public.contact_submissions from anon, authenticated, public;
