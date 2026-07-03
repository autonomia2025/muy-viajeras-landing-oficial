create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.collection_products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.addresses enable row level security;
alter table public.coupons enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_events enable row level security;

create policy "Profiles are visible to owners"
on public.profiles for select
to authenticated
using (id = auth.uid());

create policy "Profiles are updatable by owners"
on public.profiles for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "Profiles are visible to admins"
on public.profiles for select
to authenticated
using (public.is_admin());

create policy "Categories are publicly readable"
on public.categories for select
to anon, authenticated
using (true);

create policy "Categories are manageable by admins"
on public.categories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Collections are publicly readable"
on public.collections for select
to anon, authenticated
using (true);

create policy "Collections are manageable by admins"
on public.collections for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Collection products are publicly readable"
on public.collection_products for select
to anon, authenticated
using (true);

create policy "Collection products are manageable by admins"
on public.collection_products for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Product images are publicly readable"
on public.product_images for select
to anon, authenticated
using (true);

create policy "Product images are manageable by admins"
on public.product_images for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Active products are publicly readable"
on public.products for select
to anon, authenticated
using (status = 'active');

create policy "Products are manageable by admins"
on public.products for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Active product variants are publicly readable"
on public.product_variants for select
to anon, authenticated
using (
  exists (
    select 1
    from public.products
    where products.id = product_variants.product_id
      and products.status = 'active'
  )
);

create policy "Product variants are manageable by admins"
on public.product_variants for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Addresses are visible to owners"
on public.addresses for select
to authenticated
using (customer_id = auth.uid());

create policy "Addresses are insertable by owners"
on public.addresses for insert
to authenticated
with check (customer_id = auth.uid());

create policy "Addresses are updatable by owners"
on public.addresses for update
to authenticated
using (customer_id = auth.uid())
with check (customer_id = auth.uid());

create policy "Addresses are deletable by owners"
on public.addresses for delete
to authenticated
using (customer_id = auth.uid());

create policy "Addresses are visible to admins"
on public.addresses for select
to authenticated
using (public.is_admin());

create policy "Active coupons are publicly readable"
on public.coupons for select
to anon, authenticated
using (is_active = true);

create policy "Coupons are manageable by admins"
on public.coupons for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Orders are visible to customers"
on public.orders for select
to authenticated
using (customer_id = auth.uid());

create policy "Orders are manageable by admins"
on public.orders for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Order items are visible to order customers"
on public.order_items for select
to authenticated
using (
  exists (
    select 1
    from public.orders
    where orders.id = order_items.order_id
      and orders.customer_id = auth.uid()
  )
);

create policy "Order items are manageable by admins"
on public.order_items for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Payment events are visible to admins"
on public.payment_events for select
to authenticated
using (public.is_admin());
