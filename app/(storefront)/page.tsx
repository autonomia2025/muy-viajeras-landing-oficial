import { CategoryGrid } from "@/components/storefront/CategoryGrid";
import { FeaturedProducts } from "@/components/storefront/FeaturedProducts";
import { Hero } from "@/components/storefront/Hero";
import { Newsletter } from "@/components/storefront/Newsletter";
import { PromoBanner } from "@/components/storefront/PromoBanner";

export default function StorefrontHome() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <PromoBanner />
      <FeaturedProducts />
      <Newsletter />
    </>
  );
}
