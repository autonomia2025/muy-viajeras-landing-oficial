"use client";

import Link from "next/link";
import { Heart, Minus, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { TrustBadges } from "@/components/storefront/TrustBadges";

export type ProductInfoProduct = {
  name: string;
  description: string | null;
  basePrice: number;
  compareAtPrice: number | null;
  hasVariants: boolean;
  stockQuantity: number;
  category: {
    name: string;
    slug: string;
  } | null;
};

export type ProductInfoVariant = {
  id: string;
  attributes: Record<string, string>;
  price: number;
  compareAtPrice: number | null;
  stockQuantity: number;
  imageUrl: string | null;
};

function formatCLP(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);
}

function labelizeAttribute(value: string) {
  const labels: Record<string, string> = {
    color: "Color",
    size: "Tamaño",
    tamano: "Tamaño",
  };

  return labels[value] ?? value.charAt(0).toUpperCase() + value.slice(1);
}

function getSwatchColor(value: string) {
  const colors: Record<string, string> = {
    crema: "#FAF6F2",
    lavanda: "#B8A9E8",
    lila: "#B8A9E8",
    rosa: "#D38C9D",
    rosado: "#D38C9D",
    negro: "#2E2530",
    blanco: "#FFFFFF",
  };

  return colors[value.toLowerCase()] ?? null;
}

function attributesMatch(
  variantAttributes: Record<string, string>,
  selected: Record<string, string>,
) {
  return Object.entries(selected).every(
    ([key, value]) => !value || variantAttributes[key] === value,
  );
}

function getExactVariant(
  variants: ProductInfoVariant[],
  selected: Record<string, string>,
  attributeKeys: string[],
) {
  if (attributeKeys.some((key) => !selected[key])) {
    return null;
  }

  return (
    variants.find((variant) =>
      attributeKeys.every(
        (key) => variant.attributes[key] === selected[key],
      ),
    ) ?? null
  );
}

function getStockLabel(stock: number | null, needsSelection: boolean) {
  if (needsSelection) {
    return "Selecciona una opción";
  }

  if (!stock || stock <= 0) {
    return "Agotado";
  }

  if (stock <= 5) {
    return `Últimas ${stock} unidades`;
  }

  return "En stock";
}

export function ProductInfo({
  product,
  variants,
  onVariantImageChange,
}: {
  product: ProductInfoProduct;
  variants: ProductInfoVariant[];
  onVariantImageChange: (url: string | null) => void;
}) {
  const attributeKeys = useMemo(
    () =>
      Array.from(
        new Set(variants.flatMap((variant) => Object.keys(variant.attributes))),
      ),
    [variants],
  );
  const optionsByAttribute = useMemo(
    () =>
      attributeKeys.map((key) => ({
        key,
        values: Array.from(
          new Set(
            variants
              .map((variant) => variant.attributes[key])
              .filter((value): value is string => Boolean(value)),
          ),
        ),
      })),
    [attributeKeys, variants],
  );
  const minVariant = useMemo(
    () =>
      variants.reduce<ProductInfoVariant | null>((lowest, variant) => {
        if (!lowest || variant.price < lowest.price) {
          return variant;
        }

        return lowest;
      }, null),
    [variants],
  );
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");
  const selectedVariant = getExactVariant(variants, selected, attributeKeys);
  const needsVariantSelection =
    product.hasVariants && attributeKeys.some((key) => !selected[key]);
  const activePrice = selectedVariant?.price ?? minVariant?.price ?? product.basePrice;
  const activeCompareAtPrice =
    selectedVariant?.compareAtPrice ??
    minVariant?.compareAtPrice ??
    product.compareAtPrice;
  const stock = product.hasVariants
    ? selectedVariant?.stockQuantity ?? null
    : product.stockQuantity;
  const hasStock = !needsVariantSelection && stock !== null && stock > 0;
  const stockLabel = getStockLabel(stock, needsVariantSelection);
  const pricePrefix =
    product.hasVariants && !selectedVariant ? "Desde " : "";
  const maxQuantity = Math.max(stock ?? 1, 1);
  const safeQuantity = Math.min(quantity, maxQuantity);

  function selectOption(key: string, value: string) {
    setSelected((current) => {
      const nextSelected = {
        ...current,
        [key]: current[key] === value ? "" : value,
      };
      const nextVariant = getExactVariant(variants, nextSelected, attributeKeys);

      onVariantImageChange(nextVariant?.imageUrl ?? null);

      return nextSelected;
    });
    setNotice("");
  }

  function isOptionSoldOut(key: string, value: string) {
    const candidate = { ...selected, [key]: value };
    const matchingVariants = variants.filter((variant) =>
      attributesMatch(variant.attributes, candidate),
    );

    return (
      matchingVariants.length > 0 &&
      matchingVariants.every((variant) => variant.stockQuantity <= 0)
    );
  }

  function handleAddToCart() {
    if (!hasStock) {
      return;
    }

    // TODO: conectar con la lógica real de carrito y checkout.
    setNotice("Agregado (funcionalidad de carrito próximamente)");
  }

  return (
    <section className="rounded-lg bg-white p-5 shadow-sm sm:p-7">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink/55"
      >
        <Link href="/" className="transition hover:text-ruby-petals">
          Inicio
        </Link>
        <span>/</span>
        <Link href="/catalogo" className="transition hover:text-ruby-petals">
          Catálogo
        </Link>
        {product.category ? (
          <>
            <span>/</span>
            <Link
              href={`/catalogo?categoria=${product.category.slug}`}
              className="transition hover:text-ruby-petals"
            >
              {product.category.name}
            </Link>
          </>
        ) : null}
        <span>/</span>
        <span className="text-ruby-petals">{product.name}</span>
      </nav>

      <div className="mt-5 flex items-start justify-between gap-4">
        <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
          {product.name}
        </h1>
        <button
          type="button"
          aria-label="Guardar en wishlist"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-pink-mist text-ruby-petals transition hover:bg-bubblegum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals"
        >
          <Heart aria-hidden="true" size={20} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-3">
        {activeCompareAtPrice && activeCompareAtPrice > activePrice ? (
          <span className="text-lg font-semibold text-ink/45 line-through">
            {formatCLP(activeCompareAtPrice)}
          </span>
        ) : null}
        <span className="text-3xl font-bold text-cherry-soda">
          {pricePrefix}
          {formatCLP(activePrice)}
        </span>
      </div>

      {product.hasVariants ? (
        <div className="mt-7 space-y-5">
          {optionsByAttribute.map(({ key, values }) => (
            <fieldset key={key}>
              <legend className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-ink/60">
                {labelizeAttribute(key)}
              </legend>
              <div className="flex flex-wrap gap-2">
                {values.map((value) => {
                  const selectedOption = selected[key] === value;
                  const soldOut = isOptionSoldOut(key, value);
                  const swatchColor = getSwatchColor(value);

                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={selectedOption}
                      aria-label={`${labelizeAttribute(key)} ${value}${soldOut ? " agotado" : ""}`}
                      onClick={() => selectOption(key, value)}
                      className={`relative flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals ${
                        selectedOption
                          ? "border-ruby-petals bg-ruby-petals text-white"
                          : "border-bubblegum/70 bg-cream text-ink hover:border-ruby-petals"
                      } ${soldOut ? "opacity-45" : ""}`}
                    >
                      {swatchColor ? (
                        <span
                          aria-hidden="true"
                          className="size-4 rounded-full border border-ink/10"
                          style={{ backgroundColor: swatchColor }}
                        />
                      ) : null}
                      <span className={soldOut ? "line-through" : ""}>
                        {value}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      ) : null}

      <div className="mt-7 rounded-lg bg-cream p-4">
        <p
          className={`text-sm font-bold ${
            hasStock ? "text-ruby-petals" : "text-ink/50"
          }`}
        >
          {stockLabel}
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="flex items-center justify-between rounded-full border border-bubblegum/60 bg-white px-4 py-2 text-sm font-semibold text-ink sm:w-40">
          <span>Cantidad</span>
          <span className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Disminuir cantidad"
              onClick={() => setQuantity(Math.max(safeQuantity - 1, 1))}
              className="grid size-7 place-items-center rounded-full bg-pink-mist text-ruby-petals disabled:opacity-40"
              disabled={!hasStock || safeQuantity <= 1}
            >
              <Minus aria-hidden="true" size={14} />
            </button>
            <input
              aria-label="Cantidad"
              type="number"
              min={1}
              max={maxQuantity}
              value={safeQuantity}
              onChange={(event) => {
                const nextValue = Number(event.target.value);
                setQuantity(
                  Math.min(
                    Math.max(Number.isFinite(nextValue) ? nextValue : 1, 1),
                    maxQuantity,
                  ),
                );
              }}
              className="w-8 bg-transparent text-center outline-none"
              disabled={!hasStock}
            />
            <button
              type="button"
              aria-label="Aumentar cantidad"
              onClick={() => setQuantity(Math.min(safeQuantity + 1, maxQuantity))}
              className="grid size-7 place-items-center rounded-full bg-pink-mist text-ruby-petals disabled:opacity-40"
              disabled={!hasStock || safeQuantity >= maxQuantity}
            >
              <Plus aria-hidden="true" size={14} />
            </button>
          </span>
        </label>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!hasStock}
          className="min-h-12 flex-1 rounded-full bg-cherry-soda px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-sm transition hover:bg-ruby-petals disabled:cursor-not-allowed disabled:bg-ink/20"
        >
          {needsVariantSelection ? "Selecciona una opción" : "Agregar al carrito"}
        </button>
      </div>

      {notice ? (
        <p
          role="status"
          className="mt-3 rounded-lg bg-pink-mist px-4 py-3 text-sm font-semibold text-ruby-petals"
        >
          {notice}
        </p>
      ) : null}

      {product.description ? (
        <p className="mt-7 whitespace-pre-line text-sm leading-7 text-ink/70">
          {product.description}
        </p>
      ) : null}

      <TrustBadges />
    </section>
  );
}
