"use client";

import { useMemo } from "react";

export type ProductGalleryImage = {
  url: string;
  alt: string;
};

function isUsableImageUrl(url: string | null) {
  return Boolean(url && !url.includes("example.com"));
}

export function ProductGallery({
  images,
  activeImageUrl,
  onActiveImageChange,
}: {
  images: ProductGalleryImage[];
  activeImageUrl: string | null;
  onActiveImageChange: (url: string) => void;
}) {
  const normalizedImages = useMemo(
    () =>
      images.length > 0
        ? images
        : [{ url: "", alt: "Producto Muy Viajeras" }],
    [images],
  );
  const variantImageUrl =
    activeImageUrl &&
    !normalizedImages.some((image) => image.url === activeImageUrl)
      ? activeImageUrl
      : null;
  const variantImage = variantImageUrl
    ? { url: variantImageUrl, alt: "Variante seleccionada" }
    : null;
  const allImages = variantImage
    ? [...normalizedImages, variantImage]
    : normalizedImages;
  const activeIndex = Math.max(
    allImages.findIndex((image) => image.url === activeImageUrl),
    0,
  );
  const activeImage = allImages[activeIndex] ?? allImages[0];
  const showThumbnails = allImages.length > 1;

  return (
    <section aria-label="Galería de producto">
      <div
        className="group relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-pink-mist via-cream to-lavanda shadow-sm"
        style={
          isUsableImageUrl(activeImage.url)
            ? {
                backgroundImage: `url(${activeImage.url})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }
            : undefined
        }
      >
        {!isUsableImageUrl(activeImage.url) ? (
          <div className="flex size-full items-end p-8">
            <span className="max-w-[12ch] font-display text-5xl leading-none text-white/85 drop-shadow-md">
              {activeImage.alt}
            </span>
          </div>
        ) : (
          <div className="absolute inset-0 bg-[inherit] bg-center bg-cover transition duration-500 motion-safe:group-hover:scale-110" />
        )}
      </div>

      {showThumbnails ? (
        <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-6">
          {allImages.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              aria-label={`Ver imagen ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => onActiveImageChange(image.url)}
              className={`aspect-square overflow-hidden rounded-lg border bg-gradient-to-br from-pink-mist via-cream to-lavanda transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals ${
                activeIndex === index
                  ? "border-ruby-petals ring-2 ring-ruby-petals/25"
                  : "border-white/70 hover:border-bubblegum"
              }`}
              style={
                isUsableImageUrl(image.url)
                  ? {
                      backgroundImage: `url(${image.url})`,
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                    }
                  : undefined
              }
            >
              {!isUsableImageUrl(image.url) ? (
                <span className="sr-only">{image.alt}</span>
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
