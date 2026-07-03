create table public.payment_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id),
  mercadopago_payment_id text,
  event_type text,
  status text,
  raw_payload jsonb,
  created_at timestamptz not null default now()
);
