create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text,
  attributes jsonb not null default '{}'::jsonb,
  price numeric(10, 2),
  compare_at_price numeric(10, 2),
  stock_quantity int not null default 0,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (jsonb_typeof(attributes) = 'object'),
  check (price is null or price >= 0),
  check (compare_at_price is null or compare_at_price >= 0),
  check (stock_quantity >= 0)
);

create trigger set_product_variants_updated_at
before update on public.product_variants
for each row
execute function public.set_updated_at();
