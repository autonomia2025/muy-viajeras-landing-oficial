import Link from "next/link";
import { Heart } from "lucide-react";

export type ProductCardProduct = {
  slug: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  imageUrl: string | null;
  imageAlt: string | null;
};

function formatCLP(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
}

function isUsableImageUrl(url: string | null) {
  return Boolean(url && !url.includes("example.com"));
}

export function ProductCard({ product }: { product: ProductCardProduct }) {
  const hasOffer =
    product.compareAtPrice !== null && product.compareAtPrice > product.price;

  return (
    <Link
      href={`/producto/${product.slug}`}
      className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
    >
      <article className="overflow-hidden rounded-lg bg-white shadow-sm transition group-hover:-translate-y-1 group-hover:shadow-xl">
        <div
          className="relative aspect-square overflow-hidden bg-gradient-to-br from-pink-mist via-cream to-lavanda"
          style={
            isUsableImageUrl(product.imageUrl)
              ? {
                  backgroundImage: `url(${product.imageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
          aria-label={product.imageAlt ?? product.name}
        >
          {!isUsableImageUrl(product.imageUrl) ? (
            <div className="flex size-full items-end p-4">
              <span className="font-display text-3xl leading-none text-white/85 drop-shadow">
                {product.name}
              </span>
            </div>
          ) : null}

          <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/85 text-ruby-petals shadow-sm">
            <Heart aria-hidden="true" size={18} />
          </span>

          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-ruby-petals shadow-sm">
            {hasOffer ? "Oferta" : "Nuevo"}
          </span>
        </div>

        <div className="p-4">
          <h3 className="line-clamp-2 min-h-[3rem] font-display text-lg leading-tight text-ink">
            {product.name}
          </h3>
          <div className="mt-3 flex flex-wrap items-baseline gap-2">
            {hasOffer ? (
              <span className="text-sm font-semibold text-ink/45 line-through">
                {formatCLP(product.compareAtPrice as number)}
              </span>
            ) : null}
            <span
              className={`font-bold ${
                hasOffer ? "text-cherry-soda" : "text-ink"
              }`}
            >
              {formatCLP(product.price)}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
