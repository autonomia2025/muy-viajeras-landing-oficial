# Muy Viajeras - Contexto del proyecto

## Descripción del negocio y objetivo

Muy Viajeras es un e-commerce chileno de accesorios de viaje: maletas, organizadores de equipaje, neceseres, botellas, portapasaportes y productos relacionados. El objetivo es construir un storefront público para ventas en Chile y un panel administrativo tipo Shopify, autogestionable, con productos simples y productos con variantes de color/tamaño.

## Stack técnico

- Next.js 14+ con App Router, TypeScript y Tailwind CSS.
- React 19.
- Supabase para base de datos y autenticación.
- `@supabase/supabase-js` y `@supabase/ssr`.
- Supabase Auth para proteger el panel administrativo.
- MercadoPago como pasarela de pago.
- Vercel para deploy.

## Design tokens

Colores de marca:

- `--pink-mist: #F7DAE7` - fondos suaves, backgrounds.
- `--bubblegum: #E2B4C1` - acentos secundarios, hover states.
- `--cherry-soda: #D38C9D` - botones, elementos de acción.
- `--ruby-petals: #A55166` - texto de énfasis, botones primarios oscuros.
- `--lavanda: #B8A9E8` - complementario para acentos tipo "Chile" en headlines.
- `--cream: #FAF6F2` - neutro cálido para fondos alternos.
- `--ink: #2E2530` - texto principal, casi negro con tinte morado, NO negro puro.

Tipografía:

- `font-script`: Playfair Display italic, para titulares hero y marca.
- `font-display`: Fraunces bold, para palabras de énfasis.
- `font-sans`: Poppins, para navegación, body y UI.

## Estructura de carpetas

- `app/(storefront)/` - páginas públicas del e-commerce.
- `app/(admin)/` - panel administrativo.
- `app/api/` - route handlers, webhooks MercadoPago y endpoints internos.
- `components/ui/` - componentes base reutilizables: botones, inputs, cards.
- `components/storefront/` - componentes específicos del sitio público.
- `components/admin/` - componentes específicos del panel administrativo.
- `lib/supabase/` - clientes Supabase para browser y server components.
- `lib/utils/` - utilidades compartidas.
- `types/` - tipos TypeScript del dominio.

## Convenciones

El panel admin vive en `app/(admin)` y debe quedar protegido por Supabase Auth con rol `admin`. Las rutas públicas viven en `app/(storefront)`. No conectar credenciales reales en el repositorio; usar `.env.local` localmente y `.env.local.example` como referencia.

## Panel admin

Rutas:

- `/admin/login` - login privado con Supabase Auth; valida email/password y luego `profiles.role = 'admin'`.
- `/admin` - dashboard protegido con métricas reales de Supabase.
- `/admin/productos`, `/admin/categorias`, `/admin/pedidos`, `/admin/clientes`, `/admin/cupones`, `/admin/configuracion` - secciones placeholder dentro del shell, listas para CRUD posterior.

Protección:

- `middleware.ts` protege todo `/admin/*` excepto `/admin/login`.
- Si no hay sesión, redirige a `/admin/login`.
- Si la sesión existe pero `profiles.role != 'admin'`, redirige al storefront con `?error=unauthorized`.
- Las políticas RLS siguen siendo la seguridad real de datos; el middleware solo mejora UX y corta navegación.

Crear usuario admin manualmente:

1. Crear el usuario en Supabase Auth Dashboard.
2. Confirmar que exista su fila en `public.profiles`.
3. Ejecutar:

```sql
update public.profiles
set role = 'admin'
where id = '<USER_ID_DE_AUTH>';
```

## Schema de base de datos

Tablas:

- `profiles` - perfil extendido de `auth.users`, datos de contacto y rol `customer`/`admin`.
- `categories` - categorías y subcategorías del catálogo público.
- `collections` - agrupaciones editoriales/comerciales como Promociones o Destacados.
- `products` - productos base, simples o con variantes, con precios, stock simple y SEO.
- `collection_products` - tabla puente entre colecciones y productos.
- `product_images` - imágenes del producto con orden visual y marca de principal.
- `product_variants` - variantes por atributos JSONB como color o tamaño, con precio y stock propios.
- `addresses` - direcciones guardadas por cliente para despacho.
- `coupons` - cupones activos o programados para checkout.
- `orders` - pedidos con snapshot de dirección, estados de pago/envío y datos MercadoPago.
- `order_items` - líneas de pedido con snapshot de producto, variante, precio y cantidad.
- `payment_events` - log de webhooks de MercadoPago para auditoría.

RLS resumido:

- RLS está habilitado en todas las tablas públicas.
- `categories`, `collections`, `collection_products` y `product_images` permiten `SELECT` público; escritura solo admin.
- `products` permite `SELECT` público solo si `status = 'active'`; admin ve y administra todo.
- `product_variants` permite `SELECT` público solo si el producto padre está activo; admin administra todo.
- `profiles` permite a cada usuario ver/actualizar su propia fila; admin puede ver todas. Un usuario no puede cambiar su propio rol por updates públicos.
- `addresses` permite CRUD al propietario y `SELECT` global a admin.
- `coupons` permite `SELECT` público de cupones activos; admin administra todo.
- `orders` y `order_items` permiten a clientes ver solo sus pedidos; no hay inserts públicos de checkout. Admin administra todo.
- `payment_events` no tiene acceso público; service role lo usa en webhooks y admin solo puede consultar.

## REFERENCIA VISUAL OBLIGATORIA para el Home (Fase 2, aún no construida)

Replicar fielmente este layout como target exacto:

* Header: logo circular con ilustración de avión+corazón+maleta, "Muy Viajeras" en script rosa sobre "CHILE" en mayúsculas rosa debajo; nav (Inicio, Catálogo, Promociones, Organizadores, Accesorios, Más), iconos de búsqueda/cuenta/carrito a la derecha
* Hero: foto de fondo de pueblo costero chileno con montañas nevadas, cielo atardecer rosa/lila, palmera a la derecha
* Sello postal decorativo arriba a la izquierda: "VIAJAR ES VIVIR" con ícono de avión, estilo timbre circular
* Silueta del mapa de Chile en rosa translúcido como elemento decorativo detrás del texto
* Texto hero: "Muy Viajeras?" en script rosa grande + "Chile" en serif bold lila/lavanda aún más grande debajo
* Líneas punteadas decorativas simulando rutas de vuelo, con iconitos de avión
* Subtítulo: "Accesorios de viaje que te acompañan a cualquier aventura ♥"
* Botón CTA: píldora rosa sólida "Browse all latest products" con flecha
* A la derecha, señaléticas de madera apuntando en diagonal con textos: Aventuras, Recuerdos, Destino, Libertad — cada una con ícono de corazón
* Fila inferior de fotografía de producto real superpuesta al hero: maleta rosa, packing cubes lila y crema, portapasaportes, botella rosa con stickers, peluche de viaje rosa

## Estado actual

Proyecto Supabase real: `muy-viajeras` (`liasjkgjmqlvydlgihfc`) en región `sa-east-1` (South America - São Paulo).

Auth + shell del dashboard completos y validados (middleware + RLS). Próxima fase: CRUD de productos y categorías desde el panel.
