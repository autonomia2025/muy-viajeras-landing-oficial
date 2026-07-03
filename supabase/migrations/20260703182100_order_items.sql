create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  variant_id uuid references public.product_variants(id),
  product_name text not null,
  variant_attributes jsonb,
  quantity int not null check (quantity > 0),
  unit_price numeric(10, 2) not null,
  total_price numeric(10, 2) not null,
  check (variant_attributes is null or jsonb_typeof(variant_attributes) = 'object'),
  check (unit_price >= 0),
  check (total_price >= 0)
);
