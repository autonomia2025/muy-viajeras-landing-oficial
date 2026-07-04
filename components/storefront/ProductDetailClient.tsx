"use client";

import { useState } from "react";
import { ProductGallery, type ProductGalleryImage } from "@/components/storefront/ProductGallery";
import { ProductInfo, type ProductInfoProduct, type ProductInfoVariant } from "@/components/storefront/ProductInfo";

export function ProductDetailClient({
  product,
  images,
  variants,
}: {
  product: ProductInfoProduct;
  images: ProductGalleryImage[];
  variants: ProductInfoVariant[];
}) {
  const [activeImageUrl, setActiveImageUrl] = useState<string | null>(
    images[0]?.url ?? null,
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:gap-14">
      <ProductGallery
        images={images}
        activeImageUrl={activeImageUrl}
        onActiveImageChange={setActiveImageUrl}
      />
      <ProductInfo
        product={product}
        variants={variants}
        onVariantImageChange={setActiveImageUrl}
      />
    </div>
  );
}
