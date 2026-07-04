import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/storefront/ProductDetailClient";
import {
  ProductCard,
  type ProductCardProduct,
} from "@/components/storefront/ProductCard";
import type { ProductGalleryImage } from "@/components/storefront/ProductGallery";
import type {
  ProductInfoProduct,
  ProductInfoVariant,
} from "@/components/storefront/ProductInfo";
import { createClient } from "@/lib/supabase/server";

type ProductPageParams = {
  slug: string;
};

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
};

type ImageRow = {
  url: string;
  alt_text: string | null;
  is_primary: boolean;
  display_order: number;
};

type VariantRow = {
  id: string;
  attributes: Record<string, unknown>;
  price: number | string | null;
  compare_at_price: number | string | null;
  stock_quantity: number;
  image_url: string | null;
};

type ProductRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  status: string;
  has_variants: boolean;
  base_price: number | string;
  compare_at_price: number | string | null;
  stock_quantity: number | null;
  meta_description: string | null;
  categories: CategoryRow | null;
  product_images?: ImageRow[] | null;
  product_variants?: VariantRow[] | null;
};

type ProductDetailData = {
  product: ProductInfoProduct & {
    slug: string;
    metaDescription: string | null;
  };
  images: ProductGalleryImage[];
  variants: ProductInfoVariant[];
  relatedProducts: ProductCardProduct[];
};

function toNumber(value: number | string | null, fallback = 0) {
  if (value === null) {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizeAttributes(attributes: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(attributes).map(([key, value]) => [key, String(value)]),
  );
}

function getSortedImages(product: ProductRow) {
  return [...(product.product_images ?? [])].sort(
    (a, b) => a.display_order - b.display_order,
  );
}

function getProductImages(product: ProductRow): ProductGalleryImage[] {
  return getSortedImages(product).map((image) => ({
    url: image.url,
    alt: image.alt_text ?? product.name,
  }));
}

function getProductVariants(product: ProductRow): ProductInfoVariant[] {
  return (product.product_variants ?? []).map((variant) => ({
    id: variant.id,
    attributes: normalizeAttributes(variant.attributes),
    price: toNumber(variant.price, toNumber(product.base_price)),
    compareAtPrice:
      variant.compare_at_price === null
        ? null
        : toNumber(variant.compare_at_price),
    stockQuantity: variant.stock_quantity,
    imageUrl: variant.image_url,
  }));
}

function getEffectiveCardProduct(product: ProductRow): ProductCardProduct {
  const basePrice = toNumber(product.base_price);
  const variants = getProductVariants(product);
  const variantPrices = variants.map((variant) => variant.price);
  const price =
    product.has_variants && variantPrices.length > 0
      ? Math.min(...variantPrices)
      : basePrice;
  const productCompareAt =
    product.compare_at_price === null
      ? null
      : toNumber(product.compare_at_price);
  const variantCompareAtPrices = variants
    .map((variant) => variant.compareAtPrice)
    .filter((value): value is number => value !== null && value > price);
  const compareAtPrice =
    productCompareAt !== null && productCompareAt > price
      ? productCompareAt
      : variantCompareAtPrices.length > 0
        ? Math.min(...variantCompareAtPrices)
        : null;
  const images = getSortedImages(product);
  const primaryImage =
    images.find((image) => image.is_primary) ?? images[0] ?? null;

  return {
    slug: product.slug,
    name: product.name,
    price,
    compareAtPrice,
    imageUrl: primaryImage?.url ?? null,
    imageAlt: primaryImage?.alt_text ?? product.name,
  };
}

function getPrimaryProductPrice(
  product: ProductInfoProduct,
  variants: ProductInfoVariant[],
) {
  if (!product.hasVariants || variants.length === 0) {
    return product.basePrice;
  }

  return Math.min(...variants.map((variant) => variant.price));
}

function getTotalStock(product: ProductInfoProduct, variants: ProductInfoVariant[]) {
  if (!product.hasVariants) {
    return product.stockQuantity;
  }

  return variants.reduce((total, variant) => total + variant.stockQuantity, 0);
}

function getMetaDescription(product: ProductDetailData["product"]) {
  if (product.metaDescription) {
    return product.metaDescription;
  }

  return (
    product.description?.replace(/\s+/g, " ").trim().slice(0, 150) ??
    "Accesorios de viaje Muy Viajeras para acompañarte en cada aventura."
  );
}

async function fetchProduct(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, description, status, has_variants, base_price, compare_at_price, stock_quantity, meta_description, categories(id, name, slug), product_images(url, alt_text, is_primary, display_order), product_variants(id, attributes, price, compare_at_price, stock_quantity, image_url)",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data as unknown as ProductRow | null;
}

async function fetchRelatedProducts(product: ProductRow) {
  if (!product.categories?.id) {
    return [];
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, description, status, has_variants, base_price, compare_at_price, stock_quantity, meta_description, categories(id, name, slug), product_images(url, alt_text, is_primary, display_order), product_variants(id, attributes, price, compare_at_price, stock_quantity, image_url)",
    )
    .eq("status", "active")
    .eq("category_id", product.categories.id)
    .neq("id", product.id)
    .order("created_at", { ascending: false })
    .limit(4);

  if (error) {
    throw error;
  }

  return ((data ?? []) as unknown as ProductRow[]).map(getEffectiveCardProduct);
}

async function getProductDetail(slug: string): Promise<ProductDetailData | null> {
  const row = await fetchProduct(slug);

  if (!row || row.status !== "active") {
    return null;
  }

  const variants = getProductVariants(row);
  const relatedProducts = await fetchRelatedProducts(row);

  return {
    product: {
      slug: row.slug,
      name: row.name,
      description: row.description,
      basePrice: toNumber(row.base_price),
      compareAtPrice:
        row.compare_at_price === null ? null : toNumber(row.compare_at_price),
      hasVariants: row.has_variants,
      stockQuantity: row.stock_quantity ?? 0,
      metaDescription: row.meta_description,
      category: row.categories
        ? {
            name: row.categories.name,
            slug: row.categories.slug,
          }
        : null,
    },
    images: getProductImages(row),
    variants,
    relatedProducts,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<ProductPageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProductDetail(slug);

  if (!data) {
    return {
      title: "Producto no encontrado | Muy Viajeras",
    };
  }

  return {
    title: `${data.product.name} | Muy Viajeras`,
    description: getMetaDescription(data.product),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<ProductPageParams>;
}) {
  const { slug } = await params;
  const data = await getProductDetail(slug);

  if (!data) {
    notFound();
  }

  const productImages = data.images.map((image) => image.url).filter(Boolean);
  const totalStock = getTotalStock(data.product, data.variants);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: data.product.name,
    image: productImages,
    description: getMetaDescription(data.product),
    offers: {
      "@type": "Offer",
      priceCurrency: "CLP",
      price: getPrimaryProductPrice(data.product, data.variants),
      availability:
        totalStock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="bg-cream">
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <ProductDetailClient
            product={data.product}
            images={data.images}
            variants={data.variants}
          />

          {data.relatedProducts.length > 0 ? (
            <section className="mt-16">
              <h2 className="font-display text-3xl text-ink sm:text-4xl">
                También te puede gustar
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {data.relatedProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </section>
          ) : null}
        </section>
      </main>
    </>
  );
}
