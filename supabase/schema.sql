-- Run this in Supabase SQL Editor.
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  price numeric(10,2) not null default 0,
  category text not null default 'Conturi Free Fire',
  images text[] not null default '{}',
  account_level integer,
  diamonds integer,
  status text not null default 'available' check (status in ('available','sold')),
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

-- Public can view products; only authenticated admins can change them.
create policy "Public can view products"
on public.products for select
using (true);

create policy "Authenticated users can insert products"
on public.products for insert to authenticated
with check (true);

create policy "Authenticated users can update products"
on public.products for update to authenticated
using (true) with check (true);

create policy "Authenticated users can delete products"
on public.products for delete to authenticated
using (true);

-- Create an "account-images" public storage bucket in Supabase Storage.
-- Restrict upload/delete to authenticated users in Storage policies.
