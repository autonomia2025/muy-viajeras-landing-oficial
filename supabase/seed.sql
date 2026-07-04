insert into public.categories (slug, name, description, display_order)
values
  ('maletas', 'Maletas', 'Maletas rígidas y livianas para viajes cortos y largos.', 10),
  ('organizadores', 'Organizadores', 'Packing cubes y bolsas para ordenar la maleta.', 20),
  ('neceseres-y-accesorios', 'Neceseres y Accesorios', 'Neceseres, estuches y accesorios pequeños de viaje.', 30),
  ('botellas-y-termos', 'Botellas y Termos', 'Botellas reutilizables y termos para llevar en ruta.', 40),
  ('pasaportes-y-documentos', 'Pasaportes y Documentos', 'Portapasaportes, porta documentos y etiquetas de equipaje.', 50)
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  display_order = excluded.display_order,
  is_active = true;

insert into public.collections (slug, name, description)
values
  ('promociones', 'Promociones', 'Ofertas especiales y packs destacados de temporada.')
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  is_active = true;

insert into public.products (
  slug,
  name,
  description,
  category_id,
  status,
  has_variants,
  base_price,
  compare_at_price,
  sku,
  stock_quantity,
  weight_kg,
  featured,
  meta_title,
  meta_description
)
values
  (
    'maleta-cabina-rosa-atacama',
    'Maleta Cabina Rosa Atacama',
    'Maleta rígida carry-on con ruedas 360, interior forrado y candado integrado.',
    (select id from public.categories where slug = 'maletas'),
    'active',
    false,
    64990,
    79990,
    'MV-MAL-ATACAMA-ROSA',
    18,
    2.650,
    true,
    'Maleta cabina rosa Atacama',
    'Maleta carry-on rosa para viajes dentro y fuera de Chile.'
  ),
  (
    'set-packing-cubes-valparaiso',
    'Set Packing Cubes Valparaíso',
    'Set de organizadores livianos para separar ropa, accesorios y zapatos dentro de la maleta.',
    (select id from public.categories where slug = 'organizadores'),
    'active',
    true,
    24990,
    null,
    null,
    null,
    0.420,
    true,
    'Set de packing cubes Valparaíso',
    'Organizadores de equipaje en colores viajeros para ordenar la maleta.'
  ),
  (
    'botella-termica-santiago-750ml',
    'Botella Térmica Santiago 750ml',
    'Botella de acero inoxidable con tapa hermética, ideal para vuelos, playa y caminatas.',
    (select id from public.categories where slug = 'botellas-y-termos'),
    'active',
    false,
    18990,
    null,
    'MV-BOT-SCL-750',
    35,
    0.380,
    false,
    'Botella térmica Santiago 750ml',
    'Botella reutilizable para llevar agua, té o café durante tus viajes.'
  ),
  (
    'portapasaporte-patagonia',
    'Portapasaporte Patagonia',
    'Portapasaporte suave con bolsillos internos para documentos, tarjetas y boarding pass.',
    (select id from public.categories where slug = 'pasaportes-y-documentos'),
    'active',
    true,
    12990,
    15990,
    null,
    null,
    0.090,
    false,
    'Portapasaporte Patagonia',
    'Portapasaporte con variantes de color para documentos de viaje.'
  )
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  category_id = excluded.category_id,
  status = excluded.status,
  has_variants = excluded.has_variants,
  base_price = excluded.base_price,
  compare_at_price = excluded.compare_at_price,
  sku = excluded.sku,
  stock_quantity = excluded.stock_quantity,
  weight_kg = excluded.weight_kg,
  featured = excluded.featured,
  meta_title = excluded.meta_title,
  meta_description = excluded.meta_description;

delete from public.product_variants
where sku in (
  'MV-PC-VALPO-LILA',
  'MV-PC-VALPO-CREMA',
  'MV-PC-VALPO-ROSA',
  'MV-PC-VALPO-VERDE',
  'MV-PP-PAT-ROSA',
  'MV-PP-PAT-LAVANDA'
);

insert into public.product_variants (
  product_id,
  sku,
  attributes,
  price,
  compare_at_price,
  stock_quantity,
  image_url
)
values
  (
    (select id from public.products where slug = 'set-packing-cubes-valparaiso'),
    'MV-PC-VALPO-LILA',
    '{"color":"Lila"}'::jsonb,
    24990,
    null,
    24,
    'https://example.com/images/packing-cubes-lila.jpg'
  ),
  (
    (select id from public.products where slug = 'set-packing-cubes-valparaiso'),
    'MV-PC-VALPO-CREMA',
    '{"color":"Crema"}'::jsonb,
    24990,
    null,
    20,
    'https://example.com/images/packing-cubes-crema.jpg'
  ),
  (
    (select id from public.products where slug = 'set-packing-cubes-valparaiso'),
    'MV-PC-VALPO-ROSA',
    '{"color":"Rosa"}'::jsonb,
    24990,
    null,
    28,
    'https://example.com/images/packing-cubes-rosa.jpg'
  ),
  (
    (select id from public.products where slug = 'set-packing-cubes-valparaiso'),
    'MV-PC-VALPO-VERDE',
    '{"color":"Verde"}'::jsonb,
    24990,
    null,
    0,
    'https://example.com/images/packing-cubes-verde.jpg'
  ),
  (
    (select id from public.products where slug = 'portapasaporte-patagonia'),
    'MV-PP-PAT-ROSA',
    '{"color":"Rosa"}'::jsonb,
    12990,
    15990,
    40,
    'https://example.com/images/portapasaporte-rosa.jpg'
  ),
  (
    (select id from public.products where slug = 'portapasaporte-patagonia'),
    'MV-PP-PAT-LAVANDA',
    '{"color":"Lavanda"}'::jsonb,
    12990,
    15990,
    32,
    'https://example.com/images/portapasaporte-lavanda.jpg'
  );

delete from public.product_images
where url in (
  'https://example.com/images/maleta-cabina-rosa-atacama.jpg',
  'https://example.com/images/set-packing-cubes-valparaiso.jpg',
  'https://example.com/images/botella-termica-santiago.jpg',
  'https://example.com/images/portapasaporte-patagonia.jpg'
);

insert into public.product_images (product_id, url, alt_text, display_order, is_primary)
values
  (
    (select id from public.products where slug = 'maleta-cabina-rosa-atacama'),
    'https://example.com/images/maleta-cabina-rosa-atacama.jpg',
    'Maleta cabina rosa de Muy Viajeras',
    10,
    true
  ),
  (
    (select id from public.products where slug = 'set-packing-cubes-valparaiso'),
    'https://example.com/images/set-packing-cubes-valparaiso.jpg',
    'Set de packing cubes en tonos lila, crema y rosa',
    10,
    true
  ),
  (
    (select id from public.products where slug = 'botella-termica-santiago-750ml'),
    'https://example.com/images/botella-termica-santiago.jpg',
    'Botella térmica rosada con stickers de viaje',
    10,
    true
  ),
  (
    (select id from public.products where slug = 'portapasaporte-patagonia'),
    'https://example.com/images/portapasaporte-patagonia.jpg',
    'Portapasaporte para documentos de viaje',
    10,
    true
  );

insert into public.collection_products (collection_id, product_id)
values
  (
    (select id from public.collections where slug = 'promociones'),
    (select id from public.products where slug = 'maleta-cabina-rosa-atacama')
  ),
  (
    (select id from public.collections where slug = 'promociones'),
    (select id from public.products where slug = 'portapasaporte-patagonia')
  )
on conflict do nothing;
