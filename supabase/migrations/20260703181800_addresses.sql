create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  label text,
  street text not null,
  number text not null,
  apartment text,
  comuna text not null,
  region text not null,
  phone text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
