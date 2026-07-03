create sequence public.mv_order_number_seq start 1;

create or replace function public.generate_order_number()
returns text
language sql
as $$
  select 'MV-' || lpad(nextval('public.mv_order_number_seq')::text, 5, '0');
$$;

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null default public.generate_order_number(),
  customer_id uuid references public.profiles(id),
  status text not null default 'pending' check (status in ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'approved', 'rejected', 'refunded')),
  subtotal numeric(10, 2) not null,
  shipping_cost numeric(10, 2) not null default 0,
  discount_total numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  currency text not null default 'CLP',
  coupon_code text,
  shipping_address jsonb not null,
  contact_email text not null,
  contact_phone text,
  mercadopago_preference_id text,
  mercadopago_payment_id text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (subtotal >= 0),
  check (shipping_cost >= 0),
  check (discount_total >= 0),
  check (total >= 0),
  check (jsonb_typeof(shipping_address) = 'object')
);

create trigger set_orders_updated_at
before update on public.orders
for each row
execute function public.set_updated_at();
