import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProductCard, type ProductCardProduct } from "./ProductCard";

type ProductRow = {
  slug: string;
  name: string;
  base_price: number | string;
  compare_at_price: number | string | null;
  product_images?:
    | Array<{
        url: string;
        alt_text: string | null;
        is_primary: boolean;
        display_order: number;
      }>
    | null;
};

async function getFeaturedProducts(): Promise<ProductCardProduct[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select(
        "slug, name, base_price, compare_at_price, product_images(url, alt_text, is_primary, display_order)",
      )
      .eq("featured", true)
      .eq("status", "active")
      .limit(8);

    if (error) {
      return [];
    }

    return ((data ?? []) as ProductRow[]).map((product) => {
      const images = product.product_images ?? [];
      const primaryImage =
        images.find((image) => image.is_primary) ??
        [...images].sort((a, b) => a.display_order - b.display_order)[0];

      return {
        slug: product.slug,
        name: product.name,
        price: Number(product.base_price),
        compareAtPrice:
          product.compare_at_price === null
            ? null
            : Number(product.compare_at_price),
        imageUrl: primaryImage?.url ?? null,
        imageAlt: primaryImage?.alt_text ?? product.name,
      };
    });
  } catch {
    return [];
  }
}

export async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-cherry-soda">
              Favoritos para partir
            </p>
            <h2 className="mt-2 font-display text-4xl text-ruby-petals sm:text-5xl">
              Destacados
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-ruby-petals transition hover:bg-pink-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals sm:inline-flex"
          >
            Ver todo
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
