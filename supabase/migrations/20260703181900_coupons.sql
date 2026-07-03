create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  type text not null check (type in ('percentage', 'fixed')),
  value numeric(10, 2) not null,
  min_purchase numeric(10, 2),
  usage_limit int,
  used_count int not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  check (value >= 0),
  check (min_purchase is null or min_purchase >= 0),
  check (usage_limit is null or usage_limit >= 0),
  check (used_count >= 0)
);
