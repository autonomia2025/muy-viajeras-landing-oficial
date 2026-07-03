create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  category_id uuid references public.categories(id),
  status text not null default 'draft' check (status in ('draft', 'active', 'archived')),
  has_variants boolean not null default false,
  base_price numeric(10, 2) not null default 0,
  compare_at_price numeric(10, 2),
  sku text,
  stock_quantity int,
  weight_kg numeric(6, 3),
  featured boolean not null default false,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (base_price >= 0),
  check (compare_at_price is null or compare_at_price >= 0),
  check (stock_quantity is null or stock_quantity >= 0),
  check (weight_kg is null or weight_kg >= 0)
);

create trigger set_products_updated_at
before update on public.products
for each row
execute function public.set_updated_at();
