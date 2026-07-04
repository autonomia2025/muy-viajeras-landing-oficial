import type { Metadata } from "next";
import Link from "next/link";
import { Plane } from "lucide-react";
import { CatalogFilters, type CatalogFilterCategory } from "@/components/storefront/CatalogFilters";
import { CatalogPagination } from "@/components/storefront/CatalogPagination";
import { CatalogSort } from "@/components/storefront/CatalogSort";
import { ProductCard, type ProductCardProduct } from "@/components/storefront/ProductCard";
import { createClient } from "@/lib/supabase/server";

const PRODUCTS_PER_PAGE = 12;
const validSorts = ["recientes", "precio-asc", "precio-desc", "nombre"] as const;

type SortOption = (typeof validSorts)[number];

type CatalogSearchParams = {
  categoria?: string | string[];
  promociones?: string | string[];
  orden?: string | string[];
  pagina?: string | string[];
  q?: string | string[];
};

type ProductRow = {
  slug: string;
  name: string;
  base_price: number | string;
  compare_at_price: number | string | null;
  created_at: string;
  has_variants: boolean;
  categories: {
    name: string;
    slug: string;
  } | null;
  product_images?:
    | Array<{
        url: string;
        alt_text: string | null;
        is_primary: boolean;
        display_order: number;
      }>
    | null;
  product_variants?:
    | Array<{
        price: number | string | null;
        compare_at_price: number | string | null;
        stock_quantity: number;
      }>
    | null;
};

type CatalogProduct = ProductCardProduct & {
  createdAt: string;
  categoryName: string | null;
};

function getParam(
  searchParams: CatalogSearchParams,
  key: keyof CatalogSearchParams,
) {
  const value = searchParams[key];
  return Array.isArray(value) ? value[0] : value;
}

function parseCatalogParams(searchParams: CatalogSearchParams) {
  const rawSort = getParam(searchParams, "orden");
  const page = Math.max(Number(getParam(searchParams, "pagina") ?? 1) || 1, 1);
  const sort: SortOption = validSorts.includes(rawSort as SortOption)
    ? (rawSort as SortOption)
    : "recientes";

  return {
    categorySlug: getParam(searchParams, "categoria") ?? null,
    promotionsOnly: getParam(searchParams, "promociones") === "true",
    sort,
    page,
    query: getParam(searchParams, "q")?.trim() ?? "",
  };
}

async function getCategories() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("name, slug")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  return (data ?? []) as CatalogFilterCategory[];
}

async function getCategoryBySlug(slug: string | null) {
  if (!slug) {
    return null;
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id, name, slug")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  return data as { id: string; name: string; slug: string } | null;
}

function getEffectiveProduct(row: ProductRow): CatalogProduct {
  const basePrice = Number(row.base_price);
  const productCompareAt =
    row.compare_at_price === null ? null : Number(row.compare_at_price);
  const variantPrices = (row.product_variants ?? [])
    .map((variant) =>
      variant.price === null ? basePrice : Number(variant.price),
    )
    .filter((price) => Number.isFinite(price));
  const price =
    row.has_variants && variantPrices.length > 0
      ? Math.min(...variantPrices)
      : basePrice;
  const variantCompareAt = (row.product_variants ?? [])
    .map((variant) =>
      variant.compare_at_price === null
        ? null
        : Number(variant.compare_at_price),
    )
    .filter((value): value is number => value !== null && value > price);
  const compareAtPrice =
    productCompareAt !== null && productCompareAt > price
      ? productCompareAt
      : variantCompareAt.length > 0
        ? Math.min(...variantCompareAt)
        : null;
  const images = row.product_images ?? [];
  const primaryImage =
    images.find((image) => image.is_primary) ??
    [...images].sort((a, b) => a.display_order - b.display_order)[0];

  return {
    slug: row.slug,
    name: row.name,
    price,
    compareAtPrice,
    imageUrl: primaryImage?.url ?? null,
    imageAlt: primaryImage?.alt_text ?? row.name,
    createdAt: row.created_at,
    categoryName: row.categories?.name ?? null,
  };
}

function sortProducts(products: CatalogProduct[], sort: SortOption) {
  return [...products].sort((a, b) => {
    if (sort === "precio-asc") {
      return a.price - b.price;
    }

    if (sort === "precio-desc") {
      return b.price - a.price;
    }

    if (sort === "nombre") {
      return a.name.localeCompare(b.name, "es-CL");
    }

    return (
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  });
}

async function getCatalogData(searchParams: CatalogSearchParams) {
  const params = parseCatalogParams(searchParams);
  const [categories, activeCategory] = await Promise.all([
    getCategories(),
    getCategoryBySlug(params.categorySlug),
  ]);
  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select(
      "slug, name, base_price, compare_at_price, created_at, has_variants, categories(name, slug), product_images(url, alt_text, is_primary, display_order), product_variants(price, compare_at_price, stock_quantity)",
      { count: "exact" },
    )
    .eq("status", "active")
    .limit(1000);

  if (activeCategory) {
    query = query.eq("category_id", activeCategory.id);
  } else if (params.categorySlug) {
    return {
      ...params,
      categories,
      activeCategory: null,
      totalProducts: 0,
      totalPages: 1,
      products: [],
    };
  }

  if (params.query) {
    query = query.ilike("name", `%${params.query}%`);
  }

  const { data } = await query;
  let products = ((data ?? []) as unknown as ProductRow[]).map(getEffectiveProduct);

  if (params.promotionsOnly) {
    products = products.filter(
      (product) =>
        product.compareAtPrice !== null && product.compareAtPrice > product.price,
    );
  }

  const sortedProducts = sortProducts(products, params.sort);
  const totalProducts = sortedProducts.length;
  const totalPages = Math.max(Math.ceil(totalProducts / PRODUCTS_PER_PAGE), 1);
  const currentPage = Math.min(params.page, totalPages);
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;

  return {
    ...params,
    page: currentPage,
    categories,
    activeCategory,
    totalProducts,
    totalPages,
    products: sortedProducts.slice(start, start + PRODUCTS_PER_PAGE),
  };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<CatalogSearchParams>;
}): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const { categorySlug, promotionsOnly } = parseCatalogParams(resolvedSearchParams);
  const activeCategory = await getCategoryBySlug(categorySlug);
  const title = promotionsOnly
    ? "Promociones | Muy Viajeras"
    : activeCategory
      ? `${activeCategory.name} | Muy Viajeras`
      : "Catálogo | Muy Viajeras";

  return {
    title,
    description:
      "Catálogo de accesorios de viaje Muy Viajeras: maletas, organizadores, botellas, neceseres y documentos.",
  };
}

function getPageTitle({
  promotionsOnly,
  activeCategory,
}: {
  promotionsOnly: boolean;
  activeCategory: { name: string; slug: string } | null;
}) {
  if (promotionsOnly) {
    return "Promociones";
  }

  return activeCategory?.name ?? "Catálogo";
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<CatalogSearchParams>;
}) {
  const resolvedSearchParams = await searchParams;
  const catalog = await getCatalogData(resolvedSearchParams);
  const title = getPageTitle(catalog);

  return (
    <div className="bg-cream px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <nav className="text-sm font-semibold text-ink/55" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ruby-petals">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <Link href="/catalogo" className="hover:text-ruby-petals">
              Catálogo
            </Link>
            {catalog.activeCategory ? (
              <>
                <span className="mx-2">/</span>
                <span className="text-ruby-petals">{catalog.activeCategory.name}</span>
              </>
            ) : null}
          </nav>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-5xl text-ruby-petals sm:text-6xl">
                {title}
              </h1>
              <p className="mt-3 text-sm font-semibold text-ink/65">
                {catalog.totalProducts} productos encontrados
              </p>
            </div>
            <CatalogSort currentSort={catalog.sort} />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <CatalogFilters categories={catalog.categories} />

          <section aria-label="Productos del catálogo">
            {catalog.products.length > 0 ? (
              <>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                  {catalog.products.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
                <CatalogPagination
                  currentPage={catalog.page}
                  totalPages={catalog.totalPages}
                  searchParams={resolvedSearchParams}
                />
              </>
            ) : (
              <div className="grid min-h-[420px] place-items-center rounded-lg border border-bubblegum/50 bg-white/60 px-6 text-center shadow-sm">
                <div className="max-w-md">
                  <Plane
                    aria-hidden="true"
                    className="mx-auto text-cherry-soda"
                    size={46}
                  />
                  <h2 className="mt-5 font-display text-3xl text-ruby-petals">
                    No encontramos productos con esos filtros
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-ink/65">
                    Probemos despegar con menos filtros o una búsqueda más
                    amplia.
                  </p>
                  <Link
                    href="/catalogo"
                    className="mt-6 inline-flex rounded-full bg-cherry-soda px-6 py-3 text-sm font-bold text-white transition hover:bg-ruby-petals focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
                  >
                    Limpiar filtros
                  </Link>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
